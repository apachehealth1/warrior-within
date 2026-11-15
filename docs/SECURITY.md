# Security measures (release 1.1.0)

_Warrior Within is a demonstration with fictional data. These measures protect demo accounts and
make the demo trustworthy; they are not a HIPAA program (see AZURE-MIGRATION.md)._

## Accounts and sign-in
| Measure | How |
|---|---|
| Invitation-only sign-up | Admin-created codes (~100 bits random), single use, expire (1–60 days), revocable. Stored only as SHA-256 hashes. |
| Password storage | PHP's built-in `password_hash` with **Argon2id** (falls back to bcrypt if the server lacks Argon2id). Hashes upgrade automatically at sign-in. |
| Password rules | At least 12 characters; very common passwords and ones containing the email name are refused. |
| Sign-in errors | One generic message whether the email or the password was wrong; unknown emails take the same time to check (no account discovery). |
| Guessing limits | 6 wrong passwords per email or 30 per network address in 15 minutes → 15-minute wait. Sign-up 10/hour, setup 10/hour, password change 10/15 min. |
| Sessions | Server-side; cookie is **HttpOnly, Secure (HTTPS only), SameSite=Lax**; new session id at sign-in; 2-hour idle and 12-hour total limits; stored in the private folder. |
| Signed out everywhere | When a password is reset or changed, or a role or status changes, all other sessions for that account end. |
| Admin password resets | Random one-time temporary password, shown once to the admin, expires in 24 hours, must be replaced at next sign-in; nothing else works until then. Existing passwords are never shown or sent. |
| First admin | One-time setup screen protected by a secret setup code in `config.php`; locks once an admin exists. |
| No lock-out | An admin can't remove their own admin role or turn off their own account; the last active admin can't be removed. |

## Access control (checked by the server, not just hidden in the app)
| Who | May |
|---|---|
| Member (patient) | Their own rides, admission requests and messages; their own account |
| Provider | Everything a member may, plus all rides and accepting or declining them, plus admission requests routed to **their** facility or categories only (others answer "not found") |
| Administrator | Everything, plus invitations, accounts, roles, provider admission routing, resets, export, Reset Demo Rides, all admission requests |

Release 1.1.0 additions, all enforced on the server: one open admission request per member, service and provider; the first provider to accept a network request wins (atomic, so two acceptances can't both succeed); each member can read and mark read only their own messages; a provider-response message is written in the same database transaction as the status change, and only once.

## Web protections
- **CSRF:** every change request needs the session's secret token in a header, must be JSON, and must come from the site's own address (Origin check).
- **Injection:** all database access uses prepared statements (PDO, no emulated prepares).
- **Script injection (XSS):** React shows all text as text; the website sends a strict Content-Security-Policy (own files plus Google Fonts only).
- **Framing / sniffing / referrers:** `X-Frame-Options: DENY`, `frame-ancestors 'none'`, `nosniff`, referrer policy, permissions policy; HSTS once on HTTPS.
- **HTTPS only:** `.htaccess` redirects http → https; cookies are Secure.
- **Private code and settings** live in `warrior-private/`, outside the website folder (and it carries a deny-all `.htaccess` as a safety net). Hidden files, backups and `config.php` are blocked by name in the website folder; the API folder serves only `index.php`; no folder listings.
- **Errors:** visitors see a generic message; details go to `warrior-private/logs/php-errors.log`.
- **Caching:** API responses are `no-store`.
- **Audit log:** sign-ins (including failures), registrations, admin actions and ride decisions are recorded with time and network address (no passwords).

## Data minimisation
- Health-type information (medical details, journal, mood, goals, reminders, consent) never leaves the device. **Share My Info** (1.1.0) is a simulation: no email is sent, there is no email code or email service in the app, and the summary and recipient never leave the device. It is built behind one swappable service (`frontend/src/services/medical-share.ts`) so a secure service could be added later, deliberately and with review.
- The server stores: email, display name, role, persona choice, password hash, invitations, rides (fictional), admission requests and their history (fictional; no insurance, diagnoses or medical records), provider routing, provider-response messages, rate-limit counters, audit log.
- The export file contains no password hashes or invitation codes.

## Known limits of a shared-hosting demo
- Updates arrive by checking every 3 seconds, not instant push.
- No email of any kind (password resets are handled by the admin; Share My Info is simulated).
- No two-factor sign-in; worth adding before any real-data use.
