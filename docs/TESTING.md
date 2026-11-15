# Testing record

## Release 1.0.1: November 14, 2026 (packaging for help.warriorwith.in)
Same app code as 1.0.0; only the package's website folder name, the settings template's `app_url`
and the documentation changed. Re-verified **locally** with the website folder named
`help.warriorwith.in` and the site served as `https://help.warriorwith.in`. Not yet tested on Namecheap.

| Check | Result |
|---|---|
| Package contents | All required files present; no settings, data, tests or source maps; no remaining `demo.warriorwith.in` references; `app_url` template is `https://help.warriorwith.in` |
| App unchanged | All 30 app files byte-identical to the tested 1.0.0 package |
| Backend API tests (fresh install from the 1.0.1 ZIP) | **79 / 79 passed** |
| Browser end-to-end, three people | **41 / 41 passed** (invitation links use `https://help.warriorwith.in/#/register?code=…`) |

## Release 1.0.0: November 14, 2026

### Where it was tested
**Locally only**, in Claude's workspace, on a copy of the Namecheap layout:
- Apache 2.4 reading the same `.htaccess` files, with HTTPS (self-signed certificate)
- PHP 8.3 with `pdo_mysql`, MariaDB 10.11
- Home folder with `demo.warriorwith.in/` (web folder) and `warrior-private/` side by side
- Installed by **extracting the actual release ZIP**, exactly as in the cPanel guide

PHP compatibility: run on PHP 8.3; the code was scanned to use nothing newer than PHP 8.1 (not run on 8.1 itself).

**Not yet tested on Namecheap Stellar.** Namecheap's server software, PHP settings, SSL and DNS
may differ. The live-site checklist (DEPLOY-NAMECHEAP.md, Step 11) covers that.

### Results
| Suite | Result | What it covers |
|---|---|---|
| Backend API tests (`backend/tests/api_test.py`) | **79 / 79 passed** | Setup lock, invitations, registration, sign-in/out, session cookie flags, CSRF and origin checks, roles and access control, rides between accounts, admin roles/status/resets, temporary passwords, export, rate limiting, private files unreachable, security headers |
| Browser end-to-end, three people, separate sessions | **41 / 41 passed** | First-time setup, invitation links, persona choice, fictional-data agreement, provider screens restricted, journal and medical data never reach the server, ride request → provider accept/decline → patient notification and status, sign-in on a second device, admin password reset → forced new password, role change, export download, shared computer keeps accounts' device data apart |
| Update safety | **passed** | Extracting an update over a working install kept `config.php`, accounts and sign-ins; a new database change applied automatically |
| Setup mistakes | **passed** | Missing/placeholder settings, wrong database password and misplaced private folder each show the message described in the guide |
| Claude preview (no accounts): pixel comparison | **220 / 228 identical** | Remaining 8 differ only where the two charts animate (also varies between identical runs) |
| Namecheap build: pixel comparison | **all screens identical except intended additions** | Additions: "Demo · fictional data" label in the top bar; "My Account & Sign Out" on Profile; "Administrator Tools" card in the Provider Console (admins); one-line data note on ride screens |
| Messages | **12 / 12 passed** | All six conversations open, reply, return |
| Claude-preview ride workflow | **22 / 22 passed** | Unchanged |

### Bugs found and fixed during this testing
1. The provider's Transportation screen could open on an old, already-answered ride instead of a new waiting request.
2. The admin account list didn't refresh while open (new sign-ups didn't appear). Now refreshes every 15 seconds, on returning to the tab, and with a **Refresh Lists** button.
3. After an admin reset, the next sign-in on an already-open page failed with "session needs refreshing". The app now fetches a fresh security token and retries.
4. After choosing a new password, ride updates didn't resume until a page reload.
5. Form hints were read by screen readers as part of each field's name (accessibility).
6. PHP's default cache header replaced the API's "never cache" header.
