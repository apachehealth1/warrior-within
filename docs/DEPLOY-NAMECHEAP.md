# Deploying to Namecheap Stellar (demo.warriorwith.in)

_Status: **draft plan.** Nothing has been deployed. The step-by-step guide is finalized when the
backend is ready, and tested locally first. Local testing is separate from testing on your Namecheap hosting._

## Before deployment: confirm in cPanel
- [ ] The subdomain `demo.warriorwith.in` is free (cPanel → **Domains** / **Subdomains**) and creating it won't affect the main site.
- [ ] **Select PHP Version** offers PHP 8.1 or higher.
- [ ] **MySQL Databases** and **phpMyAdmin** are available.
- [ ] **SSL/TLS Status** can issue a free certificate for the subdomain (the site must load as `https://`).

## The one-time setup (planned)
1. Create the subdomain `demo.warriorwith.in` (it gets its own web folder).
2. **MySQL Database Wizard**: create the database and user; write down the name, user and password.
3. **phpMyAdmin → Import**: load `database.sql` from the release ZIP.
4. **File Manager**: upload the release ZIP to your home folder and **Extract**. It places the website in the subdomain's web folder and the PHP code in `warrior-private/`, above the web folder.
5. Copy `warrior-private/config.example.php` to `warrior-private/config.php` and paste in the database details from step 2.
6. Confirm the padlock (`https://`).
7. Open the one-time setup page to create your **admin** account. It locks itself afterward.
8. From the admin page, create invite codes for friends and assign the provider role where needed.

## Updates
See [BACKUP-AND-ROLLBACK.md](BACKUP-AND-ROLLBACK.md): back up first, then upload and extract the new ZIP.
