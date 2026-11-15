<?php
declare(strict_types=1);

namespace WarriorWithin\Support;

/** Private settings from warrior-private/config.php. Never sent to the browser. */
final class Config
{
    /** @var array<string,mixed> */
    private static array $values = [];
    private static string $privateDir = '';
    private static bool $loaded = false;

    public static function load(string $privateDir): void
    {
        self::$privateDir = $privateDir;
        $file = $privateDir . '/config.php';
        if (!is_file($file)) {
            self::$loaded = false;
            return;
        }
        $values = require $file;
        self::$values = is_array($values) ? $values : [];
        self::$loaded = true;
    }

    public static function isReady(): bool
    {
        if (!self::$loaded) {
            return false;
        }
        foreach (['db_name', 'db_user', 'db_pass', 'setup_code', 'app_url'] as $key) {
            $v = (string) (self::$values[$key] ?? '');
            if ($v === '' || str_contains($v, 'PASTE-') || str_contains($v, 'CHOOSE-') || str_contains($v, 'CPANELUSER')) {
                return false;
            }
        }
        return true;
    }

    public static function get(string $key, mixed $default = null): mixed
    {
        return self::$values[$key] ?? $default;
    }

    public static function privateDir(): string
    {
        return self::$privateDir;
    }

    public static function migrationsDir(): string
    {
        return self::$privateDir . '/database/migrations';
    }

    public static function version(): string
    {
        $file = self::$privateDir . '/VERSION';
        return is_file($file) ? trim((string) file_get_contents($file)) : 'dev';
    }
}
