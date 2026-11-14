# Backup and rollback

_Last updated: November 14, 2026. The update ZIP and admin export steps arrive with the backend phase._

## Backups that already exist
| Backup | What it is | Where |
|---|---|---|
| `warrior-within-backup-2026-11-14.zip` | The working version before reorganization: source code, the built site, and the full change history (tag `v1-preview-working`) | Sent to you on November 14, 2026. Keep a copy on your computer. |
| Claude preview version history | Every published preview version | Claude keeps it |
| Original GitHub repository | `apachehealth1/warrior-app-testing26` | Never modified |

## How Namecheap updates will protect your data (design rules)
1. **Update ZIPs never contain `warrior-private/config.php`.** The private settings file is created once, by hand, and an update can't replace it.
2. **Update ZIPs never touch the database.** Accounts, rides and other shared data live in MySQL, not in files.
3. **Database changes only add.** New tables or columns come as numbered files that never delete or rewrite existing data, and each one can be run safely twice.
4. **Each release is versioned.** The admin page shows the version number, and every release ZIP is kept, so going back means re-uploading the previous ZIP.

## Before every update (5 minutes)
1. cPanel → **phpMyAdmin** → select the Warrior Within database → **Export** → Quick → SQL → Go. Save the file with today's date.
2. cPanel → **File Manager** → select `public_html` (of the demo subdomain) and `warrior-private` → **Compress** → ZIP. Download it.

## Rollback (if an update misbehaves)
1. Upload the **previous release ZIP** and extract it over the current files.
2. Only if the data itself is damaged: phpMyAdmin → **Import** the database file you exported before the update.
