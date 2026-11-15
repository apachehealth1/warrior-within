<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Repositories\AdmissionRepository;
use WarriorWithin\Repositories\MessageRepository;
use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Support\ApiError;

/**
 * Centralized admission requests (fictional). Rules:
 * - Members create requests and see only their own.
 * - A request goes to one facility (member picked it) or to the network for a service type
 *   ("help me find a provider"). Providers see only requests in their routing scope.
 * - First acceptance wins (one atomic database step). On network requests, a provider's decline
 *   is a "pass": the request stays open for the other eligible providers. A decline from the
 *   chosen facility closes the request.
 * - Accepting a referral is NOT an admission: intake and availability still decide placement.
 */
final class AdmissionService
{
    private const OPEN = ['submitted', 'under_review', 'more_info'];

    private readonly MessageService $messages;

    public function __construct(
        private readonly AdmissionRepository $repo,
        private readonly SecurityRepository $security,
        private readonly string $ip,
        ?MessageService $messages = null,
    ) {
        $this->messages = $messages ?? new MessageService(new MessageRepository());
    }

    // ---------- reading ----------

    /** @param array<string,mixed> $user */
    public function overviewFor(array $user): array
    {
        $isProvider = in_array($user['role'], ['provider', 'admin'], true);
        $profile = $isProvider ? $this->repo->profile((int) $user['id']) : null;
        $mine = $this->repo->forOwner((int) $user['id']);
        $inbox = [];
        if ($user['role'] === 'admin') {
            $inbox = $this->repo->all();
        } elseif ($user['role'] === 'provider' && $profile !== null) {
            $inbox = $this->repo->inScope($profile['facility_id'], $profile['categories']);
        }
        $events = $this->repo->eventsFor(array_merge(array_column($mine, 'id'), array_column($inbox, 'id')));
        return [
            'profile' => $isProvider ? self::presentProfile($profile) : null,
            'mine' => array_map(fn(array $r): array => $this->presentForMember($r, $events[$r['id']] ?? []), $mine),
            'inbox' => array_map(fn(array $r): array => $this->presentForProvider($r, $events[$r['id']] ?? [], (int) $user['id']), $inbox),
        ];
    }

    /** Administrator overview: every request, who it was routed to, who responded, and what's waiting. */
    public function adminOverview(): array
    {
        $requests = $this->repo->all();
        $events = $this->repo->eventsFor(array_column($requests, 'id'));
        $profiles = array_filter($this->repo->allProfiles(), static fn(array $p): bool => $p['status'] === 'active' && in_array($p['role'], ['provider', 'admin'], true));
        $out = [];
        foreach ($requests as $r) {
            $recipients = [];
            foreach ($profiles as $p) {
                $cats = array_filter(explode(',', (string) $p['categories']));
                $match = $r['routing'] === 'facility' ? $p['facility_id'] === $r['facility_id'] : in_array($r['service_type'], $cats, true);
                if ($match) {
                    $recipients[] = trim($p['display_name'] . ' · ' . (Facilities::name($p['facility_id']) ?? 'no facility'));
                }
            }
            $list = $events[$r['id']] ?? [];
            $answered = (bool) array_filter($list, static fn(array $e): bool => in_array($e['type'], ['more_info', 'accepted', 'declined'], true));
            $out[] = $this->presentForProvider($r, $list, 0) + [
                'recipients' => $recipients,
                'waitingForResponse' => in_array($r['status'], ['submitted', 'under_review'], true) && !$answered,
                'waitingSinceMinutes' => (int) floor((self::nowMs() - (int) $r['updated_at']) / 60000),
            ];
        }
        return $out;
    }

    // ---------- member actions ----------

    /** @param array<string,mixed> $user @param array<string,mixed> $in */
    public function create(array $user, array $in): array
    {
        $clientKey = (string) ($in['clientKey'] ?? '');
        if (!preg_match('/^[A-Za-z0-9-]{8,64}$/', $clientKey)) {
            throw ApiError::badRequest('The request could not be read. Please reload and try again.');
        }
        // Same submission sent twice (double tap, retry): return the first one.
        $existing = $this->repo->findByClientKey((int) $user['id'], $clientKey);
        if ($existing !== null) {
            return $this->presentForMember($existing, $this->repo->eventsFor([$existing['id']])[$existing['id']] ?? []) + ['duplicate' => true];
        }
        $service = Validate::oneOf($in, 'serviceType', 'service type', array_keys(Facilities::SERVICES));
        $facilityId = $in['facilityId'] ?? null;
        if ($facilityId !== null && $facilityId !== '') {
            if (!is_string($facilityId) || !Facilities::exists($facilityId) || !in_array($service, Facilities::categories($facilityId), true)) {
                throw ApiError::badRequest('Please choose a provider that offers this service, or choose "Help me find a provider".');
            }
            $routing = 'facility';
        } else {
            $facilityId = null;
            $routing = 'network';
        }
        $f = [
            'id' => 'adm-' . bin2hex(random_bytes(8)),
            'clientKey' => $clientKey,
            'serviceType' => $service,
            'routing' => $routing,
            'facilityId' => $facilityId,
            'name' => Validate::text($in, 'name', 'Name', 100),
            'dob' => Validate::text($in, 'dob', 'Date of Birth', 40, false),
            'preferredStart' => Validate::text($in, 'preferredStart', 'Preferred Start', 40, false),
            'reason' => Validate::text($in, 'reason', 'What you are looking for', 600),
        ];
        if ($this->repo->findOpenDuplicate((int) $user['id'], $service, $routing, $facilityId) !== null) {
            throw ApiError::conflict('You already have an open request for this service' . ($facilityId ? ' with this provider' : '') . '. You can follow it in My Admission Requests.');
        }
        $now = self::nowMs();
        $this->repo->create($f, (int) $user['id'], $now);
        $this->repo->addEvent($f['id'], (int) $user['id'], (string) $user['display_name'], null, 'submitted', '', $now);
        $this->security->audit((int) $user['id'], 'admission_requested', $f['id'] . ' ' . $service . ' ' . ($facilityId ?? 'network'), $this->ip);
        return $this->presentForMember($this->repo->find($f['id']) ?? [], $this->repo->eventsFor([$f['id']])[$f['id']] ?? []);
    }

    /** The member answers a "more information" request. @param array<string,mixed> $user @param array<string,mixed> $in */
    public function reply(array $user, string $id, array $in): array
    {
        $r = $this->repo->find($id);
        if ($r === null || (int) $r['owner_user_id'] !== (int) $user['id']) {
            throw ApiError::notFound('Request not found.');
        }
        $message = Validate::text($in, 'message', 'your reply', 1000);
        if (!$this->repo->transition($id, ['more_info'], 'under_review', self::nowMs())) {
            throw ApiError::conflict('This request is not waiting for more information.');
        }
        $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], null, 'member_reply', $message, self::nowMs());
        return $this->presentForMember($this->repo->find($id) ?? [], $this->repo->eventsFor([$id])[$id] ?? []);
    }

    // ---------- provider actions ----------

    /** The provider marks the request Under Review (an explicit action; only from Submitted). @param array<string,mixed> $user */
    public function review(array $user, string $id): array
    {
        [$r, $facility] = $this->actionable($user, $id);
        MessageService::transaction(function () use ($user, $id, $r, $facility): void {
            if ($this->repo->transition($id, ['submitted'], 'under_review', self::nowMs())) {
                $eventId = $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], $facility, 'review_started', '', self::nowMs());
                $this->messages->admission($r, 'review_started', $facility, '', $eventId);
            }
        });
        return $this->providerView($user, $id);
    }

    /** @param array<string,mixed> $user @param array<string,mixed> $in */
    public function accept(array $user, string $id, array $in): array
    {
        [$r, $facility] = $this->actionable($user, $id);
        $message = Validate::text($in, 'message', 'response', 1000, false);
        if ($message === '') {
            $message = 'Referral accepted. We will contact you to schedule an intake appointment.';
        }
        $now = self::nowMs();
        // One database step: succeeds only while the request is still open. If two providers press
        // Accept at the same moment, exactly one of them wins.
        MessageService::transaction(function () use ($user, $id, $r, $facility, $message, $now): void {
            if (!$this->repo->transition($id, self::OPEN, 'accepted', $now, (int) $user['id'], $facility)) {
                throw ApiError::conflict('Another provider has already responded to this request.');
            }
            $eventId = $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], $facility, 'accepted', $message, $now);
            $this->messages->admission($r, 'accepted', $facility, $message, $eventId);
        });
        $this->security->audit((int) $user['id'], 'admission_accepted', $id, $this->ip);
        return $this->providerView($user, $id);
    }

    /** @param array<string,mixed> $user @param array<string,mixed> $in */
    public function decline(array $user, string $id, array $in): array
    {
        [$r, $facility] = $this->actionable($user, $id);
        $message = Validate::text($in, 'message', 'an explanation', 1000);
        $now = self::nowMs();
        if ($r['routing'] === 'network' && $user['role'] !== 'admin') {
            // Network request: this provider passes; it stays open for the other eligible providers.
            if (!in_array($r['status'], self::OPEN, true)) {
                throw ApiError::conflict('This request has already been answered.');
            }
            $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], $facility, 'passed', $message, $now);
            $this->repo->touch($id, $now);
            $this->security->audit((int) $user['id'], 'admission_passed', $id, $this->ip);
            return $this->providerView($user, $id);
        }
        MessageService::transaction(function () use ($user, $id, $r, $facility, $message, $now): void {
            if (!$this->repo->transition($id, self::OPEN, 'declined', $now, (int) $user['id'], $facility)) {
                throw ApiError::conflict('Another provider has already responded to this request.');
            }
            $eventId = $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], $facility, 'declined', $message, $now);
            $this->messages->admission($r, 'declined', $facility, $message, $eventId);
        });
        $this->security->audit((int) $user['id'], 'admission_declined', $id, $this->ip);
        return $this->providerView($user, $id);
    }

    /** @param array<string,mixed> $user @param array<string,mixed> $in */
    public function moreInfo(array $user, string $id, array $in): array
    {
        [$r, $facility] = $this->actionable($user, $id);
        $message = Validate::text($in, 'message', 'your question for the member', 1000);
        $now = self::nowMs();
        MessageService::transaction(function () use ($user, $id, $r, $facility, $message, $now): void {
            if (!$this->repo->transition($id, self::OPEN, 'more_info', $now)) {
                throw ApiError::conflict('Another provider has already responded to this request.');
            }
            $eventId = $this->repo->addEvent($id, (int) $user['id'], (string) $user['display_name'], $facility, 'more_info', $message, $now);
            $this->messages->admission($r, 'more_info', $facility, $message, $eventId);
        });
        return $this->providerView($user, $id);
    }

    // ---------- administration ----------

    /** @param array<string,mixed> $admin @param array<string,mixed> $in */
    public function setProfile(array $admin, int $userId, array $in, string $targetRole): void
    {
        if (!in_array($targetRole, ['provider', 'admin'], true)) {
            throw ApiError::badRequest('Only provider or administrator accounts can have a facility.');
        }
        $facility = $in['facilityId'] ?? null;
        if ($facility === '' || $facility === null) {
            $facility = null;
        } elseif (!is_string($facility) || !Facilities::exists($facility)) {
            throw ApiError::badRequest('Please choose a facility from the list.');
        }
        $cats = $in['categories'] ?? [];
        if (!is_array($cats)) {
            throw ApiError::badRequest('Please choose service categories from the list.');
        }
        $cats = array_values(array_unique(array_filter($cats, 'is_string')));
        foreach ($cats as $c) {
            if (!isset(Facilities::SERVICES[$c])) {
                throw ApiError::badRequest('Please choose service categories from the list.');
            }
        }
        if ($facility !== null && $cats === []) {
            $cats = Facilities::categories($facility);
        }
        $this->repo->saveProfile($userId, $facility, $cats);
        $this->security->audit((int) $admin['id'], 'provider_profile', "user #$userId → " . ($facility ?? 'none') . ' [' . implode(',', $cats) . ']', $this->ip);
    }

    /** @param array<string,mixed> $admin */
    public function reset(array $admin): int
    {
        $n = $this->repo->deleteAll();
        $this->security->audit((int) $admin['id'], 'admissions_reset', "$n requests", $this->ip);
        return $n;
    }

    // ---------- helpers ----------

    /**
     * The request, if this provider may act on it (inside their routing scope, not passed by them).
     * @param array<string,mixed> $user
     * @return array{0: array<string,mixed>, 1: ?string} [request, responding facility id]
     */
    private function actionable(array $user, string $id): array
    {
        if (!in_array($user['role'], ['provider', 'admin'], true)) {
            throw ApiError::forbidden();
        }
        $r = $this->repo->find($id);
        $profile = $this->repo->profile((int) $user['id']);
        // Out-of-scope requests answer exactly like missing ones, so their existence isn't revealed.
        if ($r === null || ($user['role'] !== 'admin' && !self::inScope($r, $profile))) {
            throw ApiError::notFound('Request not found.');
        }
        if ($user['role'] !== 'admin' && $this->repo->hasPassed($id, (int) $user['id'])) {
            throw ApiError::conflict('You already passed on this request.');
        }
        return [$r, $profile['facility_id'] ?? null];
    }

    /** @param array<string,mixed> $r @param array{facility_id:?string,categories:list<string>}|null $profile */
    private static function inScope(array $r, ?array $profile): bool
    {
        if ($profile === null) {
            return false;
        }
        return $r['routing'] === 'facility'
            ? $profile['facility_id'] !== null && $profile['facility_id'] === $r['facility_id']
            : in_array($r['service_type'], $profile['categories'], true);
    }

    /** @param array<string,mixed> $user */
    private function providerView(array $user, string $id): array
    {
        $r = $this->repo->find($id) ?? [];
        return $this->presentForProvider($r, $this->repo->eventsFor([$id])[$id] ?? [], (int) $user['id']);
    }

    /** @param array{facility_id:?string,categories:list<string>}|null $p */
    private static function presentProfile(?array $p): array
    {
        return [
            'facilityId' => $p['facility_id'] ?? null,
            'facilityName' => Facilities::name($p['facility_id'] ?? null),
            'categories' => $p['categories'] ?? [],
        ];
    }

    /** @param array<string,mixed> $r */
    private static function base(array $r): array
    {
        return [
            'id' => $r['id'],
            'serviceType' => $r['service_type'],
            'serviceLabel' => Facilities::SERVICES[$r['service_type']] ?? $r['service_type'],
            'routing' => $r['routing'],
            'facilityId' => $r['facility_id'],
            'facilityName' => Facilities::name($r['facility_id']),
            'status' => $r['status'],
            'applicantName' => $r['applicant_name'],
            'applicantDob' => $r['applicant_dob'],
            'preferredStart' => $r['preferred_start'],
            'reason' => $r['reason'],
            'createdAt' => (int) $r['created_at'],
            'updatedAt' => (int) $r['updated_at'],
            'responderFacilityName' => Facilities::name($r['responder_facility_id'] ?? null),
        ];
    }

    /** What the member sees: providers appear by facility; internal "passes" are hidden. @param list<array<string,mixed>> $events */
    private function presentForMember(array $r, array $events): array
    {
        $visible = array_values(array_filter($events, static fn(array $e): bool => $e['type'] !== 'passed'));
        return self::base($r) + [
            'events' => array_map(static fn(array $e): array => [
                'id' => (int) $e['id'],
                'type' => $e['type'],
                'by' => $e['type'] === 'submitted' || $e['type'] === 'member_reply' ? 'You' : (Facilities::name($e['facility_id']) ?? 'Warrior Within team'),
                'message' => $e['message'],
                'at' => (int) $e['created_at'],
            ], $visible),
        ];
    }

    /** What providers and admins see: who did what, including passes. @param list<array<string,mixed>> $events */
    private function presentForProvider(array $r, array $events, int $viewerId): array
    {
        $passedByMe = (bool) array_filter($events, static fn(array $e): bool => $e['type'] === 'passed' && (int) $e['actor_user_id'] === $viewerId);
        return self::base($r) + [
            'passedByMe' => $passedByMe,
            'events' => array_map(static fn(array $e): array => [
                'id' => (int) $e['id'],
                'type' => $e['type'],
                'by' => in_array($e['type'], ['submitted', 'member_reply'], true)
                    ? 'Member'
                    : trim($e['actor_name'] . ' · ' . (Facilities::name($e['facility_id']) ?? 'Warrior Within team')),
                'message' => $e['message'],
                'at' => (int) $e['created_at'],
            ], $events),
        ];
    }

    private static function nowMs(): int
    {
        return (int) floor(microtime(true) * 1000);
    }
}
