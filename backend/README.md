# Warrior Within — backend (PHP + MySQL)

**Status: release 1.0.0.** Plain PHP 8.1+, no add-on packages. See docs/ARCHITECTURE.md for the API and docs/SECURITY.md for protections.

The backend serves only **shared demo data**: accounts, fictional persona choice, rides, and later
other shared features. Health-type demo data stays on each person's device and never comes here.

## Folder layout (and where each part goes on Namecheap)

| Folder | What it holds | On Namecheap | On Azure later |
|---|---|---|---|
| `public/api/` | One small entry file (`index.php`) and `.htaccess`. No logic. | `public_html/api/` (inside the subdomain's web folder) | App Service web root |
| `app/` | All PHP code, in layers: `Http/` (endpoints) → `Services/` (rules) → `Repositories/` (database access) → `Auth/` (sign-in) | `warrior-private/app/` — **above** the web folder, so it can't be opened from a browser | Same code |
| `private/config.example.php` | A template for private settings | Copied **once** to `warrior-private/config.php` and filled in by hand. Never included in update ZIPs. | App Service settings |
| `database/migrations/` | Numbered SQL files that **only add** tables or columns, never delete data | Applied automatically, once each, the first time the site runs after an install or update | Azure Database for MySQL |
| `tests/api_test.py` | Automated API tests (run against a test install with an empty database) | Not uploaded | Same |

## Rules this backend will follow
- Only the `Repositories/` layer talks to MySQL (via PDO prepared statements), so moving databases means changing one layer.
- Only the `Auth/` layer knows how sign-in works, so it can be swapped for Microsoft sign-in later.
- No passwords, keys or database details in the frontend or in the code history.
- The frontend talks to it only through `frontend/src/services/` using a documented JSON API.
