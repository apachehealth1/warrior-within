<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

final class RideRepository
{
    private const COLUMNS = 'id, owner_user_id, status, rider_name, rider_dob, ahcccs_id, pickup, dropoff, service_date, pickup_time,
        reason, medical, wheelchair, instructions, company, company_phone, driver, vehicle, pickup_window, decline_reason, created_at, decided_at';

    /** @param array<string,string> $f */
    public function create(string $id, int $ownerId, array $f, int $createdAtMs): void
    {
        Database::run(
            'INSERT INTO rides (id, owner_user_id, status, rider_name, rider_dob, ahcccs_id, pickup, dropoff, service_date, pickup_time,
                reason, medical, wheelchair, instructions, created_at)
             VALUES (:id, :o, \'pending\', :name, :dob, :ah, :pu, :do, :d, :t, :r, :m, :w, :i, :c)',
            [
                'id' => $id, 'o' => $ownerId, 'name' => $f['name'], 'dob' => $f['dob'], 'ah' => $f['ahcccsId'],
                'pu' => $f['pickup'], 'do' => $f['dropoff'], 'd' => $f['date'], 't' => $f['time'], 'r' => $f['reason'],
                'm' => $f['medical'], 'w' => $f['wheelchair'], 'i' => $f['instructions'], 'c' => $createdAtMs,
            ],
        );
    }

    public function exists(string $id): bool
    {
        return Database::one('SELECT id FROM rides WHERE id = :id', ['id' => $id]) !== null;
    }

    /** @return array<string,mixed>|null */
    public function find(string $id): ?array
    {
        return Database::one('SELECT ' . self::COLUMNS . ' FROM rides WHERE id = :id', ['id' => $id]);
    }

    /** @return list<array<string,mixed>> */
    public function all(): array
    {
        return Database::all('SELECT ' . self::COLUMNS . ' FROM rides ORDER BY created_at DESC LIMIT 500');
    }

    /** @return list<array<string,mixed>> */
    public function forOwner(int $ownerId): array
    {
        return Database::all('SELECT ' . self::COLUMNS . ' FROM rides WHERE owner_user_id = :o ORDER BY created_at DESC LIMIT 200', ['o' => $ownerId]);
    }

    /** Only a pending ride can be decided. Returns false if it was already decided. @param array<string,?string> $f */
    public function decide(string $id, string $status, int $deciderId, array $f, int $decidedAtMs): bool
    {
        return Database::run(
            "UPDATE rides SET status = :s, company = :co, company_phone = :cp, driver = :dr, vehicle = :v, pickup_window = :pw,
                decline_reason = :dc, decided_by = :by, decided_at = :at
             WHERE id = :id AND status = 'pending'",
            [
                's' => $status, 'co' => $f['company'], 'cp' => $f['companyPhone'], 'dr' => $f['driver'] ?? null,
                'v' => $f['vehicle'] ?? null, 'pw' => $f['pickupWindow'] ?? null, 'dc' => $f['declineReason'] ?? null,
                'by' => $deciderId, 'at' => $decidedAtMs, 'id' => $id,
            ],
        ) === 1;
    }

    public function deleteAll(): int
    {
        return Database::run('DELETE FROM rides');
    }
}
