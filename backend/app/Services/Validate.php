<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Support\ApiError;

/** Small input checks. Everything is treated as plain text and length-limited. */
final class Validate
{
    /** @param array<string,mixed> $in */
    public static function text(array $in, string $key, string $label, int $max, bool $required = true): string
    {
        $value = $in[$key] ?? '';
        if (!is_string($value)) {
            throw ApiError::badRequest("$label is not valid.");
        }
        // Strip control characters (keep normal line breaks) and trim.
        $value = trim((string) preg_replace('/[^\P{C}\n]/u', '', $value));
        if ($required && $value === '') {
            throw ApiError::badRequest("Please fill in $label.");
        }
        if (mb_strlen($value) > $max) {
            throw ApiError::badRequest("$label is too long (maximum $max characters).");
        }
        return $value;
    }

    /** @param array<string,mixed> $in */
    public static function email(array $in, string $key = 'email'): string
    {
        $email = mb_strtolower(self::text($in, $key, 'email address', 190));
        if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {
            throw ApiError::badRequest('Please enter a valid email address.');
        }
        return $email;
    }

    /** @param array<string,mixed> $in @param list<string> $allowed */
    public static function oneOf(array $in, string $key, string $label, array $allowed): string
    {
        $value = $in[$key] ?? null;
        if (!is_string($value) || !in_array($value, $allowed, true)) {
            throw ApiError::badRequest("Please choose a valid $label.");
        }
        return $value;
    }

    /** @param array<string,mixed> $in */
    public static function password(array $in, string $key): string
    {
        $value = $in[$key] ?? '';
        if (!is_string($value) || $value === '') {
            throw ApiError::badRequest('Please enter a password.');
        }
        return $value;
    }
}
