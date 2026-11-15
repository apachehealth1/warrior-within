# Changelog

## November 14, 2026: Release 1.0.1, packaged for help.warriorwith.in
- Website folder in the ZIP renamed to `help.warriorwith.in` (the existing subdomain's document root `/home/warrkxwp/help.warriorwith.in`); settings template `app_url` is `https://help.warriorwith.in`.
- Deployment guide rewritten for the existing subdomain (HTTPS already working); new first step checks the folder's existing contents.
- No changes to the app's screens, features, security or database design.

## November 14, 2026: Release 1.0.0, PHP backend and invite-only accounts
- PHP 8.1+ backend with MySQL, in layers (endpoints → rules → database access → sign-in). No add-on packages needed.
- Invite-only accounts: administrator setup screen (one-time), invitations (member or provider), registration with a fictional persona and fictional-data agreement, sign in/out, change password, My Account.
- Administrator Tools: invitations (create, revoke), accounts (role, turn off/on, temporary-password reset), data export, Reset Demo Rides.
- Provider screens restricted to provider and administrator accounts (checked by the server).
- Ride requests between accounts and devices via MySQL (checked every 3 seconds).
- Device-only data now has a separate slot per account on each device.
- "Demo · fictional data" label on every signed-in screen; demonstration notices on account forms.
- Security: Argon2id passwords, secure sessions, CSRF and origin checks, rate limits, audit log, strict security headers, private folder outside the website.
- Namecheap release package (`scripts/build-release.sh`) and step-by-step guide. Update-safe by design, and tested.
- Tested locally (79 API checks, 41 browser checks, update safety, pixel comparisons). See TESTING.md.

## November 14, 2026: Code reorganization (no visual changes)
- Backup created first: `warrior-within-backup-2026-11-14.zip` (tag `v1-preview-working`), tested by restoring and rebuilding it.
- App moved into `frontend/` as a plain React website; `backend/` and `docs/` added.
- Retired Grok's unused Node.js server, sign-in system, embedded database and preview tools (see ARCHITECTURE.md).
- New services layer: `services/config.ts` (which data source), `services/auth` (roles; open demo for now), `services/rides` split into swappable storage plugs.
- The provider star now asks the auth layer before showing (everyone still sees it until sign-in arrives).
- Media files now load with relative paths, so the site works at any address.
- Verified: 222 of 228 screen snapshots pixel-identical (the other 6 differ only where charts animate in), the Messages test and the 22-step two-session ride test pass.

## November 14, 2026: NEMT transportation demo
- Patient request → provider Transportation screen (PDF page 35) → accept or decline with fictional company and driver → patient notification and My Ride Status. Shared between devices in the Claude preview. Reset Demo.

## November 14, 2026: Messages fix
- Conversations open from the inbox; fixed a hidden crash in the conversation screen.
