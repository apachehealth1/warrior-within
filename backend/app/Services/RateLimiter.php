<?php
declare(strict_types=1);

namespace WarriorWithin\Services;

use WarriorWithin\Repositories\SecurityRepository;
use WarriorWithin\Support\ApiError;

/** Slows down password guessing and invite-code guessing. Counts attempts per bucket in a time window. */
final class RateLimiter
{
    public function __construct(private readonly SecurityRepository $repo)
    {
    }

    public function check(string $bucket, int $max, int $windowSeconds, string $message): void
    {
        if (random_int(1, 50) === 1) {
            $this->repo->pruneOld();
        }
        if ($this->repo->countRecent($bucket, $windowSeconds) >= $max) {
            throw ApiError::tooMany($message);
        }
    }

    public function hit(string $bucket): void
    {
        $this->repo->record($bucket);
    }

    public function clear(string $bucket): void
    {
        $this->repo->clear($bucket);
    }
}
