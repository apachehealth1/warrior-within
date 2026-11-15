<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

/**
 * The fictional personas testers can choose. Only the id is stored on the server; each persona's
 * fictional details live in the frontend and stay on the tester's device.
 * Keep in sync with frontend/src/services/auth/personas.ts.
 */
final class Personas
{
    public const IDS = ['joe', 'rosa', 'tyler'];
}
