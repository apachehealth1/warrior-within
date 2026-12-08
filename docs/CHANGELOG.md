# Changelog

## December 8, 2026: Release 1.2.0 (update for the 1.1.0 site at help.warriorwith.in)
- **Sober Activities:** each of the nine activity cards opens its own page (`#/activities/<name>`) with five fictional listings across Phoenix, Tempe, Scottsdale, Mesa and Prescott: day, start time, meeting spot, detail line, cost, 3–5 star rating. Listings in `frontend/src/lib/sober-activities.ts`.
- **Free Legal Assistance:** each of the six options opens its own page (`#/legal/<name>`) with five fictional legal resources: services, case-type tags, hours, office, how to start, 555 phone, cost, 3–5 star rating, "not legal advice" note. Listings in `frontend/src/lib/legal-resources.ts`.
- **Sponsored messages:** High Spirits Clinic (Tempe; traditional healing, equine-assisted therapy, workforce training, job placement). One-time pop-up (never on sign-in screens), "Sponsored" message pinned at the top of Messages, counts toward the unread number. **Request More Information** opens the admission intake form with the clinic selected and profile details filled in; requests go to the provider routed to High Spirits Clinic. **Mark as Unread** resets it for the next demo (pop-up returns on the next visit or sign-in). Ads in `frontend/src/lib/announcements.ts`.
- High Spirits Clinic added to the facility list (app and server; outpatient + counseling).
- No database change; no `config.php` change. New guide: UPGRADE-NAMECHEAP-1.2.0.md.
- Code also saved to the private GitHub repository `apachehealth1/warrior-within` (the original `warrior-app-testing26` untouched).

## November 15, 2026: Release 1.1.0 (update for the 1.0.1 site at help.warriorwith.in)
- **Admission requests:** one admission/referral form for BHRF, residential, IOP, outpatient/MAT and counseling, reached from Treatment Options, Recovery Housing, IOP and counseling screens. Requests go to one chosen facility or to every provider handling that category; scope enforced by the server; first acceptance wins; Mark Under Review, Request More Info (member replies), Accept Referral, Decline/Pass; full history; My Admission Requests for members; Admission Requests in the provider console; Administrator Tools: provider admission routing and an all-requests overview. Form no longer asks for insurance, ethnicity or tribal affiliation.
- **Messages notifications:** when a provider responds to an admission or ride request, the member gets a permanent message in Messages (who responded, the status, next steps), plus an unread count on the Messages tab. Written in the same database step as the response, never duplicated, private to each member. The six sample conversations are unchanged.
- **Share My Info:** the My Medical Information button is now "Share My Info" and opens an email-style screen (To, fixed Subject, read-only summary built from My Medical Information). Sending is simulated: no email, nothing leaves the device.
- **Update safety fix:** the server now asks the database which changes it already has (instead of a note in `logs/`), so restoring a database backup can never leave new tables missing.
- Database: four new tables (`provider_profiles`, `admission_requests`, `admission_events`, `member_messages`), added automatically; nothing existing changes. No `config.php` changes.
- New guide: UPGRADE-NAMECHEAP-1.1.0.md. Tested locally: upgrade from 1.0.1 data, rollback both ways, 163 server checks and 129 browser checks. See TESTING.md.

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
