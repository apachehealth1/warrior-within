<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Auth\Passwords;
use WarriorWithin\Repositories\Database;
use WarriorWithin\Repositories\InviteRepository;
use WarriorWithin\Repositories\RideRepository;
use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Repositories\UserRepository;
use WarriorWithin\Support\ApiError;
use WarriorWithin\Support\Config;

/** Administrator tools: invitations, accounts, roles, temporary-password resets, data export. */
final class AdminService
{
    public function __construct(
        private readonly UserRepository $users,
        private readonly InviteRepository $invites,
        private readonly RideRepository $rides,
        private readonly SecurityRepository $security,
        private readonly string $ip,
    ) {
    }

    /** @param array<string,mixed> $admin @param array<string,mixed> $in */
    public function createInvite(array $admin, array $in): array
    {
        $role = Validate::oneOf($in, 'role', 'role', ['patient', 'provider']);
        $note = Validate::text($in, 'note', 'note', 120, false);
        $days = (int) ($in['daysValid'] ?? 14);
        if ($days < 1 || $days > 60) {
            throw ApiError::badRequest('Invitations can last between 1 and 60 days.');
        }
        $code = Passwords::randomCode(20); // ≈100 bits, shown once, stored only as a hash
        $expires = gmdate('Y-m-d H:i:s', time() + $days * 86400);
        $id = $this->invites->create(hash('sha256', str_replace('-', '', $code)), $role, $note, (int) $admin['id'], $expires);
        $this->security->audit((int) $admin['id'], 'invite_created', "#$id $role " . $note, $this->ip);
        return [
            'id' => $id,
            'code' => $code,
            'link' => rtrim((string) Config::get('app_url', ''), '/') . '/#/register?code=' . $code,
            'role' => $role,
            'expiresAt' => $expires . 'Z',
        ];
    }

    public function listInvites(): array
    {
        $now = Database::now();
        return array_map(static fn(array $i): array => [
            'id' => (int) $i['id'],
            'role' => $i['role'],
            'note' => $i['note'],
            'createdAt' => $i['created_at'] . 'Z',
            'expiresAt' => $i['expires_at'] . 'Z',
            'status' => $i['used_at'] !== null ? 'used' : ($i['revoked_at'] !== null ? 'revoked' : ($i['expires_at'] <= $now ? 'expired' : 'open')),
            'usedBy' => $i['used_by_name'],
        ], $this->invites->all());
    }

    /** @param array<string,mixed> $admin */
    public function revokeInvite(array $admin, int $id): void
    {
        if (!$this->invites->revoke($id)) {
            throw ApiError::conflict('That invitation was already used or revoked.');
        }
        $this->security->audit((int) $admin['id'], 'invite_revoked', "#$id", $this->ip);
    }

    public function roleOf(int $id): string
    {
        return (string) $this->target($id)['role'];
    }

    public function listUsers(): array
    {
        $profiles = [];
        foreach ((new \WarriorWithin\Repositories\AdmissionRepository())->allProfiles() as $p) {
            $profiles[(int) $p['user_id']] = [
                'facilityId' => $p['facility_id'],
                'facilityName' => Facilities::name($p['facility_id']),
                'categories' => array_values(array_filter(explode(',', (string) $p['categories']))),
            ];
        }
        return array_map(static fn(array $u): array => [
            'id' => (int) $u['id'],
            'email' => $u['email'],
            'displayName' => $u['display_name'],
            'role' => $u['role'],
            'personaId' => $u['persona_id'],
            'status' => $u['status'],
            'mustChangePassword' => (int) $u['must_change_password'] === 1,
            'createdAt' => $u['created_at'] . 'Z',
            'lastLoginAt' => $u['last_login_at'] !== null ? $u['last_login_at'] . 'Z' : null,
            'providerProfile' => $profiles[(int) $u['id']] ?? null,
        ], $this->users->all());
    }

    /** @param array<string,mixed> $admin @param array<string,mixed> $in */
    public function setRole(array $admin, int $id, array $in): void
    {
        $role = Validate::oneOf($in, 'role', 'role', ['patient', 'provider', 'admin']);
        $target = $this->target($id);
        if ($target['role'] === 'admin' && $role !== 'admin') {
            $this->assertNotLastAdmin($admin, $target, 'change the role of');
        }
        $this->users->setRole($id, $role);
        $this->security->audit((int) $admin['id'], 'role_changed', "user #$id → $role", $this->ip);
    }

    /** @param array<string,mixed> $admin @param array<string,mixed> $in */
    public function setStatus(array $admin, int $id, array $in): void
    {
        $status = Validate::oneOf($in, 'status', 'status', ['active', 'disabled']);
        $target = $this->target($id);
        if ($status === 'disabled' && $target['role'] === 'admin') {
            $this->assertNotLastAdmin($admin, $target, 'turn off');
        }
        $this->users->setStatus($id, $status);
        $this->security->audit((int) $admin['id'], 'status_changed', "user #$id → $status", $this->ip);
    }

    /**
     * Creates a one-time temporary password (shown once to the admin, never stored readable).
     * The person must choose a new password at their next sign-in; it expires after 24 hours.
     * All of that person's existing sessions are signed out.
     * @param array<string,mixed> $admin
     */
    public function resetPassword(array $admin, int $id): array
    {
        $target = $this->target($id);
        if ((int) $target['id'] === (int) $admin['id']) {
            throw ApiError::badRequest('To change your own password, use "Change password" on your account screen.');
        }
        $temp = Passwords::temporary();
        $expires = gmdate('Y-m-d H:i:s', time() + AccountService::temporaryPasswordHours() * 3600);
        $this->users->setPassword($id, Passwords::hash($temp), true, $expires);
        $this->security->audit((int) $admin['id'], 'password_reset', "user #$id", $this->ip);
        return ['temporaryPassword' => $temp, 'expiresAt' => $expires . 'Z'];
    }

    /** Everything needed to move the demo elsewhere — without password hashes or invite codes. */
    public function export(array $admin): array
    {
        $this->security->audit((int) $admin['id'], 'export', '', $this->ip);
        return [
            'format' => 'warrior-within-demo-export',
            'formatVersion' => 2, // 2 adds admissionRequests (with history) and providerProfile on users
            'appVersion' => Config::version(),
            'exportedAt' => gmdate('c'),
            'note' => 'Fictional demonstration data only. Passwords and invitation codes are not included; people set new passwords after a migration.',
            'users' => $this->listUsers(),
            'invites' => $this->listInvites(),
            'rides' => array_map([RideService::class, 'present'], $this->rides->all()),
            'admissionRequests' => (new AdmissionService(new \WarriorWithin\Repositories\AdmissionRepository(), $this->security, $this->ip))->adminOverview(),
        ];
    }

    /** @return array<string,mixed> */
    private function target(int $id): array
    {
        $target = $this->users->findById($id);
        if ($target === null) {
            throw ApiError::notFound('Account not found.');
        }
        return $target;
    }

    /** @param array<string,mixed> $admin @param array<string,mixed> $target */
    private function assertNotLastAdmin(array $admin, array $target, string $verb): void
    {
        if ((int) $target['id'] === (int) $admin['id']) {
            throw ApiError::badRequest("You can't $verb your own administrator account. Ask another administrator.");
        }
        if ($target['status'] === 'active' && $this->users->countActiveAdmins() <= 1) {
            throw ApiError::badRequest('The demo needs at least one active administrator.');
        }
    }
}
