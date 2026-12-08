# Upgrading Warrior Within from 1.1.0 to 1.2.0 on Namecheap (help.warriorwith.in)

_Release 1.2.0 · Written December 8, 2026._

This guide **updates your existing, working 1.1.0 site**. It is **not** a new installation:
you will **not** create a database, edit `config.php`, or run First-Time Setup again.

You only use cPanel screens in your web browser. No commands. Plan for **about 35 minutes**
(15 for backups, 5 to install, 15 to test). Do the parts in order. If anything doesn't match what's
described, **stop** and ask before continuing. Your backups mean nothing is lost by stopping.

> **Demonstration only.** Fictional information only. No real patient information, diagnoses or
> insurance details.

---

## What's new in 1.2.0
1. **Sober Activities pages.** Each of the nine activity cards (Morning Hike, 12-Step Meetings, Game
   Night, Volunteer Work, Gym, the two Creative Arts cards, Sober Coffee, Outdoor Sports) opens its own
   page with five fictional listings across Phoenix, Tempe, Scottsdale, Mesa and Prescott: days,
   start times and 3–5 star ratings.
2. **Free Legal Assistance pages.** Each of the six options opens a page of five fictional legal
   resources: services, case types, hours, office, how to start, 555 phone number, star rating.
3. **Sponsored message: High Spirits Clinic (Tempe).** A one-time pop-up after signing in, and a
   **Sponsored** message at the top of Messages. **Request More Information** opens the admission
   intake form with High Spirits Clinic selected; submitting sends the request to the provider
   account you assign to High Spirits Clinic (Part E1). **Mark as Unread** sets the ad up again for
   your next demo: it pops up again at the next sign-in.

## What stays exactly the same
| Kept as is | Why it's safe |
|---|---|
| Accounts and **passwords**, invitations, rides | They live in the database. The ZIP contains no database. |
| Admission requests, their history, provider routing, Messages notifications | Same, in the database. |
| `warrior-private/config.php` (database password, setup code) | The ZIP **never** contains `config.php`. |
| People who are signed in | Sign-ins are kept in `warrior-private/sessions`, which the ZIP doesn't contain. |
| Your main site `warriorwith.in` (`public_html`) | The ZIP doesn't touch it. |

**No database change at all in 1.2.0.** Coming from 1.1.0, no tables are added or changed.

### How this was tested (on a copy, not on your site)
- A copy of a 1.1.0 site with data in every table (accounts, invitations, rides, provider routing,
  an admission request with its history, an automatic Messages note, the activity log) was upgraded
  with this exact ZIP. The **whole database was identical** afterwards, `config.php` was
  **byte-for-byte unchanged**, and every account signed in with its **original password**.
- Extracting the same ZIP twice changed nothing. **Rollback** (putting the 1.1.0 ZIP back) worked,
  and upgrading again afterwards worked.
- Server tests: 79 + 58 + 26 checks passed. Browser tests: 41 (existing features) + 41
  (admissions) + 25 (Messages) + 22 (Share My Info) + 17 (new 1.2.0 features) passed.
- Share My Info still sends nothing: no medical details reached the server.

Tested on a copy of your hosting layout (Apache with `.htaccess`, PHP 8.3, MariaDB, HTTPS). It has
not run on Namecheap itself yet; Part D is the live check.

---

## Before you start: have these ready
- [ ] `warrior-within-namecheap-1.2.0.zip` (the update) saved on your computer.
- [ ] `warrior-within-namecheap-1.1.0.zip` (the version you installed before) saved on your
      computer. **You need it to roll back.** If you can't find it, ask for it again first.
- [ ] Your administrator email and password for `help.warriorwith.in`.
- [ ] A quiet time when nobody is demonstrating the app.

## Your hosting layout (unchanged)
| What | Where |
|---|---|
| cPanel home folder | `/home/warrkxwp` |
| Main website (not touched) | `/home/warrkxwp/public_html` |
| Warrior Within website folder | `/home/warrkxwp/help.warriorwith.in` |
| Private folder (code + your `config.php`) | `/home/warrkxwp/warrior-private` |

---

## Part A: Check what's running now (2 min)
1. Open **`https://help.warriorwith.in/api/?r=session`** in your browser.
2. You should see **`"ok":true`** and **`"version":"1.1.0"`**.
   - If it says something else, **stop** and ask before continuing.
3. Open **`https://help.warriorwith.in`**, sign in as administrator, check the site works, sign out.

## Part B: Make backups (15 min)

### B1. Database backup (phpMyAdmin)
1. Namecheap → **Hosting List** → **Go to cPanel**.
2. Open **phpMyAdmin** (Databases section). It opens in a new tab.
3. In the left column, click your Warrior Within database (`warrkxwp_warrior`).
4. Click **Export** at the top. Export method: **Quick**. Format: **SQL**. Click **Export** (or **Go**).
5. Rename the downloaded file to **`warrior-db-before-1.2.0.sql`**.
6. Check it's **more than a few KB**. (Optional: open it in Notepad/TextEdit and see lines like
   `CREATE TABLE \`users\``; close **without saving**.)

### B2. Files backup (File Manager)
1. cPanel → **File Manager** → **Settings** (top right) → tick **Show Hidden Files (dotfiles)** →
   **Save**.
2. Go to **`/home/warrkxwp`** (house icon).
3. Click **`help.warriorwith.in`**, then hold **Ctrl** (Windows) or **⌘ Cmd** (Mac) and click
   **`warrior-private`**, so **both** are selected.
4. **Compress** → **Zip Archive** → name it **`warrior-files-before-1.2.0.zip`** →
   **Compress File(s)** → **Close**.
5. Right-click the new ZIP → **Download**. Keep it **private** (it holds your settings).
6. Back in File Manager, delete that ZIP from the server (right-click → **Delete**).

### B3. Readable data copy (optional, 1 min)
Sign in → **Administrator Tools** → **Download Data Export**. Keep it with your backups.

**Do not continue until `warrior-db-before-1.2.0.sql` and `warrior-files-before-1.2.0.zip` are
saved on your computer.**

---

## Part C: Install the update (5 min)

### C1. Upload
1. cPanel → **File Manager** → **`/home/warrkxwp`**.
   - The path bar must say `/home/warrkxwp`, **not** `.../help.warriorwith.in` or `.../public_html`.
2. **Upload** → **Select File** → **`warrior-within-namecheap-1.2.0.zip`**.
3. Wait for **100%** (green), then **Go Back to "/home/warrkxwp"**.

### C2. Extract
1. Right-click **`warrior-within-namecheap-1.2.0.zip`** → **Extract**.
2. The destination must say **`/home/warrkxwp`** → **Extract File(s)**.
3. If asked to overwrite existing files: **yes / overwrite**. (It cannot replace `config.php` or your
   data; they are not in the ZIP.)
4. **Close** the results window.

### C3. Quick look (1 min)
- `/home/warrkxwp` still shows `help.warriorwith.in`, `warrior-private` and `public_html`.
- In **`warrior-private`**, **`config.php` is still there**. Don't open or edit it.
- Optional: right-click **`VERSION`** → **View**: it says `1.2.0`.
- You can delete the uploaded ZIP and `START-HERE.txt` from the server. Keep your own copy.

---

## Part D: Confirm the update is live (3 min)
1. **Wait about 1 minute** (the server briefly keeps the old code in memory).
2. Open **`https://help.warriorwith.in/api/?r=session`**: you should see **`"version":"1.2.0"`**.
   - Still `1.1.0`? Wait another minute and reload. After 5 minutes, recheck Part C2's folder.
3. Open **`https://help.warriorwith.in`** and reload once (**Ctrl+Shift+R**, or **⌘ Cmd+Shift+R**
   on Mac). Sign in as administrator **with your usual password**.
4. You'll see the **High Spirits Clinic** pop-up. That's the new ad. Choose **Not Now** for now.

| If you see | It means / what to do |
|---|---|
| `"version":"1.1.0"` after 5 minutes | The ZIP was extracted in the wrong folder. Ask for help. |
| `not_configured` | `config.php` is missing. **Stop** and ask (it's in your files backup). |
| `server_error` | Wait 2 minutes and reload. If it continues, roll back (Part F1) and ask. |
| Your password is refused | Check Caps Lock. Passwords are not changed by the update. **Stop** and ask before resetting anything. |
| A blank white page | Reload with Ctrl+Shift+R / ⌘ Cmd+Shift+R, or try another browser. |

---

## Part E: Set up High Spirits Clinic, then test (15 min)

### E1. Choose who receives High Spirits Clinic requests
1. **Administrator Tools** → **Accounts** → find the **provider** account that should represent
   High Spirits Clinic (a fictional test provider is best).
2. In its **Admission routing** box, **Facility:** choose **High Spirits Clinic**. Its services
   (Outpatient Clinic / MAT, and Counseling) are ticked for you.
3. Click **Save Routing**.

Note: one provider account represents one facility. If that account was routed to another facility
before, it now receives High Spirits Clinic requests instead.

### E2. Test on your phone and your computer
Use **fictional** test accounts only.

**Existing features (must work exactly as before)**
- [ ] Administrator, member and provider each sign in with their **existing** passwords.
- [ ] Existing rides and admission requests are still listed.
- [ ] Ride request → provider accepts → member sees **Ride Confirmed** and a new message in Messages.
- [ ] **Profile → My Medical Information → Share My Info** still shows the demo confirmation (no email).

**Sober Activities and Free Legal Assistance**
- [ ] **Sober Activities**: each of the nine cards opens its own page with five listings; **Back**
      returns to Sober Activities.
- [ ] **Free Legal Assistance**: each of the six options opens its own page with five listings.

**High Spirits Clinic ad** (member account)
- [ ] After signing in, the pop-up appears once. **View Message** opens the ad.
- [ ] Messages shows **High Spirits Clinic** at the top with **Sponsored** and an unread dot.
- [ ] **Request More Information** opens the intake form with **Selected Provider: High Spirits
      Clinic**, name and date of birth filled in → **Submit Request**.
- [ ] The provider from E1: star → **Provider Console** → **Admission Requests** shows the request.
      A provider for a different facility does **not** see it.
- [ ] **Mark as Unread** → the dot comes back → **sign out and sign in again** → the pop-up shows
      again. (This is how you reset it before each demo.)

**Security checks**
- [ ] `https://help.warriorwith.in/.htaccess` and
      `https://help.warriorwith.in/warrior-private/config.php` do **not** show any file.
- [ ] The main site `https://warriorwith.in` still works.

When everything is ticked, the update is done. Keep your backups and both ZIPs.

---

## Part F: Rollback (only if something is wrong)

### F1. Put the 1.1.0 files back (5 min)
1. File Manager → `/home/warrkxwp` → **Upload** **`warrior-within-namecheap-1.1.0.zip`**.
2. Right-click → **Extract** → destination **`/home/warrkxwp`** → allow overwriting.
3. Wait 1 minute; `https://help.warriorwith.in/api/?r=session` shows `"version":"1.1.0"`.
4. Sign in and check. (Tested: everything works as before.)

Note: 1.1.0 doesn't know High Spirits Clinic. A request already sent to it stays safely in the
database and still works; it just shows without the clinic's name until you update to 1.2.0 again
(tested).

### F2. Restore the database backup (only if the data itself is damaged, 10 min)
Puts everything back exactly as in Part B1. **Anything created after the backup is lost.**
1. cPanel → **phpMyAdmin** → click `warrkxwp_warrior`.
2. **Structure** tab → **Check all** → **With selected:** → **Drop**.
3. On the confirmation screen, **untick "Enable foreign key checks"** → **Yes**.
4. **Import** tab → **Choose File** → **`warrior-db-before-1.2.0.sql`** → **Import** (or **Go**).
5. A green message confirms it. Sign in with your usual password.

### F3. Last resort: restore the files backup
If `config.php` was changed or deleted by mistake: File Manager → `/home/warrkxwp` → **Upload**
`warrior-files-before-1.2.0.zip` → **Extract** into `/home/warrkxwp` → allow overwriting. Then
delete that ZIP from the server.

---

## Never share
The database password, the setup code, or the contents of `config.php` and your backup files. Crop
or blur them out of any screenshot you share, including with AI assistants.
