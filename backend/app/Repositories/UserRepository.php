<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

final class UserRepository
{
    /** @return array<string,mixed>|null */
    public function findById(int $id): ?array
    {
        return Database::one('SELECT * FROM users WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string,mixed>|null */
    public function findByEmail(string $email): ?array
    {
        return Database::one('SELECT * FROM users WHERE email = :e', ['e' => $email]);
    }

    public function countActiveAdmins(): int
    {
        $row = Database::one("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND status = 'active'");
        return (int) ($row['n'] ?? 0);
    }

    public function create(string $email, string $displayName, string $hash, string $role, string $personaId): int
    {
        $now = Database::now();
        Database::run(
            'INSERT INTO users (email, display_name, password_hash, role, persona_id, status, created_at, updated_at)
             VALUES (:e, :n, :h, :r, :p, \'active\', :c, :u)',
            ['e' => $email, 'n' => $displayName, 'h' => $hash, 'r' => $role, 'p' => $personaId, 'c' => $now, 'u' => $now],
        );
        return Database::lastId();
    }

    /** @return list<array<string,mixed>> */
    public function all(): array
    {
        return Database::all('SELECT id, email, display_name, role, persona_id, status, must_change_password, created_at, last_login_at FROM users ORDER BY created_at ASC');
    }

    public function updateProfile(int $id, string $displayName, string $personaId): void
    {
        Database::run('UPDATE users SET display_name = :n, persona_id = :p, updated_at = :u WHERE id = :id', [
            'n' => $displayName, 'p' => $personaId, 'u' => Database::now(), 'id' => $id,
        ]);
    }

    /** Sets a new password. Signs out every other session (session_version goes up). */
    public function setPassword(int $id, string $hash, bool $mustChange, ?string $tempExpiresAt): void
    {
        Database::run(
            'UPDATE users SET password_hash = :h, must_change_password = :m, temp_password_expires_at = :t,
                    session_version = session_version + 1, updated_at = :u WHERE id = :id',
            ['h' => $hash, 'm' => $mustChange ? 1 : 0, 't' => $tempExpiresAt, 'u' => Database::now(), 'id' => $id],
        );
    }

    /** Re-hash with a stronger algorithm on login, without signing anyone out. */
    public function upgradeHash(int $id, string $hash): void
    {
        Database::run('UPDATE users SET password_hash = :h WHERE id = :id', ['h' => $hash, 'id' => $id]);
    }

    public function setRole(int $id, string $role): void
    {
        Database::run('UPDATE users SET role = :r, session_version = session_version + 1, updated_at = :u WHERE id = :id', [
            'r' => $role, 'u' => Database::now(), 'id' => $id,
        ]);
    }

    public function setStatus(int $id, string $status): void
    {
        Database::run('UPDATE users SET status = :s, session_version = session_version + 1, updated_at = :u WHERE id = :id', [
            's' => $status, 'u' => Database::now(), 'id' => $id,
        ]);
    }

    public function touchLogin(int $id): void
    {
        Database::run('UPDATE users SET last_login_at = :t WHERE id = :id', ['t' => Database::now(), 'id' => $id]);
    }
}
