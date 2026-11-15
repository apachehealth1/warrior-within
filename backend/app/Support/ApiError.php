<?php
declare(strict_types=1);

namespace WarriorWithin\Support;

/** An expected error with a safe, user-facing message and an HTTP status. */
final class ApiError extends \RuntimeException
{
    public function __construct(
        public readonly int $status,
        public readonly string $errorCode,
        string $message,
    ) {
        parent::__construct($message);
    }

    public static function badRequest(string $message, string $code = 'invalid_input'): self
    {
        return new self(400, $code, $message);
    }

    public static function unauthorized(string $message = 'Please sign in.'): self
    {
        return new self(401, 'signed_out', $message);
    }

    public static function forbidden(string $message = 'Your account does not have access to this.'): self
    {
        return new self(403, 'forbidden', $message);
    }

    public static function notFound(string $message = 'Not found.'): self
    {
        return new self(404, 'not_found', $message);
    }

    public static function conflict(string $message): self
    {
        return new self(409, 'conflict', $message);
    }

    public static function tooMany(string $message): self
    {
        return new self(429, 'rate_limited', $message);
    }
}
