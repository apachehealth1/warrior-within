<?php
declare(strict_types=1);

/**
 * Warrior Within backend — startup.
 * Loads private settings, sets safe defaults, and registers the class loader.
 * $privateDir is the "warrior-private" folder (above the website folder on Namecheap).
 */

use WarriorWithin\Support\Config;

/** @var string $privateDir provided by the web entry file */

ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);

spl_autoload_register(static function (string $class): void {
    $prefix = 'WarriorWithin\\';
    if (strncmp($class, $prefix, strlen($prefix)) !== 0) {
        return;
    }
    $file = __DIR__ . '/' . str_replace('\\', '/', substr($class, strlen($prefix))) . '.php';
    if (is_file($file)) {
        require $file;
    }
});

$logDir = $privateDir . '/logs';
if (!is_dir($logDir)) {
    @mkdir($logDir, 0700, true);
}
ini_set('error_log', $logDir . '/php-errors.log');

Config::load($privateDir);
date_default_timezone_set((string) Config::get('timezone', 'America/Phoenix'));
