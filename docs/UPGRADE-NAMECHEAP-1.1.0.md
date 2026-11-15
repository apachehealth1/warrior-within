# Upgrading Warrior Within from 1.0.1 to 1.1.0 on Namecheap (help.warriorwith.in)

_Release 1.1.0 · Written November 15, 2026._

This guide **updates your existing, working 1.0.1 site**. It is **not** a new installation:
you will **not** create a database, edit `config.php`, or run First-Time Setup again.

You only use cPanel screens in your web browser. No commands. Plan for **about 40 minutes**
(15 for backups, 5 to install, 20 to test). Do the parts in order. If anything doesn't match what's
described, **stop** and ask before continuing. Your backups mean nothing is lost by stopping.

> **Demonstration only.** Fictional information only. No real patient information, diagnoses or
> insurance details.

---

## What's new in 1.1.0
1. **Admission requests.** Members can request admission or a referral from BHRF, residential,
   IOP, outpatient/MAT and counseling providers from one form. Each request goes only to the right
   provider. Providers can mark it Under Review, ask for more information, accept or decline.
2. **Messages inbox notifications.** When a provider responds to an admission request or a ride
   request, the member gets a permanent message in **Messages**, and the Messages tab shows an
   unread count.
3. **Share My Info.** On **Profile → My Medical Information**, the button is now **Share My Info**.
   It opens an email-style screen. Sending is **simulated only**: no email is sent and no medical
   information leaves the phone or computer.

## What stays exactly the same
| Kept as is | Why it's safe |
|---|---|
| Your administrator account, members, providers and **passwords** | They live in the database. The ZIP contains no database. |
| Invitations, ride requests and the activity log | Same, in the database. |
| `warrior-private/config.php` (database password, setup code) | The ZIP **never** contains `config.php`. |
| People who are signed in | Sign-ins are stored in `warrior-private/sessions`, which the ZIP doesn't contain. |
| Your main site `warriorwith.in` (`public_html`) | The ZIP doesn't touch it. |

**The database upgrade is automatic and only adds.** The first time the updated site runs, it adds
four new tables (`provider_profiles`, `admission_requests`, `admission_events`,
`member_messages`). It does not change or delete any existing table or row.

### How this was tested (on a copy, not on your site)
- A copy of your 1.0.1 setup with saved 1.0.1 data (3 accounts, 2 invitations, 2 rides) was
  upgraded with this exact ZIP. Accounts, password hashes, invitations, rides, the activity log
  and the existing table layouts were **identical** afterwards. `config.php` was
  **byte-for-byte unchanged**. All three accounts signed in with their **original passwords**.
- Extracting the same ZIP twice changed nothing.
- **Rollback** (Part F) was tested both ways: putting the 1.0.1 files back, and restoring the
  database backup. After a full rollback the site upgraded again normally.
- Server tests: 79 + 58 + 26 checks passed. Browser tests: 41 (existing features) + 41
  (admissions) + 25 (Messages) + 22 (Share My Info) checks passed.
- Share My Info: while sending, the browser made no uploads, and nothing went to an email
  service or any other site. Afterwards the database, server logs and sign-in files contained no
  medical details and no recipient address.

Like 1.0.1, this was tested on a copy of your hosting layout (Apache with `.htaccess`, PHP 8.3,
MariaDB, HTTPS). It has **not** run on Namecheap itself yet. Part D is the live check.

---

## Before you start: have these ready
- [ ] `warrior-within-namecheap-1.1.0.zip` (the update) saved on your computer.
- [ ] `warrior-within-namecheap-1.0.1.zip` (the version you installed before) saved on your
      computer. **You need it to roll back.** If you can't find it, ask for it again before
      continuing.
- [ ] Your administrator email and password for `help.warriorwith.in`.
- [ ] Optional: a test member account and a test provider account (fictional people) for Part E.
- [ ] A quiet time when nobody is demonstrating the app.

## Your hosting layout (unchanged from 1.0.1)
| What | Where |
|---|---|
| cPanel home folder | `/home/warrkxwp` |
| Main website (not touched) | `/home/warrkxwp/public_html` |
| Warrior Within website folder | `/home/warrkxwp/help.warriorwith.in` |
| Private folder (code + your `config.php`) | `/home/warrkxwp/warrior-private` |

---

## Part A: Check what's running now (2 min)
1. Open **`https://help.warriorwith.in/api/?r=session`** in your browser.
2. You should see a short line of text that includes **`"ok":true`** and **`"version":"1.0.1"`**.
   - If the version is not `1.0.1`, **stop** and ask before continuing.
3. Open **`https://help.warriorwith.in`**, sign in as administrator, and confirm the site works
   as usual. Sign out again.

## Part B: Make three backups (15 min)

### B1. Database backup (phpMyAdmin)
1. Log in to Namecheap → **Hosting List** → **Go to cPanel**.
2. Find **phpMyAdmin** (in the **Databases** section) and click it. It opens in a new tab.
3. In the left column, click your Warrior Within database (`warrkxwp_warrior`).
   Don't click `information_schema`.
4. Click the **Export** tab at the top.
5. Export method: **Quick**. Format: **SQL**. Click **Export** (or **Go**).
6. A file downloads. Rename it so you can find it, e.g. **`warrior-db-before-1.1.0.sql`**.
7. Check it: the file should be **more than a few KB**. You can open it in Notepad/TextEdit and
   see lines like `CREATE TABLE \`users\``. Close it **without saving changes**.

### B2. Files backup (File Manager)
1. Back in cPanel, open **File Manager**.
2. Click **Settings** (top right) → make sure **Show Hidden Files (dotfiles)** is ticked → **Save**.
3. Go to your home folder **`/home/warrkxwp`** (click the house icon or the top of the folder
   tree).
4. Click **`help.warriorwith.in`** once, then hold **Ctrl** (Windows) or **⌘ Cmd** (Mac) and click
   **`warrior-private`**, so **both** are selected.
5. Click **Compress** in the top toolbar → choose **Zip Archive** → name it
   **`warrior-files-before-1.1.0.zip`** → **Compress File(s)** → **Close**.
6. Right-click the new `warrior-files-before-1.1.0.zip` → **Download**. Save it on your computer.
7. Back in File Manager, you can delete that ZIP from the server afterwards (right-click →
   **Delete**). It holds your private settings, so it shouldn't sit on the server longer than
   needed. Keep the downloaded copy **private**.

### B3. Readable data copy (optional, 1 min)
Sign in to `https://help.warriorwith.in` as administrator → **Administrator Tools** →
**Download Data Export**. Keep the file with your other backups. Sign out.

**Do not continue until you have `warrior-db-before-1.1.0.sql` and
`warrior-files-before-1.1.0.zip` saved on your computer.**

---

## Part C: Install the update (5 min)

### C1. Upload
1. cPanel → **File Manager** → go to the home folder **`/home/warrkxwp`**.
   - Check the path bar says `/home/warrkxwp`, **not** `.../help.warriorwith.in` and
     **not** `.../public_html`. Extracting in the wrong folder is the most common mistake.
2. Click **Upload** in the toolbar → **Select File** → choose
   **`warrior-within-namecheap-1.1.0.zip`**.
3. If it asks about overwriting an existing file with the same name, allow it.
4. Wait until the bar shows **100%** and turns green. Then click **Go Back to "/home/warrkxwp"**.

### C2. Extract
1. In `/home/warrkxwp`, right-click **`warrior-within-namecheap-1.1.0.zip`** → **Extract**.
2. The box asks where to extract. It must say **`/home/warrkxwp`** (fix it if it says anything
   else) → **Extract File(s)**.
3. If cPanel asks whether to overwrite existing files, choose **yes / overwrite**. This replaces
   the old app files with new ones. It cannot replace `config.php` or your data, because they
   are not in the ZIP.
4. A results window lists the extracted files → **Close**.

### C3. Quick look (1 min)
In `/home/warrkxwp` you should still see `help.warriorwith.in`, `warrior-private`, and
`public_html`, plus `START-HERE.txt` and the ZIP.
- Open **`warrior-private`**: **`config.php` must still be there**, next to `config.example.php`,
  `VERSION`, `app`, `database`, `logs` and `sessions`. Do **not** open or edit `config.php`;
  1.1.0 needs no setting changes.
- Optional: right-click `VERSION` → **View**. It should say `1.1.0`.
- You can delete the uploaded ZIP and `START-HERE.txt` from the server. Keep your own copy of
  the ZIP.

> The `help.warriorwith.in/assets` folder now holds files from both versions. That's normal and
> harmless: the site only uses the newest ones.

---

## Part D: Confirm the update is live (3 min)
1. **Wait about 1 minute.** The hosting server briefly keeps the old program code in memory.
2. Open **`https://help.warriorwith.in/api/?r=session`**. You should see **`"ok":true`** and
   **`"version":"1.1.0"`**. The new database tables are created at this moment, automatically.
   - Still `1.0.1`? Wait another minute and reload. If it's still `1.0.1` after 5 minutes, recheck
     that you extracted into `/home/warrkxwp` (Part C2).
3. Open **`https://help.warriorwith.in`** and reload the page once (on a computer:
   **Ctrl+Shift+R**, or **⌘ Cmd+Shift+R** on Mac). Sign in as administrator **with your usual
   password**.
4. In **Administrator Tools** you should see your existing accounts as before, plus a new
   **Admission Requests** section.

| If you see | It means / what to do |
|---|---|
| `"version":"1.0.1"` after 5 minutes | The ZIP was extracted in the wrong folder. Look for a stray `help.warriorwith.in` folder inside another folder; ask for help. |
| `not_configured` | `config.php` is missing. Your settings are in `warrior-files-before-1.1.0.zip`. **Stop** and ask for help. |
| `server_error` | Wait 2 minutes and reload. If it continues, roll back (Part F, step F1) and ask for help. |
| `not_installed` | `warrior-private` isn't next to `help.warriorwith.in`. Recheck Part C. |
| Your password is refused | Make sure Caps Lock is off. Passwords are not changed by the update. If it still fails, **stop** and ask before resetting anything. |
| A blank white page | Reload with Ctrl+Shift+R / ⌘ Cmd+Shift+R. If still blank, try another browser. |

---

## Part E: Set up admission routing, then test (20 min)

### E1. Tell the app which provider accounts receive admission requests
New in 1.1.0: each provider account can be linked to one facility and to the kinds of requests
it should receive. **Until you do this, admission requests have no provider to go to.** Members
can still send them, and you can see them under **Administrator Tools → Admission Requests**.

For each provider account:
1. **Administrator Tools** → **Accounts** → find the provider.
2. In its **Admission routing** box:
   - **Facility:** pick the fictional facility this account represents (for example
     **Sunrise Haven BHRF**). Its services are ticked for you.
   - **Receives "help me find a provider" requests for:** adjust the ticks if needed.
3. Click **Save Routing**. You'll see "Routing saved for …".

Choose **No facility** and untick everything to stop an account receiving admission requests.
Ride requests are not affected by these settings.

### E2. Test on your phone and your computer
Use **fictional** test accounts only. Tick each item as you go.

**Existing features (must work exactly as before)**
- [ ] `http://help.warriorwith.in` switches to `https://` with a padlock.
- [ ] Your administrator, a member and a provider can each sign in with their **existing**
      passwords.
- [ ] Rides that existed before the update are still listed.
- [ ] A member requests a ride → the provider sees it within a few seconds → accepts it → the member
      gets **Ride Confirmed**.
- [ ] **Messages** still shows the six sample conversations.
- [ ] **Administrator Tools → Invite Someone** still creates an invitation link starting with
      `https://help.warriorwith.in/#/register?code=`.
- [ ] A member does **not** see the provider console (the star).

**Admission requests**
- [ ] Member: **Treatment Options** (or Recovery Housing / IOP / Counseling) → pick a facility you
      routed in E1 → **Apply Now** / **Select** → fill the form with fictional details →
      **Submit Request** → **Admission Request Submitted**.
- [ ] Provider routed to that facility: star → **Provider Console** → **Admission Requests** shows
      the request. A provider routed to a **different** facility does **not** see it.
- [ ] Provider: **Mark Under Review** → the member sees **Admission Request Under Review**.
- [ ] Provider: **Accept Referral** → the member sees **Provider Accepted Your Referral**.
- [ ] **Administrator Tools → Admission Requests** lists the request.

**Messages notifications**
- [ ] Before any provider responds, the Messages tab may already show **3**. That's the three
      unread sample conversations, and it's expected.
- [ ] After the provider responds (to an admission request or a ride), the member's **Messages**
      tab shows a number, and a new message from the provider explains what happens next.
- [ ] Opening the message makes the number go down / disappear.
- [ ] Another member does **not** see that message.

**Share My Info**
- [ ] Member: **Profile → My Medical Information** shows the button **Share My Info**.
- [ ] It opens **Share Medical Information**. The Subject is filled in, and the message is read-only and
      scrolls.
- [ ] **Send Medical Information** stays greyed out until a valid email address is typed.
- [ ] Use a made-up address such as `care.team@example.com` → **Demo: Medical Information Sent**
      → **OK** goes to Home. **No email arrives anywhere.** That's correct.

**Security checks**
- [ ] `https://help.warriorwith.in/.htaccess` and
      `https://help.warriorwith.in/warrior-private/config.php` do **not** show any file.
- [ ] The main site `https://warriorwith.in` still works as before.

When everything is ticked, the update is done. Keep your backups and both ZIPs.

---

## Part F: Rollback (only if something is wrong)
Your data is never deleted by the update, so most problems only need **F1**.

### F1. Put the 1.0.1 files back (5 min)
1. cPanel → **File Manager** → `/home/warrkxwp` → **Upload**
   **`warrior-within-namecheap-1.0.1.zip`**.
2. Right-click it → **Extract** → destination **`/home/warrkxwp`** → allow overwriting.
3. Wait 1 minute, then open `https://help.warriorwith.in/api/?r=session`. It should say
   `"version":"1.0.1"`.
4. Sign in and check. Accounts, passwords and rides work as before.
   (Tested: 1.0.1 runs normally with the four new tables present. It simply ignores them.)

You can install 1.1.0 again later with Part C. Anything created while on 1.1.0 is still there.

### F2. Restore the database backup (only if the data itself is damaged, 10 min)
This puts every account, invitation and ride back exactly as it was in Part B1. **Anything
created after the backup is lost.**
1. Do **F1** first if you are also going back to 1.0.1.
2. cPanel → **phpMyAdmin** → click your database (`warrkxwp_warrior`) in the left column.
3. **Empty it first.** On the **Structure** tab, tick **Check all** (below the table list) →
   in the **With selected:** menu choose **Drop**.
4. On the confirmation screen, **untick "Enable foreign key checks"** (otherwise the tables refuse
   to be removed, because they're linked to each other) → click **Yes**.
   The database now has no tables.
5. Click the **Import** tab → **Choose File** → select **`warrior-db-before-1.1.0.sql`** →
   leave the other options as they are → **Import** (or **Go**).
6. You should see a green message that the import finished successfully. The left column lists
   the tables again (`audit_log`, `invites`, `rate_limit_events`, `rides`, `schema_migrations`,
   `users`).
7. Open `https://help.warriorwith.in` and sign in with your usual password.

If you restore the database but keep the 1.1.0 files, that's fine too. The new tables are
created again automatically on the next visit (tested).

### F3. Last resort: restore the files backup
If `config.php` was changed or deleted by mistake: File Manager → `/home/warrkxwp` → **Upload**
`warrior-files-before-1.1.0.zip` → **Extract** into `/home/warrkxwp` → allow overwriting. This
restores both folders exactly as they were in Part B2, including `config.php`. Then delete that
ZIP from the server.

---

## Never share
The database password, the setup code, or the contents of `config.php` and your backup files.
Crop or blur them out of any screenshot you send to anyone, including AI assistants.
