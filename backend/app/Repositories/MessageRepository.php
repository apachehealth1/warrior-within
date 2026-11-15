<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

/** Automatic member messages. Every query is limited to one member's own messages. */
final class MessageRepository
{
    /** Creates the message unless this exact event already produced one (returns false then). */
    public function create(int $userId, string $category, string $title, string $body, string $statusLabel, string $linkType, string $linkId, string $dedupeKey, int $nowMs): bool
    {
        return Database::run(
            'INSERT IGNORE INTO member_messages (user_id, category, title, body, status_label, link_type, link_id, dedupe_key, created_at)
             VALUES (:u, :c, :t, :b, :s, :lt, :li, :k, :n)',
            ['u' => $userId, 'c' => $category, 't' => $title, 'b' => $body, 's' => $statusLabel, 'lt' => $linkType, 'li' => $linkId, 'k' => $dedupeKey, 'n' => $nowMs],
        ) === 1;
    }

    /** @return list<array<string,mixed>> */
    public function forUser(int $userId): array
    {
        return Database::all(
            'SELECT id, category, title, body, status_label, link_type, link_id, created_at, read_at
             FROM member_messages WHERE user_id = :u ORDER BY created_at DESC, id DESC LIMIT 200',
            ['u' => $userId],
        );
    }

    /** Marks one of the member's own messages read. Returns false if it isn't theirs (or doesn't exist). */
    public function markRead(int $userId, int $id, int $nowMs): bool
    {
        $own = Database::one('SELECT id FROM member_messages WHERE id = :id AND user_id = :u', ['id' => $id, 'u' => $userId]);
        if ($own === null) {
            return false;
        }
        Database::run('UPDATE member_messages SET read_at = :n WHERE id = :id AND user_id = :u AND read_at IS NULL', ['n' => $nowMs, 'id' => $id, 'u' => $userId]);
        return true;
    }

    public function countAll(): int
    {
        return (int) (Database::one('SELECT COUNT(*) AS n FROM member_messages')['n'] ?? 0);
    }
}
