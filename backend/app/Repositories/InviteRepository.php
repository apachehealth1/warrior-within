<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

final class InviteRepository
{
    public function create(string $codeHash, string $role, string $note, int $createdBy, string $expiresAt): int
    {
        Database::run(
            'INSERT INTO invites (code_hash, role, note, created_by, created_at, expires_at) VALUES (:h, :r, :n, :c, :t, :e)',
            ['h' => $codeHash, 'r' => $role, 'n' => $note, 'c' => $createdBy, 't' => Database::now(), 'e' => $expiresAt],
        );
        return Database::lastId();
    }

    /** An invite that can still be used: not used, not revoked, not expired. @return array<string,mixed>|null */
    public function findUsable(string $codeHash): ?array
    {
        return Database::one(
            'SELECT * FROM invites WHERE code_hash = :h AND used_at IS NULL AND revoked_at IS NULL AND expires_at > :now',
            ['h' => $codeHash, 'now' => Database::now()],
        );
    }

    /** Marks an invite used. Returns false if someone else used it first. */
    public function markUsed(int $id, int $userId): bool
    {
        return Database::run(
            'UPDATE invites SET used_at = :t, used_by = :u WHERE id = :id AND used_at IS NULL AND revoked_at IS NULL',
            ['t' => Database::now(), 'u' => $userId, 'id' => $id],
        ) === 1;
    }

    public function revoke(int $id): bool
    {
        return Database::run('UPDATE invites SET revoked_at = :t WHERE id = :id AND used_at IS NULL AND revoked_at IS NULL', [
            't' => Database::now(), 'id' => $id,
        ]) === 1;
    }

    /** @return list<array<string,mixed>> */
    public function all(): array
    {
        return Database::all(
            'SELECT i.id, i.role, i.note, i.created_at, i.expires_at, i.used_at, i.revoked_at, u.display_name AS used_by_name
             FROM invites i LEFT JOIN users u ON u.id = i.used_by ORDER BY i.created_at DESC',
        );
    }
}
