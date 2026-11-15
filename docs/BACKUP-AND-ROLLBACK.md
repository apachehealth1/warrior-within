# Backup and rollback

_Last updated: November 14, 2026 (release 1.0.1)._

## Backups that already exist
| Backup | What it is | Where |
|---|---|---|
| `warrior-within-backup-2026-11-14.zip` | The working version before reorganization (tag `v1-preview-working`) | Sent to you November 14, 2026. Verified complete and restorable. |
| `warrior-within-reorganized-2026-11-14.zip` | The reorganized code (tag `v2-reorganized`) | Sent to you November 14, 2026. Verified complete and restorable. |
| `warrior-within-source-1.0.0.zip` | Source code of release 1.0.0 with full history (tag `v3-backend-1.0.0`) | Sent November 14, 2026 |
| `warrior-within-source-1.0.1.zip` | Source code of release 1.0.1 with full history (tag `v3.1-help-subdomain-1.0.1`) | Sent with the 1.0.1 package |
| Release ZIPs | Each Namecheap release. **Install `warrior-within-namecheap-1.0.1.zip`** (for help.warriorwith.in); the earlier 1.0.0 ZIP used the old folder name and should not be installed | Keep every one you install; it's how you roll back |
| Original GitHub repository | `apachehealth1/warrior-app-testing26` | Never modified |

## How updates protect your data (built in and tested)
1. **Update ZIPs never contain `warrior-private/config.php`.** The release builder refuses to package it.
2. **Update ZIPs never contain the database, sessions or logs.** Accounts, invitations and rides live in MySQL.
3. **Database changes only add** (new tables or columns, never deleting data). They're applied automatically, once, the first time the updated site runs.
4. **Signed-in people stay signed in** through an update.

Tested locally: an update was extracted over a working install. `config.php` was byte-for-byte
unchanged, accounts were unchanged, an existing sign-in still worked, and a new database change
was applied automatically.

## Before every update (5 minutes)
1. cPanel → **phpMyAdmin** → click your Warrior Within database → **Export** → Quick → SQL → **Go**. Save the file, e.g. `warrior-db-2026-12-01.sql`.
2. cPanel → **File Manager** → home folder → select `help.warriorwith.in` **and** `warrior-private` → **Compress** → ZIP → download it, e.g. `warrior-files-2026-12-01.zip`.
3. Optional: **Administrator Tools → Download Data Export** (a readable copy of accounts, invitations and rides).

## Installing an update
File Manager → `/home/warrkxwp` → **Upload** the new release ZIP → right-click → **Extract** (allow it to overwrite). Then open the site and check the version on the session check (`/api/?r=session`).

## Rollback (if an update misbehaves)
1. **Files:** upload the **previous** release ZIP and Extract it over the current files. Your settings are untouched either way.
2. **Data** (only if the data itself is damaged): phpMyAdmin → your database → **Import** the `.sql` file you exported before the update.
3. If both are needed: restore the file backup ZIP from "Before every update", step 2.

## Starting the demo fresh
- Clear rides only: **Administrator Tools → Reset Demo Rides**.
- Everything (accounts too): ask Claude. It means emptying the database, which then runs First-Time Setup again.
