# Deploying Warrior Within to Namecheap Stellar (help.warriorwith.in)

_Release 1.1.0 · Last updated November 15, 2026._

> **Updating the existing 1.0.1 site?** Use **UPGRADE-NAMECHEAP-1.1.0.md** instead. This guide is
> for a brand-new installation only.

This guide uses only cPanel screens in your web browser. You will not type any commands.
Plan for about 30–40 minutes. Do the steps in order, and stop if something doesn't match what's
described.

> **Tested so far: locally only.** Everything was tested on a copy of this exact layout (Apache web
> server with `.htaccess`, PHP 8.3, MariaDB, HTTPS, website folder `help.warriorwith.in` beside
> `warrior-private`). It has **not** yet run on your Namecheap hosting. Step 10 is the checklist
> for testing on Namecheap itself.

## Your hosting layout
| What | Where |
|---|---|
| Your cPanel home folder | `/home/warrkxwp` |
| Main website (not touched) | `/home/warrkxwp/public_html` |
| Subdomain `help.warriorwith.in`, its web folder (already exists, HTTPS working) | `/home/warrkxwp/help.warriorwith.in` |
| Private folder (created by the ZIP, next to the web folder) | `/home/warrkxwp/warrior-private` |

## What's in the ZIP
`warrior-within-namecheap-1.1.0.zip` contains exactly three things at its top level:

| Item | What it is | Where it ends up |
|---|---|---|
| `help.warriorwith.in/` | The website: the app's screens, plus a small `api/` folder | Merges into your existing `/home/warrkxwp/help.warriorwith.in` |
| `warrior-private/` | The server code, database changes, and a settings **template** | `/home/warrkxwp/warrior-private`, **next to** (not inside) the web folder |
| `START-HERE.txt` | A short version of this guide | `/home/warrkxwp` (safe to delete) |

It never contains a real `config.php`, your database, or anyone's data.

---

## Step 1: Check what's already in the help.warriorwith.in folder (5 min)
Because the subdomain already exists, its folder may already hold files.
1. Log in to Namecheap → **Hosting List** → **Go to cPanel** → **File Manager**.
2. Click **Settings** (top right) → tick **Show Hidden Files (dotfiles)** → **Save**.
3. Open `/home/warrkxwp/help.warriorwith.in` and look at what's inside:
   - **Empty**, or only `cgi-bin`, `.well-known` and/or a default placeholder page (`index.html`, `index.php` or `default.html`): fine, continue. The ZIP adds its files and replaces a placeholder `index.html`. It never deletes `.well-known` (used by the HTTPS certificate) or `cgi-bin`.
   - **A real website or files you want to keep:** **stop here.** Select everything in the folder → **Compress** → ZIP → download it as a backup, and decide before continuing.
   - **An `index.php` placeholder:** harmless. The app's rules make `index.html` the home page. You can rename it to `index.php.old` after Step 5 to keep things tidy.
4. Go up to `/home/warrkxwp` and check there is **no** folder named `warrior-private` yet.

## Step 2: Confirm PHP, MySQL and HTTPS (5 min)
1. cPanel → **Select PHP Version** (also called "PHP Selector"). It applies to the whole account, including the main site. Use **8.1 or newer** (8.2 or 8.3 is ideal). If you change it, check the main site at `warriorwith.in` still works afterwards. On the **Extensions** tab, make sure **pdo_mysql** (or "nd_pdo_mysql") is ticked.
2. Confirm **MySQL Database Wizard** and **phpMyAdmin** appear in cPanel.
3. Open `https://help.warriorwith.in` and confirm the padlock (you said HTTPS is already working).

## Step 3: Create the database (5 min)
1. cPanel → **MySQL Database Wizard**.
2. Database name: `warrior`. cPanel adds your account prefix, giving `warrkxwp_warrior`. **Write down the full name.**
3. Username: `wwapp`, giving `warrkxwp_wwapp`. Use the **Password Generator** for a strong password. **Write down the full username and the password** somewhere private.
4. Privileges: tick **ALL PRIVILEGES** → **Next Step**.

You do **not** need to import anything: the app creates its own tables the first time it runs.

## Step 4: Upload the ZIP (3 min)
1. File Manager → go to your **home folder** `/home/warrkxwp` (the one that contains `public_html` and `help.warriorwith.in`). Not inside either of them.
2. Click **Upload** and choose `warrior-within-namecheap-1.1.0.zip`. Wait for 100%, then go back to File Manager.

## Step 5: Extract it (2 min)
1. In `/home/warrkxwp`, right-click the ZIP → **Extract** → the destination must be `/home/warrkxwp` → **Extract Files**.
2. Check `/home/warrkxwp` now shows `warrior-private/` next to `help.warriorwith.in/` and `public_html/`.
3. Open `help.warriorwith.in/` and check it contains `index.html`, `assets/`, `media/`, `api/` and `.htaccess` (plus anything that was there before, such as `.well-known`).
4. Optional: if Step 1 found an `index.php` placeholder, rename it to `index.php.old`.
5. You can delete the uploaded ZIP from the server afterwards. Keep a copy on your computer.

## Step 6: Fill in the private settings (5 min)
1. Open `/home/warrkxwp/warrior-private`. Right-click `config.example.php` → **Copy** → name the copy `config.php` (same folder).
2. Right-click `config.php` → **Edit**.
3. Replace these values, keeping the quote marks:
   - `db_name`: `warrkxwp_warrior` (the full name from Step 3)
   - `db_user`: `warrkxwp_wwapp` (the full username from Step 3)
   - `db_pass`: the database password from Step 3
   - `app_url`: already `https://help.warriorwith.in`; leave it
   - `setup_code`: a long secret phrase **you** make up (at least 20 characters), e.g. `blue-canyon-river-morning-2026`. Write it down; you need it once in Step 8.
4. **Save Changes**.

## Step 7: Check the API answers (1 min)
Open `https://help.warriorwith.in/api/?r=session`. You should see a short line of text that
includes `"ok":true` and `"setupNeeded":true`.

| If you see | It means |
|---|---|
| `not_configured` | `config.php` is missing or still has a placeholder. Recheck Step 6. |
| `server_error` | Usually wrong database details. Recheck the name, username and password from Step 3. |
| `not_installed` | `warrior-private` isn't next to `help.warriorwith.in`. Recheck Step 5. |
| A page of code, a download, or "File not found" | Stop and ask for help, with a screenshot. |

## Step 8: Create your administrator account (2 min)
1. Open `https://help.warriorwith.in`. You'll see **First-Time Setup**. (If you see an old placeholder page instead, reload the page; if it stays, stop and ask for help.)
2. Enter the **setup code** from Step 6, your name, your email and a strong password (12+ characters).
3. Click **Create Administrator**. You land on **Administrator Tools**.
4. Setup now locks itself.

## Step 9: Invite people (2 min each)
In **Administrator Tools → Invite Someone**: choose **Member** or **Provider**, add a note, choose
how long it's valid → **Create Invitation**. Copy the **link** (it starts with
`https://help.warriorwith.in/#/register?code=`) and send it privately. It's shown once, works once,
and expires.

Change roles, turn accounts off or on, or give someone a temporary password under **Accounts**.

For each **provider** account, set its **Admission routing** under **Accounts** (facility and
the request types it receives) → **Save Routing**. Until then, admission requests reach no provider.

## Step 10: Live-site checklist (test on Namecheap)
On your phone **and** computer:
- [ ] `http://help.warriorwith.in` switches to `https://` with a padlock.
- [ ] Signed out, any app page sends you to **Sign In**.
- [ ] A **Member** account doesn't see the star (provider console); typing `#/tools/provider` shows "Provider Access Only".
- [ ] Two accounts on two devices: the member requests a ride, the provider sees it within a few seconds, accepts it, and the member gets the **Ride Confirmed** notification.
- [ ] Reset a test account's password; the temporary password forces a new password.
- [ ] **Download Data Export** saves a file.
- [ ] `https://help.warriorwith.in/.htaccess` and `https://help.warriorwith.in/warrior-private/config.php` do **not** show any file.
- [ ] The main site `https://warriorwith.in` still works as before.

## Updates later
See [BACKUP-AND-ROLLBACK.md](BACKUP-AND-ROLLBACK.md). In short: back up, upload the new ZIP to
`/home/warrkxwp`, **Extract** (allow overwrite). Your `config.php`, database, accounts and rides are
never in the ZIP, so they stay as they are.

## Never share
The database password, the setup code, or the contents of `config.php`. Crop or blur them out of
screenshots.
