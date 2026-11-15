<?php
declare(strict_types=1);

namespace WarriorWithin\Http;

use WarriorWithin\Auth\SessionManager;
use WarriorWithin\Repositories\AdmissionRepository;
use WarriorWithin\Repositories\Database;
use WarriorWithin\Repositories\InviteRepository;
use WarriorWithin\Repositories\RideRepository;
use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Repositories\UserRepository;
use WarriorWithin\Services\AccountService;
use WarriorWithin\Services\AdmissionService;
use WarriorWithin\Services\MessageService;
use WarriorWithin\Repositories\MessageRepository;
use WarriorWithin\Services\AdminService;
use WarriorWithin\Services\RateLimiter;
use WarriorWithin\Services\RideService;
use WarriorWithin\Support\ApiError;
use WarriorWithin\Support\Config;

/**
 * The JSON API. Requests arrive as  /api/?r=<route>  (no server rewrite rules needed).
 *
 * Every change request (POST) must:
 *  - send JSON (Content-Type: application/json)
 *  - send the session's CSRF token in the X-CSRF-Token header
 *  - come from this site (Origin header, when the browser sends one)
 */
final class Api
{
    public static function handle(): void
    {
        self::headers();
        try {
            if (!Config::isReady()) {
                throw new ApiError(503, 'not_configured', 'The demo is not set up yet: warrior-private/config.php is missing or incomplete.');
            }
            Database::migrate();

            $method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
            $route = trim((string) ($_GET['r'] ?? ''), '/');
            if (!in_array($method, ['GET', 'POST'], true)) {
                throw new ApiError(405, 'method', 'Method not allowed.');
            }

            $users = new UserRepository();
            $security = new SecurityRepository();
            $session = new SessionManager($users);
            $session->start();
            $ip = substr((string) ($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45);

            $body = [];
            if ($method === 'POST') {
                self::assertSameOrigin();
                $type = (string) ($_SERVER['CONTENT_TYPE'] ?? '');
                if (!str_starts_with(strtolower($type), 'application/json')) {
                    throw ApiError::badRequest('Requests must be sent as JSON.');
                }
                $session->assertCsrf((string) ($_SERVER['HTTP_X_CSRF_TOKEN'] ?? ''));
                $raw = (string) file_get_contents('php://input', false, null, 0, 64 * 1024);
                $decoded = $raw === '' ? [] : json_decode($raw, true);
                if (!is_array($decoded)) {
                    throw ApiError::badRequest('The request could not be read.');
                }
                $body = $decoded;
            }

            $limiter = new RateLimiter($security);
            $accounts = new AccountService($users, new InviteRepository(), $session, $limiter, $security, $ip);
            $rides = new RideService(new RideRepository(), $security, $ip);
            $admin = new AdminService($users, new InviteRepository(), new RideRepository(), $security, $ip);
            $admissions = new AdmissionService(new AdmissionRepository(), $security, $ip);

            $result = self::route($method, $route, $body, $session, $accounts, $rides, $admin, $admissions);
            if ($result instanceof Download) {
                $result->send();
                return;
            }
            self::json(200, ['ok' => true, 'data' => $result]);
        } catch (ApiError $e) {
            self::json($e->status, ['ok' => false, 'error' => ['code' => $e->errorCode, 'message' => $e->getMessage()]]);
        } catch (\Throwable $e) {
            error_log('[warrior-within] ' . $e::class . ': ' . $e->getMessage() . ' @ ' . $e->getFile() . ':' . $e->getLine());
            self::json(500, ['ok' => false, 'error' => ['code' => 'server_error', 'message' => 'Something went wrong on the server. Please try again.']]);
        }
    }

    /** @param array<string,mixed> $in */
    private static function route(string $method, string $route, array $in, SessionManager $session, AccountService $accounts, RideService $rides, AdminService $admin, AdmissionService $admissions): mixed
    {
        $m = [];
        return match (true) {
            // --- Session and account
            $method === 'GET' && $route === 'session' => [
                'csrfToken' => $session->csrfToken(),
                'user' => $session->user() ? AccountService::publicUser($session->user()) : null,
                'setupNeeded' => $accounts->setupNeeded(),
                'version' => Config::version(),
            ],
            $method === 'POST' && $route === 'setup' => self::withToken($session, $accounts->setup($in)),
            $method === 'POST' && $route === 'auth/register' => self::withToken($session, $accounts->register($in)),
            $method === 'POST' && $route === 'auth/login' => self::withToken($session, $accounts->login($in)),
            $method === 'POST' && $route === 'auth/logout' => (function () use ($accounts, $session) {
                $accounts->logout();
                return ['csrfToken' => $session->csrfToken()];
            })(),
            $method === 'POST' && $route === 'auth/change-password' => $accounts->changePassword($in),
            $method === 'POST' && $route === 'profile' => $accounts->updateProfile($in),

            // --- Rides
            $method === 'GET' && $route === 'rides' => $rides->list($session->requireUser()),
            $method === 'POST' && $route === 'rides' => $rides->create($session->requireUser(), $in),
            $method === 'POST' && $route === 'rides/reset' => ['deleted' => $rides->reset($session->requireRole('admin'))],
            $method === 'POST' && (bool) preg_match('#^rides/(ride-[a-z0-9-]{6,40})/(accept|decline)$#', $route, $m) => $m[2] === 'accept'
                ? $rides->accept($session->requireRole('provider', 'admin'), $m[1], $in)
                : $rides->decline($session->requireRole('provider', 'admin'), $m[1], $in),

            // --- Member messages (each member sees and updates only their own)
            $method === 'GET' && $route === 'messages' => (new MessageService(new MessageRepository()))->list($session->requireUser()),
            $method === 'POST' && (bool) preg_match('#^messages/(\d+)/read$#', $route, $m) => (function () use ($session, $m) {
                (new MessageService(new MessageRepository()))->markRead($session->requireUser(), (int) $m[1]);
                return ['read' => true];
            })(),

            // --- Admission requests (routing and scope are enforced inside AdmissionService)
            $method === 'GET' && $route === 'admissions' => $admissions->overviewFor($session->requireUser()),
            $method === 'POST' && $route === 'admissions' => $admissions->create($session->requireUser(), $in),
            $method === 'POST' && (bool) preg_match('#^admissions/(adm-[a-f0-9]{16})/(review|accept|decline|more-info|reply)$#', $route, $m) => match ($m[2]) {
                'review' => $admissions->review($session->requireRole('provider', 'admin'), $m[1]),
                'accept' => $admissions->accept($session->requireRole('provider', 'admin'), $m[1], $in),
                'decline' => $admissions->decline($session->requireRole('provider', 'admin'), $m[1], $in),
                'more-info' => $admissions->moreInfo($session->requireRole('provider', 'admin'), $m[1], $in),
                default => $admissions->reply($session->requireUser(), $m[1], $in),
            },
            $method === 'GET' && $route === 'admin/admissions' => self::adminOnly($session, fn() => $admissions->adminOverview()),
            $method === 'POST' && $route === 'admin/admissions/reset' => ['deleted' => $admissions->reset($session->requireRole('admin'))],
            $method === 'POST' && (bool) preg_match('#^admin/users/(\d+)/provider-profile$#', $route, $m) => (function () use ($admissions, $admin, $session, $m, $in) {
                $actor = $session->requireRole('admin');
                $admissions->setProfile($actor, (int) $m[1], $in, $admin->roleOf((int) $m[1]));
                return ['updated' => true];
            })(),

            // --- Administration
            $method === 'GET' && $route === 'admin/users' => self::adminOnly($session, fn() => $admin->listUsers()),
            $method === 'GET' && $route === 'admin/invites' => self::adminOnly($session, fn() => $admin->listInvites()),
            $method === 'POST' && $route === 'admin/invites' => $admin->createInvite($session->requireRole('admin'), $in),
            $method === 'POST' && (bool) preg_match('#^admin/invites/(\d+)/revoke$#', $route, $m) => (function () use ($admin, $session, $m) {
                $admin->revokeInvite($session->requireRole('admin'), (int) $m[1]);
                return ['revoked' => true];
            })(),
            $method === 'POST' && (bool) preg_match('#^admin/users/(\d+)/(role|status|reset-password)$#', $route, $m) => (function () use ($admin, $session, $m, $in) {
                $actor = $session->requireRole('admin');
                return match ($m[2]) {
                    'role' => ($admin->setRole($actor, (int) $m[1], $in) ?? ['updated' => true]),
                    'status' => ($admin->setStatus($actor, (int) $m[1], $in) ?? ['updated' => true]),
                    default => $admin->resetPassword($actor, (int) $m[1]),
                };
            })(),
            $method === 'GET' && $route === 'admin/export' => new Download(
                'warrior-within-demo-export-' . gmdate('Y-m-d') . '.json',
                (string) json_encode($admin->export($session->requireRole('admin')), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE),
            ),

            default => throw ApiError::notFound('Unknown request.'),
        };
    }

    /** Sign-in and sign-up change the session, so hand the browser its new CSRF token. */
    private static function withToken(SessionManager $session, array $user): array
    {
        return ['user' => $user, 'csrfToken' => $session->csrfToken()];
    }

    private static function adminOnly(SessionManager $session, callable $fn): mixed
    {
        $session->requireRole('admin');
        return $fn();
    }

    private static function assertSameOrigin(): void
    {
        $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
        if ($origin === '') {
            return; // older browsers omit it; the CSRF token still protects the request
        }
        $allowed = rtrim((string) Config::get('app_url', ''), '/');
        $host = (string) ($_SERVER['HTTP_HOST'] ?? '');
        $sameHost = (string) parse_url($origin, PHP_URL_HOST) . (parse_url($origin, PHP_URL_PORT) ? ':' . parse_url($origin, PHP_URL_PORT) : '');
        if ($origin !== $allowed && $sameHost !== $host) {
            throw ApiError::forbidden('Requests from other websites are not allowed.');
        }
    }

    private static function headers(): void
    {
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: no-referrer');
        header('Cache-Control: no-store');
        header("Content-Security-Policy: default-src 'none'; frame-ancestors 'none'");
        header('Cross-Origin-Resource-Policy: same-origin');
    }

    /** @param array<string,mixed> $payload */
    private static function json(int $status, array $payload): void
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($payload, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }
}

/** A file download response (used by the admin export). */
final class Download
{
    public function __construct(public readonly string $filename, public readonly string $content)
    {
    }

    public function send(): void
    {
        http_response_code(200);
        header('Content-Type: application/json; charset=utf-8');
        header('Content-Disposition: attachment; filename="' . $this->filename . '"');
        echo $this->content;
    }
}
