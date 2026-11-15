# Architecture

_Last updated: November 14, 2026 (release 1.0.1: deployed at help.warriorwith.in)._

## The big picture

```
 ┌──────────────────────── Browser (phone or computer) ────────────────────────┐
 │  Screens (frontend/src/routes, frontend/src/components)                      │
 │     │ never talk to servers or databases directly                            │
 │     ▼                                                                        │
 │  Services layer (frontend/src/services)                                      │
 │     ├─ api/client.ts   the ONLY code that calls the backend (adds CSRF token) │
 │     ├─ auth/           who is signed in, roles, fictional personas            │
 │     ├─ admin.ts        invitations, accounts, roles, resets, export           │
 │     ├─ rides/          ride requests ── storage plugs:                        │
 │     │                    claude-preview · this-device · php-api                │
 │     ├─ device-data.ts  per-account slot for device-only data                  │
 │     └─ config.ts       which plug to use (chosen at build time)               │
 │                                                                              │
 │  Device-only data (frontend/src/lib/store.ts) → saved in this browser only    │
 └──────────────────────────────────┬───────────────────────────────────────────┘
                                    │ JSON over HTTPS:  /api/?r=<route>
 ┌──────────────────────────────────▼───────────────────────────────────────────┐
 │  help.warriorwith.in/api/index.php  (tiny entry file; finds warrior-private)  │
 │  warrior-private/app/                                                        │
 │     Http/Api.php      routes, JSON in/out, CSRF + origin checks, headers      │
 │     Services/         rules: accounts, invitations, admin, rides, limits      │
 │     Auth/             passwords (Argon2id), sessions (secure cookie)          │
 │     Repositories/     the ONLY code that talks to MySQL (PDO prepared stmts)  │
 │  warrior-private/config.php   private settings (never in the code or ZIPs)    │
 └──────────────────────────────────┬───────────────────────────────────────────┘
                                    ▼
                        MySQL (cPanel) → Azure Database for MySQL later
```

## Two builds of the same frontend
| Build | Command | Shared data | Accounts |
|---|---|---|---|
| Claude preview | `npm run build:preview` | Claude shared storage | Open demo: everyone has every role |
| Namecheap release | `scripts/build-release.sh` (sets `VITE_DATA_SOURCE=php-api`) | PHP + MySQL | Invite-only accounts |

## Roles
| Role | Sees |
|---|---|
| Member (`patient`) | The member experience. No provider star; provider addresses show "Provider Access Only". |
| Provider | Member experience + provider console (star), Transportation, ride decisions |
| Administrator | Both experiences + Administrator Tools (invitations, accounts, roles, temporary passwords, export, Reset Demo Rides) |

The server enforces these; the app only hides what a role can't use.

## API (all JSON; POST needs `X-CSRF-Token`)
| Route | Method | Who |
|---|---|---|
| `session` | GET | anyone: current user, CSRF token, whether setup is needed, version |
| `setup` | POST | once, with the setup code: creates the first administrator |
| `auth/register` · `auth/login` · `auth/logout` | POST | visitors / signed-in |
| `auth/change-password` · `profile` | POST | signed-in |
| `rides` | GET / POST | members: their own; providers/admins: all |
| `rides/{id}/accept` · `rides/{id}/decline` | POST | provider, admin |
| `rides/reset` | POST | admin |
| `admin/users` · `admin/invites` | GET | admin |
| `admin/invites` · `admin/invites/{id}/revoke` | POST | admin |
| `admin/users/{id}/role` · `…/status` · `…/reset-password` | POST | admin |
| `admin/export` | GET | admin (file download) |

## Deployment layout (Namecheap home folder)
```
/home/warrkxwp/public_html/            main site (untouched)
/home/warrkxwp/help.warriorwith.in/    subdomain web folder: index.html, assets/, media/, .htaccess, api/
/home/warrkxwp/warrior-private/        app/, database/migrations/, VERSION, config.php, sessions/, logs/
```

## History
The first version came from Grok's App Builder (Node.js server, Better Auth, PGlite). Those parts
were retired in the November 14 reorganization; they're kept in the backups.
