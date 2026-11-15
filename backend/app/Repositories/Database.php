<?php
declare(strict_types=1);

namespace WarriorWithin\Repositories;

use PDO;
use WarriorWithin\Support\Config;

/**
 * The only place that opens the MySQL connection. Moving to Azure Database for MySQL means
 * changing the connection settings in config (or here), nothing else.
 */
final class Database
{
    private static ?PDO $pdo = null;

    public static function pdo(): PDO
    {
        if (self::$pdo === null) {
            $dsn = sprintf(
                'mysql:host=%s;dbname=%s;charset=utf8mb4',
                (string) Config::get('db_host', 'localhost'),
                (string) Config::get('db_name'),
            );
            self::$pdo = new PDO($dsn, (string) Config::get('db_user'), (string) Config::get('db_pass'), [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
            self::$pdo->exec("SET time_zone = '+00:00'");
        }
        return self::$pdo;
    }

    /** @param array<string,mixed> $params @return list<array<string,mixed>> */
    public static function all(string $sql, array $params = []): array
    {
        $stmt = self::pdo()->prepare($sql);
        $stmt->execute($params);
        return $stmt->fetchAll();
    }

    /** @param array<string,mixed> $params @return array<string,mixed>|null */
    public static function one(string $sql, array $params = []): ?array
    {
        $stmt = self::pdo()->prepare($sql);
        $stmt->execute($params);
        $row = $stmt->fetch();
        return $row === false ? null : $row;
    }

    /** @param array<string,mixed> $params */
    public static function run(string $sql, array $params = []): int
    {
        $stmt = self::pdo()->prepare($sql);
        $stmt->execute($params);
        return $stmt->rowCount();
    }

    public static function lastId(): int
    {
        return (int) self::pdo()->lastInsertId();
    }

    public static function now(): string
    {
        return gmdate('Y-m-d H:i:s');
    }

    /**
     * Applies any migration files not yet recorded, in order. Migrations only add things,
     * and each runs once. Safe to call on every request (cheap check, with a lock).
     */
    public static function migrate(): void
    {
        $dir = Config::migrationsDir();
        $files = glob($dir . '/*.sql') ?: [];
        sort($files);
        $latest = $files ? basename(end($files)) : '';
        $pdo = self::pdo();
        // Ask the database itself (one tiny indexed lookup) whether the newest change is recorded.
        // Never trust a note on disk: after a database backup is restored, the database is the truth.
        if ($latest !== '') {
            try {
                $row = self::all('SELECT 1 AS ok FROM schema_migrations WHERE version = :v', ['v' => $latest]);
                if ($row !== []) {
                    return;
                }
            } catch (\PDOException) {
                // schema_migrations doesn't exist yet (brand-new database): fall through and create it.
            }
        }
        $pdo->query("SELECT GET_LOCK('ww_migrate', 30)");
        try {
            $pdo->exec('CREATE TABLE IF NOT EXISTS schema_migrations (version VARCHAR(100) NOT NULL PRIMARY KEY, applied_at DATETIME NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
            $done = array_column(self::all('SELECT version FROM schema_migrations'), 'version');
            foreach ($files as $file) {
                $name = basename($file);
                if (in_array($name, $done, true)) {
                    continue;
                }
                $sql = (string) file_get_contents($file);
                foreach (self::splitStatements($sql) as $statement) {
                    $pdo->exec($statement);
                }
                self::run('INSERT INTO schema_migrations (version, applied_at) VALUES (:v, :t)', ['v' => $name, 't' => self::now()]);
            }
        } finally {
            $pdo->query("SELECT RELEASE_LOCK('ww_migrate')");
        }
    }

    /** @return list<string> */
    private static function splitStatements(string $sql): array
    {
        $lines = array_filter(
            preg_split('/\R/', $sql) ?: [],
            static fn(string $line): bool => !str_starts_with(ltrim($line), '--'),
        );
        $parts = array_map('trim', explode(';', implode("\n", $lines)));
        return array_values(array_filter($parts, static fn(string $s): bool => $s !== ''));
    }
}
