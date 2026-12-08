# Backup and rollback

_Last updated: December 8, 2026 (release 1.2.0). Step-by-step 1.1.0 → 1.2.0 guide: UPGRADE-NAMECHEAP-1.2.0.md._

## Backups that already exist
| Backup | What it is | Where |
|---|---|---|
| `warrior-within-backup-2026-11-14.zip` | The working version before reorganization (tag `v1-preview-working`) | Sent to you November 14, 2026. Verified complete and restorable. |
| `warrior-within-reorganized-2026-11-14.zip` | The reorganized code (tag `v2-reorganized`) | Sent to you November 14, 2026. Verified complete and restorable. |
| `warrior-within-source-1.0.0.zip` | Source code of release 1.0.0 with full history (tag `v3-backend-1.0.0`) | Sent November 14, 2026 |
| `warrior-within-source-1.0.1.zip` | Source code of release 1.0.1 with full history (tag `v3.1-help-subdomain-1.0.1`) | Sent with the 1.0.1 package |
| `warrior-within-source-1.1.0.zip` | Source code of release 1.1.0 with full history (tag `v4-release-1.1.0`) | Sent with the 1.1.0 package |
| `warrior-within-source-1.2.0.zip` | Source code of release 1.2.0 with full history | Sent with the 1.2.0 package |
| GitHub `apachehealth1/warrior-within` | Private copy of the code, updated after each approved change | github.com |
| Release ZIPs | Each Namecheap release. **Current: `warrior-within-namecheap-1.2.0.zip`**, an update for the live 1.1.0 site (UPGRADE-NAMECHEAP-1.2.0.md). Keep `warrior-within-namecheap-1.1.0.zip`: it's the rollback. The earlier 1.0.0 ZIP used the old folder name and should never be installed | Keep every one you install; it's how you roll back |
| Original GitHub repository | `apachehealth1/warrior-app-testing26` | Never modified |

## How updates protect your data (built in and tested)
1. **Update ZIPs never contain `warrior-private/config.php`.** The release builder refuses to package it.
2. **Update ZIPs never contain the database, sessions or logs.** Accounts, invitations and rides live in MySQL.
3. **Database changes only add** (new tables or columns, never deleting data). They're applied automatically, once, the first time the updated site runs.
4. **Signed-in people stay signed in** through an update.
5. **The server asks the database which changes it has**, so after restoring an older database backup, newer changes are re-applied automatically (fixed in 1.1.0; 1.0.x relied on a note in `logs/`).

Tested locally (1.0.1 → 1.1.0, with saved 1.0.1 data): `config.php` byte-for-byte unchanged; accounts,
password hashes, invitations, rides and the activity log identical; original passwords still sign in;
four new tables added; extracting twice changed nothing; file rollback, database rollback and
re-upgrade all worked.

## Before every update (5 minutes)
1. cPanel → **phpMyAdmin** → click your Warrior Within database → **Export** → Quick → SQL → **Export/Go**. Save the file, e.g. `warrior-db-2026-12-01.sql`.
2. cPanel → **File Manager** → home folder → select `help.warriorwith.in` **and** `warrior-private` → **Compress** → ZIP → download it, e.g. `warrior-files-2026-12-01.zip`.
3. Optional: **Administrator Tools → Download Data Export** (a readable copy of accounts, invitations and rides).

## Installing an update
File Manager → `/home/warrkxwp` → **Upload** the new release ZIP → right-click → **Extract** (allow it to overwrite). Then open the site and check the version on the session check (`/api/?r=session`).

## Rollback (if an update misbehaves)
1. **Files:** upload the **previous** release ZIP and Extract it over the current files. Your settings are untouched either way.
2. **Data** (only if the data itself is damaged): phpMyAdmin → your database → **Structure** → **Check all** → With selected: **Drop** → untick **Enable foreign key checks** → **Yes**; then **Import** the `.sql` file you exported before the update. (A Quick export has no "drop table" lines, so importing over existing tables fails; the tables must be removed first.)
3. If both are needed: restore the file backup ZIP from "Before every update", step 2.

## Starting the demo fresh
- Clear rides only: **Administrator Tools → Reset Demo Rides**.
- Everything (accounts too): ask Claude. It means emptying the database, which then runs First-Time Setup again.
