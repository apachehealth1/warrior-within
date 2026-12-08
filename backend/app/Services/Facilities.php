<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

/**
 * The fictional treatment facilities and counselors shown in the app, and the admission
 * service types each one handles. Keep in sync with frontend/src/services/admissions/facilities.ts.
 */
final class Facilities
{
    public const SERVICES = [
        'bhrf' => 'BHRF (Behavioral Health Residential Facility)',
        'residential' => 'Residential / Inpatient Treatment',
        'iop' => 'Intensive Outpatient Program (IOP)',
        'outpatient' => 'Outpatient Clinic / MAT',
        'counseling' => 'Individual & Group Counseling',
    ];

    /** id => [name, categories] */
    public const ALL = [
        'desert-bloom' => ['Desert Bloom Recovery Home', ['bhrf', 'residential']],
        'sunrise-haven' => ['Sunrise Haven BHRF', ['bhrf', 'residential']],
        'valley-resilience' => ['Valley Resilience House', ['bhrf', 'residential']],
        'phoenix-pathways' => ['Phoenix Pathways Recovery', ['bhrf', 'residential']],
        'valley-vista' => ['Valley Vista Recovery Center', ['outpatient']],
        'desert-oasis' => ['Desert Oasis Wellness Clinic', ['outpatient']],
        'sunlight-mat' => ['Sunlight Recovery MAT Program', ['outpatient']],
        'phoenix-rising' => ['Phoenix Rising Behavioral Health', ['iop']],
        'horizon' => ['Horizon Mental Wellness Center', ['iop']],
        'new-dawn' => ['New Dawn Recovery Clinic', ['iop']],
        'jordan' => ['Jordan M. Eaglefeather, LMFT', ['counseling']],
        'sarah-nez' => ['Sarah Nez, LCSW', ['counseling']],
        'michael-begay' => ['Michael Begay, LPC', ['counseling']],
        'elena-rivera' => ['Elena Rivera, LCSW', ['counseling']],
        // Sponsored advertiser (frontend lib/announcements.ts)
        'high-spirits' => ['High Spirits Clinic', ['outpatient', 'counseling']],
    ];

    public static function exists(string $id): bool
    {
        return isset(self::ALL[$id]);
    }

    public static function name(?string $id): ?string
    {
        return $id !== null && isset(self::ALL[$id]) ? self::ALL[$id][0] : null;
    }

    /** @return list<string> */
    public static function categories(string $id): array
    {
        return self::ALL[$id][1] ?? [];
    }
}
