<?php
declare(strict_types=1);

namespace WarriorWithin\Auth;

use WarriorWithin\Support\ApiError;

/**
 * Password handling using PHP's built-in, well-reviewed password functions.
 * Passwords are never stored or shown — only one-way hashes (Argon2id where the server supports it).
 */
final class Passwords
{
    public const MIN_LENGTH = 12;
    private const MAX_LENGTH = 200;
    private const COMMON = [
        'password1234', 'password12345', '123456789012', 'qwertyuiop12', 'letmein12345', 'iloveyou1234',
        'welcome12345', 'warriorwithin', 'warrior12345', 'administrator', 'abc123456789', '111111111111',
    ];

    public static function algorithm(): string|int
    {
        return defined('PASSWORD_ARGON2ID') ? PASSWORD_ARGON2ID : PASSWORD_DEFAULT;
    }

    public static function hash(string $password): string
    {
        return password_hash($password, self::algorithm());
    }

    public static function verify(string $password, string $hash): bool
    {
        return password_verify($password, $hash);
    }

    /** A real hash of a random value, so checking an unknown email takes as long as checking a real one. */
    public static function decoyHash(): string
    {
        static $decoy = null;
        return $decoy ??= self::hash(bin2hex(random_bytes(16)));
    }

    public static function needsRehash(string $hash): bool
    {
        return password_needs_rehash($hash, self::algorithm());
    }

    /** Throws a friendly error if the password is too weak. */
    public static function assertStrong(string $password, string $email = ''): void
    {
        $len = mb_strlen($password);
        if ($len < self::MIN_LENGTH) {
            throw ApiError::badRequest('Please use a password of at least ' . self::MIN_LENGTH . ' characters. A short phrase works well.', 'weak_password');
        }
        if ($len > self::MAX_LENGTH) {
            throw ApiError::badRequest('That password is too long.', 'weak_password');
        }
        $lower = mb_strtolower($password);
        $emailName = mb_strtolower((string) strstr($email, '@', true));
        if (in_array($lower, self::COMMON, true) || (mb_strlen($emailName) >= 4 && str_contains($lower, $emailName))) {
            throw ApiError::badRequest('That password is too easy to guess. Please choose another.', 'weak_password');
        }
        if (count(array_unique(mb_str_split($password))) < 5) {
            throw ApiError::badRequest('That password is too easy to guess. Please choose another.', 'weak_password');
        }
    }

    /** A random temporary password (for admin resets), easy to read aloud: e.g. "K7QM-9XRT-4HPW-2DNC". */
    public static function temporary(): string
    {
        return self::randomCode(16);
    }

    /** Random code from an unambiguous alphabet, grouped in fours. 16 chars ≈ 80 bits. */
    public static function randomCode(int $chars): string
    {
        $alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        $out = '';
        for ($i = 0; $i < $chars; $i++) {
            $out .= $alphabet[random_int(0, strlen($alphabet) - 1)];
        }
        return implode('-', str_split($out, 4));
    }
}
