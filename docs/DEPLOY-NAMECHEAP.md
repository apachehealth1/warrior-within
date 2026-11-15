# Deploying Warrior Within to Namecheap Stellar (demo.warriorwith.in)

_Release 1.0.0 · Last updated November 14, 2026._

This guide uses only cPanel screens in your web browser. You will not type any commands.
Plan for about 45 minutes the first time. Do the steps in order, and stop if something doesn't
match what's described; ask Claude before continuing.

> **Tested so far: locally only.** Everything was tested in Claude's workspace on a copy of the
> same setup (Apache web server with `.htaccess`, PHP 8.3, MariaDB, HTTPS). It has **not** yet run
> on your Namecheap hosting. Step 11 is the checklist for testing on Namecheap itself.

## What's in the ZIP

`warrior-within-namecheap-1.0.0.zip` contains exactly three things at its top level:

| Item | What it is | Where it ends up |
|---|---|---|
| `demo.warriorwith.in/` | The website: the app's screens, plus a small `api/` folder | Your home folder (it becomes the subdomain's web folder) |
| `warrior-private/` | The server code, database changes, and a settings **template** | Your home folder, **next to** (not inside) the website folder |
| `START-HERE.txt` | A short version of this guide | Your home folder (safe to delete) |

It never contains a real `config.php`, your database, or anyone's data, so extracting it can
never overwrite those.

---

## Step 1: Check what's already on your hosting (5 min)
1. Log in to Namecheap → **Hosting List** → **Go to cPanel**.
2. Open **Domains** (or **Subdomains**, depending on your cPanel version).
3. Check whether `demo.warriorwith.in` already exists. If it does, **stop and tell Claude**; we'll pick another name.
4. Note the main domain's **Document Root** (usually `public_html`). We won't touch it.
5. Open **File Manager** and look at your home folder (the folder that contains `public_html`). Check there is no folder named `demo.warriorwith.in` or `warrior-private` already.

## Step 2: Confirm PHP, MySQL and SSL are available (5 min)
1. cPanel → **Select PHP Version** (also called "PHP Selector"). Choose **8.1 or newer** (8.2 or 8.3 is ideal) and click **Set as current**. On the **Extensions** tab, make sure **pdo_mysql** (or "nd_pdo_mysql") is ticked.
2. Confirm **MySQL Databases**, **MySQL Database Wizard** and **phpMyAdmin** appear in cPanel.
3. Confirm **SSL/TLS Status** appears in cPanel (that's where free certificates are issued).

## Step 3: Create the subdomain (5 min)
1. cPanel → **Domains** → **Create a New Domain** (older cPanel: **Subdomains**).
2. Domain: `demo.warriorwith.in`.
3. **Document Root**: type exactly `demo.warriorwith.in`. Untick "Share document root with warriorwith.in" if that option appears. It must **not** be inside `public_html`.
4. Click **Submit** / **Create**.
5. If your domain's DNS is managed at Namecheap, the subdomain's address record is usually created for you. If your DNS is managed elsewhere, tell Claude and we'll add the record together.

## Step 4: Turn on HTTPS for the subdomain (5–30 min, mostly waiting)
1. cPanel → **SSL/TLS Status**.
2. Find `demo.warriorwith.in` (and `www.demo.warriorwith.in` if listed). Tick them and click **Run AutoSSL** (Namecheap may label this differently).
3. Wait until it shows a valid certificate. New subdomains can take a little while.
4. In a browser, open `https://demo.warriorwith.in`. A padlock (even on an empty or default page) means this step is done.

## Step 5: Create the database (5 min)
1. cPanel → **MySQL Database Wizard**.
2. Database name: `warrior`. cPanel adds your account prefix, giving something like `abcd1234_warrior`. **Write down the full name.**
3. Username: `wwapp`, giving `abcd1234_wwapp`. Use the **Password Generator** for a strong password. **Write down the full username and the password.**
4. Privileges: tick **ALL PRIVILEGES** → **Next Step**.

You do **not** need to import anything: the app creates its own tables the first time it runs.

## Step 6: Upload and extract the ZIP (5 min)
1. cPanel → **File Manager**. Click **Settings** (top right) → tick **Show Hidden Files (dotfiles)** → **Save**.
2. Go to your **home folder**: the one that **contains** `public_html`, not `public_html` itself.
3. Click **Upload** and choose `warrior-within-namecheap-1.0.0.zip`. Wait for 100%.
4. Back in File Manager, right-click the ZIP → **Extract** → keep the suggested folder (your home folder) → **Extract Files**.
5. You should now see `demo.warriorwith.in/` and `warrior-private/` side by side, next to `public_html/`.
6. Open `demo.warriorwith.in/` and check it contains `index.html`, `assets/`, `media/`, `api/` and `.htaccess`.
7. You can delete the uploaded ZIP afterwards. Keep a copy on your computer.

## Step 7: Fill in the private settings (5 min)
1. Open `warrior-private/`. Right-click `config.example.php` → **Copy** → name the copy `config.php` (in the same folder).
2. Right-click `config.php` → **Edit**.
3. Replace these values, keeping the quote marks:
   - `db_name`: the full database name from Step 5 (e.g. `abcd1234_warrior`)
   - `db_user`: the full username from Step 5 (e.g. `abcd1234_wwapp`)
   - `db_pass`: the database password from Step 5
   - `app_url`: `https://demo.warriorwith.in`
   - `setup_code`: a long secret phrase **you** make up (at least 20 characters), e.g. `blue-canyon-river-morning-2026`. Write it down; you need it once in Step 9.
4. **Save Changes**.

## Step 8: Check the API answers (1 min)
Open `https://demo.warriorwith.in/api/?r=session` in your browser. You should see a short line of
text that includes `"ok":true` and `"setupNeeded":true`.

| If you see | It means |
|---|---|
| `not_configured` | `config.php` is missing or still has a placeholder. Recheck Step 7. |
| `server_error` | Usually wrong database details. Recheck the names and password from Step 5. |
| `not_installed` | `warrior-private` isn't next to the website folder. Recheck Step 6. |
| A page of code, or "File not found" | Tell Claude what you see. |

## Step 9: Create your administrator account (2 min)
1. Open `https://demo.warriorwith.in`. You'll see **First-Time Setup**.
2. Enter the **setup code** from Step 7, your name, your email and a strong password (12+ characters).
3. Click **Create Administrator**. You land on **Administrator Tools**.
4. Setup now locks itself. Nobody can use it again.

## Step 10: Invite people (2 min each)
In **Administrator Tools → Invite Someone**:
1. Choose **Member** or **Provider**, add a note (e.g. "Sam – investor"), choose how long it's valid.
2. **Create Invitation**. Copy the **link** and send it privately (text or email). It's shown only once, works once, and expires.
3. They open it, choose a display name, email, password and fictional persona, and agree to the fictional-data terms.

Change someone's role, turn an account off or on, or give them a temporary password under **Accounts**.

## Step 11: Live-site checklist (test on Namecheap)
Do these on your phone **and** computer, and tell Claude anything that doesn't work:
- [ ] `http://demo.warriorwith.in` switches to `https://` with a padlock.
- [ ] Signed out, any app page sends you to **Sign In**.
- [ ] A **Member** account doesn't see the star (provider console); typing `#/tools/provider` shows "Provider Access Only".
- [ ] Two accounts on two devices: the member requests a ride, the provider sees it within a few seconds, accepts it, and the member gets the **Ride Confirmed** notification.
- [ ] Reset a test account's password; the temporary password forces a new password.
- [ ] **Download Data Export** saves a file.
- [ ] Opening `https://demo.warriorwith.in/../warrior-private/config.php` or `https://demo.warriorwith.in/.htaccess` does **not** show the file.

## Updates later
See [BACKUP-AND-ROLLBACK.md](BACKUP-AND-ROLLBACK.md). In short: back up, upload the new ZIP to the
home folder, **Extract** (allow it to overwrite). Your `config.php`, database, accounts and rides are
never in the ZIP, so they stay as they are. Database changes in an update apply automatically.

## If you get stuck
Tell Claude which step and what you see (a screenshot helps). Private details (passwords, the
setup code) never need to be shared. Crop or blur them.
