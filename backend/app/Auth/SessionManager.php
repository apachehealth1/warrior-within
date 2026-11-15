<?php
declare(strict_types=1);

namespace WarriorWithin\Auth;

use WarriorWithin\Repositories\UserRepository;
use WarriorWithin\Support\ApiError;
use WarriorWithin\Support\Config;

/**
 * Server-side sessions with a secure cookie:
 * - HttpOnly (page scripts can't read it), Secure (https only), SameSite=Lax
 * - new session id at sign-in; idle and absolute time limits
 * - signed out everywhere when the password, role or status changes (session_version)
 * - a per-session CSRF token that every change request must send back in a header
 */
final class SessionManager
{
    private ?array $user = null;

    public function __construct(private readonly UserRepository $users)
    {
    }

    public function start(): void
    {
        $dir = Config::privateDir() . '/sessions';
        if (!is_dir($dir)) {
            @mkdir($dir, 0700, true);
        }
        ini_set('session.save_path', $dir);
        ini_set('session.use_strict_mode', '1');
        ini_set('session.use_only_cookies', '1');
        ini_set('session.use_trans_sid', '0');
        session_cache_limiter(''); // keep the API's own "Cache-Control: no-store"
        if (PHP_VERSION_ID < 80400) { // longer session ids (PHP 8.4+ already uses strong defaults)
            ini_set('session.sid_length', '48');
            ini_set('session.sid_bits_per_character', '6');
        }
        ini_set('session.gc_maxlifetime', (string) (max(1, (int) Config::get('absolute_timeout_hours', 12)) * 3600));
        session_name('ww_session');
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'secure' => (bool) Config::get('cookie_secure', true),
            'httponly' => true,
            'samesite' => 'Lax',
        ]);
        session_start();

        if (empty($_SESSION['csrf'])) {
            $_SESSION['csrf'] = bin2hex(random_bytes(32));
        }
        $this->loadUser();
    }

    private function loadUser(): void
    {
        $uid = (int) ($_SESSION['uid'] ?? 0);
        if ($uid <= 0) {
            return;
        }
        $now = time();
        $idle = max(5, (int) Config::get('idle_timeout_minutes', 120)) * 60;
        $absolute = max(1, (int) Config::get('absolute_timeout_hours', 12)) * 3600;
        $user = $this->users->findById($uid);
        $expired = ($now - (int) ($_SESSION['last_seen'] ?? 0)) > $idle || ($now - (int) ($_SESSION['signed_in_at'] ?? 0)) > $absolute;
        if ($user === null || $user['status'] !== 'active' || (int) $user['session_version'] !== (int) ($_SESSION['sv'] ?? -1) || $expired) {
            $this->signOut();
            return;
        }
        $_SESSION['last_seen'] = $now;
        $this->user = $user;
    }

    /** @param array<string,mixed> $user */
    public function signIn(array $user): void
    {
        session_regenerate_id(true);
        $_SESSION = [
            'uid' => (int) $user['id'],
            'sv' => (int) $user['session_version'],
            'signed_in_at' => time(),
            'last_seen' => time(),
            'csrf' => bin2hex(random_bytes(32)),
        ];
        $this->user = $user;
    }

    public function signOut(): void
    {
        $_SESSION = ['csrf' => bin2hex(random_bytes(32))];
        session_regenerate_id(true);
        $this->user = null;
    }

    /** After the user changes their own password: stay signed in on this device only. @param array<string,mixed> $user */
    public function refreshVersion(array $user): void
    {
        $_SESSION['sv'] = (int) $user['session_version'];
        $this->user = $user;
    }

    /** @return array<string,mixed>|null */
    public function user(): ?array
    {
        return $this->user;
    }

    public function csrfToken(): string
    {
        return (string) $_SESSION['csrf'];
    }

    public function assertCsrf(string $headerToken): void
    {
        if ($headerToken === '' || !hash_equals($this->csrfToken(), $headerToken)) {
            throw new ApiError(403, 'csrf', 'Your session needs refreshing. Please reload the page and try again.');
        }
    }

    /** @return array<string,mixed> */
    public function requireUser(bool $allowPasswordChange = false): array
    {
        if ($this->user === null) {
            throw ApiError::unauthorized();
        }
        if (!$allowPasswordChange && (int) $this->user['must_change_password'] === 1) {
            throw new ApiError(403, 'must_change_password', 'Please choose a new password first.');
        }
        return $this->user;
    }

    /** @return array<string,mixed> */
    public function requireRole(string ...$roles): array
    {
        $user = $this->requireUser();
        if (!in_array($user['role'], $roles, true)) {
            throw ApiError::forbidden();
        }
        return $user;
    }
}
