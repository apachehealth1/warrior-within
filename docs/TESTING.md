# Testing record

## Release 1.2.0: December 8, 2026 (update for the 1.1.0 site)
Tested **locally** on the Namecheap-like copy, installing by extracting the actual release ZIP. Each test separately, with a time limit.

| Check | Result |
|---|---|
| Package contents | Website + private folder + START-HERE only; no `config.php`, data, sessions, logs, tests or source maps; `help.warriorwith.in` only; VERSION 1.2.0 |
| **Upgrade from a 1.1.0 site with data** (1.0.1 data → the 1.1.0 ZIP → used: routing set, admission request, Under Review, automatic message; then 1.2.0 ZIP extracted over it) | Whole database identical (every table's data and structure; activity log entries unchanged); `config.php` byte-for-byte unchanged; original passwords sign in; admin can route a provider to High Spirits Clinic and requests reach only that provider |
| Same ZIP extracted twice; rollback to 1.1.0; re-upgrade | All worked. On 1.1.0 a High Spirits request still works, shown without the clinic name |
| Server tests (`api_test`, `admissions_test`, `messages_test`) | **79/79, 58/58, 26/26** |
| Browser: original features / admissions / Messages / Share My Info | **41/41, 41/41, 25/25, 22/22**; no medical details on the server |
| Browser: new 1.2.0 features with accounts (`e2e-release-120`) | **17/17**: no pop-up on Sign In; pop-up after sign-in; ad → intake form → submit; routed provider receives it, another provider doesn't; Mark as Unread; pop-up returns after sign-out/sign-in in the same tab; activity and legal pages |
| Claude preview tests | Activities 111/111, legal 86/86, ad 19/19 + 14/14, Messages 12/12, rides 22/22, admissions 8/8, share 5/5 |

Test updates (not app bugs): older browser tests now close the one-time ad pop-up like a person would; the Messages test now expects the unread count to include the sponsored message (+1), and accepts any month in message dates (it had "Nov" hard-coded).

### Fixed during release testing
1. After **Mark as Unread**, signing out and in again in the same browser tab didn't bring the pop-up back until a page reload. Signing out now resets it.

## Release 1.1.0: November 15, 2026 (update for help.warriorwith.in)
Tested **locally** on a copy of the Namecheap layout (Apache + `.htaccess`, PHP 8.3, MariaDB, HTTPS,
`help.warriorwith.in` beside `warrior-private`), installing by extracting the actual release ZIP. Not
yet tested on Namecheap. Each test ran separately, with a time limit, on a fresh install unless noted.

| Check | Result |
|---|---|
| Package contents | Website + private folder + START-HERE only; no `config.php`, data, sessions, logs, tests or source maps; no `demo.warriorwith.in`; `app_url` template `https://help.warriorwith.in`; VERSION 1.1.0; no email-sending code |
| **Upgrade from 1.0.1 data** (1.0.1 ZIP + saved 1.0.1 database: 3 accounts, 2 invitations, 2 rides, 19 log entries; then 1.1.0 ZIP extracted over it) | `config.php` byte-for-byte unchanged; accounts, password hashes, invitations, rides, earlier log entries and existing table layouts identical; four new tables added; all three accounts sign in with their original passwords; wrong password still refused |
| Same ZIP extracted twice | No data changed; no database step repeated; sign-ins kept |
| Rollback: 1.0.1 files over 1.1.0 | 1.0.1 runs normally with the new tables present; sign-ins and rides work |
| Rollback: database (empty, then import a Quick-style export taken before the update) | Data identical to before the update; re-upgrade afterwards works |
| Database restored while 1.1.0 files stay | New tables re-created automatically (this failed before the fix below) |
| Backend API tests (`api_test.py`) | **79 / 79 passed** |
| Admission rules (`admissions_test.py`) | **58 / 58 passed**: routing scope, out-of-scope = not found, first acceptance wins, duplicates refused, member replies, history, admin overview |
| Member messages (`messages_test.py`) | **26 / 26 passed**: created only on real status changes, once, in the same database step; each member sees and marks only their own |
| Browser: original features, three people | **41 / 41 passed** |
| Browser: admission requests, six people | **41 / 41 passed** |
| Browser: Messages notifications | **25 / 25 passed** (unread count, read clears it, six samples unchanged, privacy) |
| Browser: Share My Info | **22 / 22 passed**, including: during compose and send only 3 routine GET requests; no request contained medical information or the recipient; nothing went to any other site. Afterwards no medical details or recipient in the database, server logs or session files |
| Claude preview (approved by the owner) | Share 5/5, admissions 8/8, rides 22/22, Messages 12/12; pixel comparison 219/228 identical to the previous approved preview (differences: the new button label and the animated charts) |

### Bug found and fixed during release testing
1. **Restoring a database backup could leave new tables missing.** The server skipped the database-upgrade check when a note in `warrior-private/logs/` said it was done. After restoring an older backup, that note was wrong, and admissions/Messages failed. It now asks the database itself (one tiny lookup per request). Verified with the rollback tests above.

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
