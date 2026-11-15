<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

/** Admission requests, their history, and provider routing profiles. The only code touching those tables. */
final class AdmissionRepository
{
    public const OPEN = "'submitted','under_review','more_info'";

    // ---------- provider profiles ----------

    /** @return array{facility_id:?string, categories:list<string>}|null */
    public function profile(int $userId): ?array
    {
        $row = Database::one('SELECT facility_id, categories FROM provider_profiles WHERE user_id = :u', ['u' => $userId]);
        if ($row === null) {
            return null;
        }
        return ['facility_id' => $row['facility_id'], 'categories' => array_values(array_filter(explode(',', (string) $row['categories'])))];
    }

    /** @return list<array<string,mixed>> profiles of active provider/admin accounts */
    public function allProfiles(): array
    {
        return Database::all(
            "SELECT p.user_id, p.facility_id, p.categories, u.display_name, u.role, u.status
             FROM provider_profiles p JOIN users u ON u.id = p.user_id",
        );
    }

    /** @param list<string> $categories */
    public function saveProfile(int $userId, ?string $facilityId, array $categories): void
    {
        Database::run(
            'INSERT INTO provider_profiles (user_id, facility_id, categories, updated_at) VALUES (:u, :f, :c, :t)
             ON DUPLICATE KEY UPDATE facility_id = VALUES(facility_id), categories = VALUES(categories), updated_at = VALUES(updated_at)',
            ['u' => $userId, 'f' => $facilityId, 'c' => implode(',', $categories), 't' => Database::now()],
        );
    }

    // ---------- requests ----------

    /** @param array<string,string|null> $f */
    public function create(array $f, int $ownerId, int $nowMs): void
    {
        Database::run(
            'INSERT INTO admission_requests (id, owner_user_id, client_key, service_type, routing, facility_id, status,
                applicant_name, applicant_dob, preferred_start, reason, created_at, updated_at)
             VALUES (:id, :o, :k, :s, :r, :f, \'submitted\', :n, :d, :p, :why, :c, :u)',
            [
                'id' => $f['id'], 'o' => $ownerId, 'k' => $f['clientKey'], 's' => $f['serviceType'], 'r' => $f['routing'],
                'f' => $f['facilityId'], 'n' => $f['name'], 'd' => $f['dob'], 'p' => $f['preferredStart'], 'why' => $f['reason'],
                'c' => $nowMs, 'u' => $nowMs,
            ],
        );
    }

    /** @return array<string,mixed>|null */
    public function find(string $id): ?array
    {
        return Database::one('SELECT * FROM admission_requests WHERE id = :id', ['id' => $id]);
    }

    /** @return array<string,mixed>|null */
    public function findByClientKey(int $ownerId, string $clientKey): ?array
    {
        return Database::one('SELECT * FROM admission_requests WHERE owner_user_id = :o AND client_key = :k', ['o' => $ownerId, 'k' => $clientKey]);
    }

    /** An open request by the same member for the same service and the same facility (or the network). */
    public function findOpenDuplicate(int $ownerId, string $service, string $routing, ?string $facilityId): ?array
    {
        return Database::one(
            'SELECT * FROM admission_requests WHERE owner_user_id = :o AND service_type = :s AND routing = :r
               AND facility_id <=> :f AND status IN (' . self::OPEN . ') LIMIT 1',
            ['o' => $ownerId, 's' => $service, 'r' => $routing, 'f' => $facilityId],
        );
    }

    /** @return list<array<string,mixed>> */
    public function forOwner(int $ownerId): array
    {
        return Database::all('SELECT * FROM admission_requests WHERE owner_user_id = :o ORDER BY created_at DESC LIMIT 200', ['o' => $ownerId]);
    }

    /**
     * Requests inside a provider's routing scope: sent to their facility, or sent to the network
     * for one of their service categories.
     * @param list<string> $categories
     * @return list<array<string,mixed>>
     */
    public function inScope(?string $facilityId, array $categories): array
    {
        return Database::all(
            "SELECT * FROM admission_requests
             WHERE (routing = 'facility' AND facility_id = :f)
                OR (routing = 'network' AND FIND_IN_SET(service_type, :c) > 0)
             ORDER BY created_at DESC LIMIT 300",
            ['f' => $facilityId ?? '', 'c' => implode(',', $categories)],
        );
    }

    /** @return list<array<string,mixed>> */
    public function all(): array
    {
        return Database::all('SELECT * FROM admission_requests ORDER BY created_at DESC LIMIT 500');
    }

    /**
     * Changes status only if the request is currently in one of $from (checked and changed in one
     * database step, so two providers can never both succeed). Returns true if this call changed it.
     * @param list<string> $from
     */
    public function transition(string $id, array $from, string $to, int $nowMs, ?int $responderId = null, ?string $responderFacility = null): bool
    {
        $in = implode(',', array_map(static fn(string $s): string => "'" . preg_replace('/[^a-z_]/', '', $s) . "'", $from));
        $sql = "UPDATE admission_requests SET status = :to, updated_at = :u"
            . ($responderId !== null ? ', responder_user_id = :ru, responder_facility_id = :rf' : '')
            . " WHERE id = :id AND status IN ($in)";
        $params = ['to' => $to, 'u' => $nowMs, 'id' => $id];
        if ($responderId !== null) {
            $params += ['ru' => $responderId, 'rf' => $responderFacility];
        }
        return Database::run($sql, $params) === 1;
    }

    public function touch(string $id, int $nowMs): void
    {
        Database::run('UPDATE admission_requests SET updated_at = :u WHERE id = :id', ['u' => $nowMs, 'id' => $id]);
    }

    public function deleteAll(): int
    {
        Database::run('DELETE FROM admission_events');
        return Database::run('DELETE FROM admission_requests');
    }

    // ---------- history ----------

    public function addEvent(string $requestId, ?int $actorId, string $actorName, ?string $facilityId, string $type, string $message, int $nowMs): int
    {
        Database::run(
            'INSERT INTO admission_events (request_id, actor_user_id, actor_name, facility_id, type, message, created_at)
             VALUES (:r, :a, :n, :f, :t, :m, :c)',
            ['r' => $requestId, 'a' => $actorId, 'n' => $actorName, 'f' => $facilityId, 't' => $type, 'm' => $message, 'c' => $nowMs],
        );
        return Database::lastId();
    }

    /** @param list<string> $ids @return array<string, list<array<string,mixed>>> */
    public function eventsFor(array $ids): array
    {
        if ($ids === []) {
            return [];
        }
        $marks = [];
        $params = [];
        foreach (array_values($ids) as $i => $id) {
            $marks[] = ":i$i";
            $params["i$i"] = $id;
        }
        $rows = Database::all('SELECT * FROM admission_events WHERE request_id IN (' . implode(',', $marks) . ') ORDER BY id ASC', $params);
        $out = [];
        foreach ($rows as $row) {
            $out[(string) $row['request_id']][] = $row;
        }
        return $out;
    }

    public function hasPassed(string $requestId, int $userId): bool
    {
        return Database::one("SELECT id FROM admission_events WHERE request_id = :r AND actor_user_id = :u AND type = 'passed' LIMIT 1", [
            'r' => $requestId, 'u' => $userId,
        ]) !== null;
    }
}
