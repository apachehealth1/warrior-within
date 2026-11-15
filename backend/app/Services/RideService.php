<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Repositories\Database;
use WarriorWithin\Repositories\MessageRepository;
use WarriorWithin\Repositories\RideRepository;
use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Support\ApiError;

/** NEMT ride requests (fictional). Members create and see their own; providers and admins see and decide all. */
final class RideService
{
    /** The fictional companies a provider can assign (same as the NEMT Services screen). */
    public const COMPANIES = [
        'Sunrise Medical Transport' => '(602) 555-0123',
        'Desert Pathways NEMT' => '(623) 555-0456',
        'Red Road Riders Transport' => '(480) 555-0789',
    ];

    private readonly MessageService $messages;

    public function __construct(
        private readonly RideRepository $rides,
        private readonly SecurityRepository $security,
        private readonly string $ip,
        ?MessageService $messages = null,
    ) {
        $this->messages = $messages ?? new MessageService(new MessageRepository());
    }

    /** @param array<string,mixed> $user */
    public function list(array $user): array
    {
        $rows = in_array($user['role'], ['provider', 'admin'], true) ? $this->rides->all() : $this->rides->forOwner((int) $user['id']);
        return array_map(static fn(array $r): array => self::present($r) + ['mine' => (int) $r['owner_user_id'] === (int) $user['id']], $rows);
    }

    /** @param array<string,mixed> $user @param array<string,mixed> $in */
    public function create(array $user, array $in): array
    {
        $id = is_string($in['id'] ?? null) && preg_match('/^ride-[a-z0-9-]{6,40}$/', $in['id']) ? $in['id'] : 'ride-' . bin2hex(random_bytes(8));
        if ($this->rides->exists($id)) {
            $id = 'ride-' . bin2hex(random_bytes(8));
        }
        $f = [
            'name' => Validate::text($in, 'name', 'Full Name', 100),
            'dob' => Validate::text($in, 'dob', 'Date of Birth', 40, false),
            'ahcccsId' => Validate::text($in, 'ahcccsId', 'AHCCCS Insurance ID', 40, false),
            'pickup' => Validate::text($in, 'pickup', 'Pick Up Location', 200),
            'dropoff' => Validate::text($in, 'dropoff', 'Drop Off Location', 200),
            'date' => Validate::text($in, 'date', 'Date of Service', 40),
            'time' => Validate::text($in, 'time', 'Preferred Pickup Time', 20),
            'reason' => Validate::text($in, 'reason', 'Reason for the Ride', 500, false),
            'medical' => Validate::oneOf($in, 'medical', 'appointment answer', ['Yes', 'No']),
            'wheelchair' => Validate::oneOf($in, 'wheelchair', 'wheelchair answer', ['Yes', 'No']),
            'instructions' => Validate::text($in, 'instructions', 'Special Instructions', 500, false),
        ];
        $this->rides->create($id, (int) $user['id'], $f, (int) floor(microtime(true) * 1000));
        $this->security->audit((int) $user['id'], 'ride_requested', $id, $this->ip);
        return self::present($this->rides->find($id) ?? []) + ['mine' => true];
    }

    /** @param array<string,mixed> $provider @param array<string,mixed> $in */
    public function accept(array $provider, string $id, array $in): array
    {
        $company = Validate::oneOf($in, 'company', 'transportation company', array_keys(self::COMPANIES));
        $fields = [
            'company' => $company,
            'companyPhone' => self::COMPANIES[$company],
            'driver' => Validate::text($in, 'driver', 'Driver', 60),
            'vehicle' => Validate::text($in, 'vehicle', 'Vehicle', 100),
            'pickupWindow' => Validate::text($in, 'pickupWindow', 'pickup time', 120),
        ];
        return $this->decide($provider, $id, 'accepted', $fields);
    }

    /** @param array<string,mixed> $provider @param array<string,mixed> $in */
    public function decline(array $provider, string $id, array $in): array
    {
        $company = Validate::oneOf($in, 'company', 'transportation company', array_keys(self::COMPANIES));
        $fields = [
            'company' => $company,
            'companyPhone' => self::COMPANIES[$company],
            'declineReason' => Validate::text($in, 'declineReason', 'reason', 300, false),
        ];
        return $this->decide($provider, $id, 'declined', $fields);
    }

    /** @param array<string,mixed> $admin */
    public function reset(array $admin): int
    {
        $count = $this->rides->deleteAll();
        $this->security->audit((int) $admin['id'], 'rides_reset', "$count rides", $this->ip);
        return $count;
    }

    /** @param array<string,mixed> $user @param array<string,?string> $fields */
    private function decide(array $user, string $id, string $status, array $fields): array
    {
        $ride = $this->rides->find($id);
        if ($ride === null) {
            throw ApiError::notFound('That ride request no longer exists.');
        }
        // The decision and the member's inbox message are saved together, or not at all.
        MessageService::transaction(function () use ($id, $status, $user, $fields): void {
            if (!$this->rides->decide($id, $status, (int) $user['id'], $fields, (int) floor(microtime(true) * 1000))) {
                throw ApiError::conflict('This ride has already been answered.');
            }
            $decided = Database::one('SELECT * FROM rides WHERE id = :id', ['id' => $id]);
            if ($decided !== null) {
                $this->messages->ride($decided);
            }
        });
        $this->security->audit((int) $user['id'], 'ride_' . $status, $id, $this->ip);
        return self::present($this->rides->find($id) ?? []) + ['mine' => (int) $ride['owner_user_id'] === (int) $user['id']];
    }

    /** The ride in the shape the frontend uses (same as the Claude-preview plug). @param array<string,mixed> $r */
    public static function present(array $r): array
    {
        return array_filter([
            'id' => $r['id'],
            'status' => $r['status'],
            'name' => $r['rider_name'],
            'dob' => $r['rider_dob'],
            'ahcccsId' => $r['ahcccs_id'],
            'pickup' => $r['pickup'],
            'dropoff' => $r['dropoff'],
            'date' => $r['service_date'],
            'time' => $r['pickup_time'],
            'reason' => $r['reason'],
            'medical' => $r['medical'],
            'wheelchair' => $r['wheelchair'],
            'instructions' => $r['instructions'],
            'createdAt' => (int) $r['created_at'],
            'decidedAt' => $r['decided_at'] !== null ? (int) $r['decided_at'] : null,
            'company' => $r['company'],
            'companyPhone' => $r['company_phone'],
            'driver' => $r['driver'],
            'vehicle' => $r['vehicle'],
            'pickupWindow' => $r['pickup_window'],
            'declineReason' => $r['decline_reason'],
        ], static fn($v): bool => $v !== null);
    }
}
