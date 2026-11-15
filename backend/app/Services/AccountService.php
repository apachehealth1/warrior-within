<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Auth\Passwords;
use WarriorWithin\Auth\SessionManager;
use WarriorWithin\Repositories\Database;
use WarriorWithin\Repositories\InviteRepository;
use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Repositories\UserRepository;
use WarriorWithin\Support\ApiError;
use WarriorWithin\Support\Config;

/** Accounts: first-admin setup, invite-only registration, sign-in, password changes, profile. */
final class AccountService
{
    private const SIGN_IN_FAILED = 'That email and password don\'t match an account.';
    private const TEMP_PASSWORD_HOURS = 24;

    public function __construct(
        private readonly UserRepository $users,
        private readonly InviteRepository $invites,
        private readonly SessionManager $session,
        private readonly RateLimiter $limiter,
        private readonly SecurityRepository $security,
        private readonly string $ip,
    ) {
    }

    public function setupNeeded(): bool
    {
        return $this->users->countActiveAdmins() === 0;
    }

    /** One-time creation of the first administrator, protected by the setup code in config.php. @param array<string,mixed> $in */
    public function setup(array $in): array
    {
        $this->limiter->check('setup:' . $this->ip, 10, 3600, 'Too many setup attempts. Please wait an hour and try again.');
        if (!$this->setupNeeded()) {
            throw ApiError::forbidden('Setup is already complete. Please sign in.');
        }
        $code = is_string($in['setupCode'] ?? null) ? $in['setupCode'] : '';
        $expected = (string) Config::get('setup_code', '');
        if (strlen($expected) < 20 || !hash_equals($expected, $code)) {
            $this->limiter->hit('setup:' . $this->ip);
            throw ApiError::forbidden('That setup code is not correct.');
        }
        $email = Validate::email($in);
        $name = Validate::text($in, 'displayName', 'your name', 80);
        $password = Validate::password($in, 'password');
        Passwords::assertStrong($password, $email);
        if ($this->users->findByEmail($email) !== null) {
            throw ApiError::conflict('An account with that email already exists.');
        }
        $id = $this->users->create($email, $name, Passwords::hash($password), 'admin', 'joe');
        $this->security->audit($id, 'setup_admin', $email, $this->ip);
        return $this->signInUser($this->users->findById($id));
    }

    /** @param array<string,mixed> $in */
    public function register(array $in): array
    {
        $bucket = 'register:' . $this->ip;
        $this->limiter->check($bucket, 10, 3600, 'Too many sign-up attempts. Please wait an hour and try again.');
        $code = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', (string) ($in['inviteCode'] ?? '')) ?? '');
        if ($code === '') {
            throw ApiError::badRequest('Please enter your invitation code.');
        }
        if (($in['acceptDemoTerms'] ?? false) !== true) {
            throw ApiError::badRequest('Please confirm that you will use fictional information only.');
        }
        $email = Validate::email($in);
        $name = Validate::text($in, 'displayName', 'a display name', 80);
        $persona = Validate::oneOf($in, 'personaId', 'persona', Personas::IDS);
        $password = Validate::password($in, 'password');
        Passwords::assertStrong($password, $email);

        $invite = $this->invites->findUsable(hash('sha256', $code));
        if ($invite === null) {
            $this->limiter->hit($bucket);
            throw ApiError::badRequest('That invitation code isn\'t valid. It may have expired or already been used.', 'bad_invite');
        }
        if ($this->users->findByEmail($email) !== null) {
            throw ApiError::conflict('An account with that email already exists. Please sign in instead.');
        }

        $pdo = Database::pdo();
        $pdo->beginTransaction();
        try {
            $id = $this->users->create($email, $name, Passwords::hash($password), (string) $invite['role'], $persona);
            if (!$this->invites->markUsed((int) $invite['id'], $id)) {
                throw ApiError::badRequest('That invitation code was just used. Please ask for a new one.', 'bad_invite');
            }
            $pdo->commit();
        } catch (\Throwable $e) {
            $pdo->rollBack();
            throw $e;
        }
        $this->security->audit($id, 'register', 'invite #' . $invite['id'], $this->ip);
        return $this->signInUser($this->users->findById($id));
    }

    /** @param array<string,mixed> $in */
    public function login(array $in): array
    {
        $email = mb_strtolower(trim((string) ($in['email'] ?? '')));
        $password = (string) ($in['password'] ?? '');
        $ipBucket = 'login-ip:' . $this->ip;
        $emailBucket = 'login-email:' . hash('sha256', $email);
        $wait = 'Too many sign-in attempts. Please wait 15 minutes and try again.';
        $this->limiter->check($ipBucket, 30, 900, $wait);
        $this->limiter->check($emailBucket, 6, 900, $wait);

        $user = $email !== '' ? $this->users->findByEmail($email) : null;
        // Always run a hash check, so response time doesn't reveal whether an email exists.
        $ok = Passwords::verify($password, $user['password_hash'] ?? Passwords::decoyHash());
        if ($user === null || !$ok) {
            $this->limiter->hit($ipBucket);
            $this->limiter->hit($emailBucket);
            $this->security->audit($user ? (int) $user['id'] : null, 'login_failed', $email !== '' ? substr(hash('sha256', $email), 0, 12) : '', $this->ip);
            throw new ApiError(401, 'bad_credentials', self::SIGN_IN_FAILED);
        }
        if ($user['status'] !== 'active') {
            throw new ApiError(403, 'disabled', 'This account is turned off. Please contact the demo administrator.');
        }
        if ((int) $user['must_change_password'] === 1 && $user['temp_password_expires_at'] !== null
            && strtotime((string) $user['temp_password_expires_at'] . ' UTC') < time()) {
            throw new ApiError(403, 'temp_expired', 'That temporary password has expired. Please ask the administrator for a new one.');
        }
        $this->limiter->clear($emailBucket);
        if (Passwords::needsRehash((string) $user['password_hash'])) {
            $this->users->upgradeHash((int) $user['id'], Passwords::hash($password));
        }
        $this->security->audit((int) $user['id'], 'login', '', $this->ip);
        return $this->signInUser($user);
    }

    public function logout(): void
    {
        $user = $this->session->user();
        if ($user !== null) {
            $this->security->audit((int) $user['id'], 'logout', '', $this->ip);
        }
        $this->session->signOut();
    }

    /** @param array<string,mixed> $in */
    public function changePassword(array $in): array
    {
        $user = $this->session->requireUser(true);
        $bucket = 'password:' . $user['id'];
        $this->limiter->check($bucket, 10, 900, 'Too many attempts. Please wait 15 minutes and try again.');
        $current = Validate::password($in, 'currentPassword');
        if (!Passwords::verify($current, (string) $user['password_hash'])) {
            $this->limiter->hit($bucket);
            throw ApiError::badRequest('Your current password is not correct.', 'bad_credentials');
        }
        $new = Validate::password($in, 'newPassword');
        Passwords::assertStrong($new, (string) $user['email']);
        if (hash_equals($current, $new)) {
            throw ApiError::badRequest('Please choose a password different from your current one.', 'weak_password');
        }
        $this->users->setPassword((int) $user['id'], Passwords::hash($new), false, null);
        $fresh = $this->users->findById((int) $user['id']);
        $this->session->refreshVersion($fresh);
        $this->limiter->clear($bucket);
        $this->security->audit((int) $user['id'], 'password_changed', '', $this->ip);
        return self::publicUser($fresh);
    }

    /** @param array<string,mixed> $in */
    public function updateProfile(array $in): array
    {
        $user = $this->session->requireUser();
        $name = Validate::text($in, 'displayName', 'a display name', 80);
        $persona = Validate::oneOf($in, 'personaId', 'persona', Personas::IDS);
        $this->users->updateProfile((int) $user['id'], $name, $persona);
        $fresh = $this->users->findById((int) $user['id']);
        $this->session->refreshVersion($fresh);
        return self::publicUser($fresh);
    }

    /** @param array<string,mixed>|null $user */
    private function signInUser(?array $user): array
    {
        if ($user === null) {
            throw ApiError::unauthorized();
        }
        $this->session->signIn($user);
        $this->users->touchLogin((int) $user['id']);
        return self::publicUser($user);
    }

    /** What the browser may know about an account. Never the password hash. @param array<string,mixed> $u */
    public static function publicUser(array $u): array
    {
        return [
            'id' => (int) $u['id'],
            'email' => (string) $u['email'],
            'displayName' => (string) $u['display_name'],
            'role' => (string) $u['role'],
            'personaId' => (string) $u['persona_id'],
            'mustChangePassword' => (int) $u['must_change_password'] === 1,
        ];
    }

    public static function temporaryPasswordHours(): int
    {
        return self::TEMP_PASSWORD_HOURS;
    }
}
