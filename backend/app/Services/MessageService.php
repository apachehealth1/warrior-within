<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Repositories\Database;
use WarriorWithin\Repositories\MessageRepository;
use WarriorWithin\Support\ApiError;

/**
 * Automatic messages in the member's Messages inbox when a provider responds.
 * Created only from inside a successful status change (same database transaction), never from
 * the app's banners. Each event produces at most one message (dedupe key).
 */
final class MessageService
{
    public const ADMISSION_TITLE = 'Warrior Within — Admission Update';
    public const RIDE_TITLE = 'Warrior Within — Transportation Update';

    public function __construct(private readonly MessageRepository $repo)
    {
    }

    // ---------- reading (members see only their own) ----------

    /** @param array<string,mixed> $user */
    public function list(array $user): array
    {
        return array_map(static fn(array $m): array => [
            'id' => (int) $m['id'],
            'category' => $m['category'],
            'title' => $m['title'],
            'body' => $m['body'],
            'statusLabel' => $m['status_label'],
            'linkType' => $m['link_type'],
            'linkId' => $m['link_id'],
            'createdAt' => (int) $m['created_at'],
            'read' => $m['read_at'] !== null,
        ], $this->repo->forUser((int) $user['id']));
    }

    /** @param array<string,mixed> $user */
    public function markRead(array $user, int $id): void
    {
        if (!$this->repo->markRead((int) $user['id'], $id, self::nowMs())) {
            throw ApiError::notFound('Message not found.');
        }
    }

    // ---------- writing (called by AdmissionService / RideService) ----------

    /**
     * @param array<string,mixed> $request admission_requests row
     * @param string $type review_started | more_info | accepted | declined
     */
    public function admission(array $request, string $type, ?string $facilityId, string $providerMessage, int $eventId): void
    {
        $service = Facilities::SERVICES[$request['service_type']] ?? $request['service_type'];
        $short = explode(' (', $service)[0];
        $who = Facilities::name($facilityId) ?? 'The Warrior Within team';
        $quote = trim($providerMessage) !== '' ? "\n\nResponse from {$who}: “" . trim($providerMessage) . '”' : '';
        [$status, $body] = match ($type) {
            'review_started' => [
                'Under Review',
                "{$who} has started reviewing your {$short} admission request.\n\nStatus: Under Review. You'll get another message when they respond.",
            ],
            'more_info' => [
                'More Information Requested',
                "{$who} needs more information about your {$short} admission request.{$quote}\n\nStatus: More Information Requested.\nNext step: open your admission request and send your reply.",
            ],
            'accepted' => [
                'Referral Accepted',
                "Your {$short} admission referral has been accepted for review and follow-up by {$who}.{$quote}\n\nStatus: Referral Accepted. This is not an admission or a guaranteed place.\nNext step: {$who} will contact you to schedule an intake appointment. Admission depends on that intake and on availability.\n\nOpen your admission request to see the provider's response and next steps.",
            ],
            'declined' => [
                'Declined',
                "{$who} is not able to accept your {$short} admission request.{$quote}\n\nStatus: Declined.\nNext steps: you can request another provider, or choose “Help me find a provider” so the request goes to every provider offering this service.",
            ],
            default => throw new \LogicException("No message for $type"),
        };
        $this->repo->create((int) $request['owner_user_id'], 'admission', self::ADMISSION_TITLE, $body, $status, 'admission', (string) $request['id'], "admission:{$request['id']}:event:{$eventId}", self::nowMs());
    }

    /** @param array<string,mixed> $ride rides row (after the decision) */
    public function ride(array $ride): void
    {
        $company = (string) ($ride['company'] ?? 'The transportation provider');
        $when = trim($ride['service_date'] . ' at ' . $ride['pickup_time']);
        if ($ride['status'] === 'accepted') {
            $status = 'Confirmed';
            $body = "Your transportation request has been accepted by {$company}. Your ride is confirmed for {$when}.\n\n"
                . "Status: Confirmed\n"
                . 'Driver: ' . ($ride['driver'] ?: 'to be assigned') . "\n"
                . ($ride['vehicle'] ? "Vehicle: {$ride['vehicle']}\n" : '')
                . ($ride['pickup_window'] ? "Pickup: {$ride['pickup_window']}\n" : '')
                . "From: {$ride['pickup']}\nTo: {$ride['dropoff']}\n"
                . ($ride['company_phone'] ? "Company phone: {$ride['company_phone']}\n" : '')
                . "\nOpen My Ride Status for details.";
        } else {
            $status = 'Declined';
            $body = "{$company} could not take your ride on {$when}.\n\nStatus: Declined"
                . ($ride['decline_reason'] ? "\nReason: {$ride['decline_reason']}" : '')
                . "\n\nNext steps: request another ride, or try a different time. Open My Ride Status for details.";
        }
        $this->repo->create((int) $ride['owner_user_id'], 'transportation', self::RIDE_TITLE, $body, $status, 'ride', (string) $ride['id'], "ride:{$ride['id']}:{$ride['status']}", self::nowMs());
    }

    /** Runs $work and the message writes as one all-or-nothing database transaction. */
    public static function transaction(callable $work): mixed
    {
        $pdo = Database::pdo();
        $pdo->beginTransaction();
        try {
            $result = $work();
            $pdo->commit();
            return $result;
        } catch (\Throwable $e) {
            if ($pdo->inTransaction()) {
                $pdo->rollBack();
            }
            throw $e;
        }
    }

    private static function nowMs(): int
    {
        return (int) floor(microtime(true) * 1000);
    }
}
