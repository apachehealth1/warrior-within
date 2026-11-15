<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

/** Rate-limit counters and the audit log. */
final class SecurityRepository
{
    public function countRecent(string $bucket, int $windowSeconds): int
    {
        $row = Database::one('SELECT COUNT(*) AS n FROM rate_limit_events WHERE bucket = :b AND created_at > :since', [
            'b' => $bucket, 'since' => gmdate('Y-m-d H:i:s', time() - $windowSeconds),
        ]);
        return (int) ($row['n'] ?? 0);
    }

    public function record(string $bucket): void
    {
        Database::run('INSERT INTO rate_limit_events (bucket, created_at) VALUES (:b, :t)', ['b' => $bucket, 't' => Database::now()]);
    }

    public function clear(string $bucket): void
    {
        Database::run('DELETE FROM rate_limit_events WHERE bucket = :b', ['b' => $bucket]);
    }

    public function pruneOld(): void
    {
        Database::run('DELETE FROM rate_limit_events WHERE created_at < :t', ['t' => gmdate('Y-m-d H:i:s', time() - 86400)]);
    }

    public function audit(?int $userId, string $action, string $details, string $ip): void
    {
        Database::run('INSERT INTO audit_log (user_id, action, details, ip, created_at) VALUES (:u, :a, :d, :i, :t)', [
            'u' => $userId, 'a' => $action, 'd' => mb_substr($details, 0, 255), 'i' => $ip, 't' => Database::now(),
        ]);
    }
}
