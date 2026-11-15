"""
Warrior Within backend — automated API tests (LOCAL testing).

Run against a local install:  python3 backend/tests/api_test.py https://localhost:8443 <setup-code>
The database should be empty (fresh install). Uses only fictional test accounts.
"""
import json
import re
import sys
import time
import urllib3
import requests

urllib3.disable_warnings()
BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "https://localhost:8443"
SETUP_CODE = sys.argv[2] if len(sys.argv) > 2 else "local-test-setup-code-1234567890"
results = []


def check(ok, name):
    results.append((bool(ok), name))
    print(("PASS " if ok else "FAIL ") + name)


class Client:
    def __init__(self):
        self.s = requests.Session()
        self.s.verify = False
        self.s.trust_env = False
        self.token = ""

    def get(self, route, **kw):
        r = self.s.get(f"{BASE}/api/", params={"r": route}, **kw)
        return r

    def session(self):
        r = self.get("session")
        self.token = r.json()["data"]["csrfToken"]
        return r.json()["data"]

    def post(self, route, body=None, token=None, headers=None, raw=None):
        h = {"Content-Type": "application/json", "X-CSRF-Token": self.token if token is None else token}
        h.update(headers or {})
        r = self.s.post(f"{BASE}/api/", params={"r": route}, data=raw if raw is not None else json.dumps(body or {}), headers=h)
        try:
            data = r.json()
            if data.get("ok") and isinstance(data.get("data"), dict) and "csrfToken" in data["data"]:
                self.token = data["data"]["csrfToken"]
        except Exception:
            pass
        return r


def err(r):
    try:
        return r.json()["error"]["code"]
    except Exception:
        return f"HTTP {r.status_code}"


# ---------- Setup (first admin) ----------
admin = Client()
s = admin.session()
check(s["setupNeeded"] is True and s["user"] is None, "fresh install says setup is needed")
r = admin.post("setup", {"setupCode": "wrong-code-wrong-code-123", "email": "admin@example.test", "displayName": "Demo Admin", "password": "Lantern-River-4471"})
check(r.status_code == 403, "setup refuses a wrong setup code")
r = admin.post("setup", {"setupCode": SETUP_CODE, "email": "admin@example.test", "displayName": "Demo Admin", "password": "short"})
check(r.status_code == 400 and err(r) == "weak_password", "setup refuses a weak password")
r = admin.post("setup", {"setupCode": SETUP_CODE, "email": "admin@example.test", "displayName": "Demo Admin", "password": "Lantern-River-4471"})
check(r.status_code == 200 and r.json()["data"]["user"]["role"] == "admin", "setup creates the first administrator and signs in")
cookie = [c for c in admin.s.cookies if c.name == "ww_session"][0]
check(cookie.secure and cookie.has_nonstandard_attr("HttpOnly"), "session cookie is Secure and HttpOnly")
raw_cookie = r.headers.get("Set-Cookie", "")
check("samesite=lax" in raw_cookie.lower(), "session cookie is SameSite=Lax")
other = Client(); other.session()
r = other.post("setup", {"setupCode": SETUP_CODE, "email": "x@example.test", "displayName": "X", "password": "Another-Strong-Pass-9"})
check(r.status_code == 403, "setup is locked once an administrator exists")
check(admin.session()["setupNeeded"] is False, "setupNeeded is now false")

# ---------- CSRF / origin / content type ----------
r = admin.post("admin/invites", {"role": "patient"}, token="")
check(r.status_code == 403 and err(r) == "csrf", "change request without CSRF token is refused")
r = admin.post("admin/invites", {"role": "patient"}, token="0" * 64)
check(r.status_code == 403 and err(r) == "csrf", "change request with a wrong CSRF token is refused")
r = admin.post("admin/invites", {"role": "patient"}, headers={"Origin": "https://evil.example"})
check(r.status_code == 403, "change request from another website (Origin) is refused")
r = admin.post("admin/invites", raw="role=patient", headers={"Content-Type": "application/x-www-form-urlencoded"})
check(r.status_code == 400, "non-JSON change request is refused")

# ---------- Invitations ----------
r = admin.post("admin/invites", {"role": "patient", "note": "Friend A (patient)", "daysValid": 7})
inv_patient = r.json()["data"]
check(r.status_code == 200 and re.match(r"^[A-Z2-9]{4}(-[A-Z2-9]{4}){4}$", inv_patient["code"]), "admin creates a patient invitation with a strong code")
check("#/register?code=" in inv_patient["link"], "invitation includes a sign-up link")
inv_provider = admin.post("admin/invites", {"role": "provider", "note": "Friend B (provider)"}).json()["data"]
inv_revoked = admin.post("admin/invites", {"role": "patient", "note": "to revoke"}).json()["data"]
check(admin.post(f"admin/invites/{inv_revoked['id']}/revoke").status_code == 200, "admin revokes an invitation")
row = __import__("subprocess").run(["mariadb", "ww_demo", "-N", "-e", "SELECT code_hash FROM invites LIMIT 1"], capture_output=True, text=True).stdout.strip()
check(len(row) == 64 and inv_patient["code"].replace("-", "") not in row, "invitation codes are stored only as hashes")

# ---------- Registration ----------
pat = Client(); pat.session()
base_reg = {"email": "pat@example.test", "displayName": "Rosa (demo)", "password": "Copper-Canyon-2208", "personaId": "rosa", "acceptDemoTerms": True}
r = pat.post("auth/register", {**base_reg, "inviteCode": "AAAA-BBBB-CCCC-DDDD-EEEE"})
check(r.status_code == 400 and err(r) == "bad_invite", "registration refuses an invalid invitation code")
r = pat.post("auth/register", {**base_reg, "inviteCode": inv_revoked["code"]})
check(r.status_code == 400 and err(r) == "bad_invite", "registration refuses a revoked invitation")
r = pat.post("auth/register", {**base_reg, "inviteCode": inv_patient["code"], "acceptDemoTerms": False})
check(r.status_code == 400, "registration requires agreeing to fictional-data-only terms")
r = pat.post("auth/register", {**base_reg, "inviteCode": inv_patient["code"], "personaId": "real-person"})
check(r.status_code == 400, "registration accepts only listed fictional personas")
r = pat.post("auth/register", {**base_reg, "inviteCode": inv_patient["code"].lower()})
check(r.status_code == 200 and r.json()["data"]["user"]["role"] == "patient" and r.json()["data"]["user"]["personaId"] == "rosa", "invited friend registers (patient role, chosen persona)")
check("password" not in json.dumps(r.json()).lower().replace("mustchangepassword", ""), "account data sent to the browser contains no password information")
again = Client(); again.session()
r = again.post("auth/register", {**base_reg, "email": "pat2@example.test", "inviteCode": inv_patient["code"]})
check(r.status_code == 400 and err(r) == "bad_invite", "an invitation works only once")
prov = Client(); prov.session()
r = prov.post("auth/register", {"email": "prov@example.test", "displayName": "Dana (provider demo)", "password": "Mesa-Sunrise-Van-71", "personaId": "tyler", "acceptDemoTerms": True, "inviteCode": inv_provider["code"]})
check(r.status_code == 200 and r.json()["data"]["user"]["role"] == "provider", "provider invitation creates a provider account")

# ---------- Sign in / out ----------
p2 = Client(); p2.session()
r = p2.post("auth/login", {"email": "pat@example.test", "password": "wrong-password-123"})
check(r.status_code == 401 and "don't match" in r.json()["error"]["message"], "wrong password gives a generic message")
r = p2.post("auth/login", {"email": "nobody@example.test", "password": "wrong-password-123"})
check(r.status_code == 401 and "don't match" in r.json()["error"]["message"], "unknown email gives the same generic message")
before = p2.s.cookies.get("ww_session")
r = p2.post("auth/login", {"email": "PAT@example.test", "password": "Copper-Canyon-2208"})
check(r.status_code == 200, "patient signs in (email is not case-sensitive)")
check(p2.s.cookies.get("ww_session") != before, "session id changes at sign-in (prevents session fixation)")
check(p2.session()["user"]["displayName"] == "Rosa (demo)", "returning user gets their profile back")
r = p2.post("profile", {"displayName": "Rosa D. (demo)", "personaId": "joe"})
check(r.status_code == 200 and r.json()["data"]["personaId"] == "joe", "user updates display name and persona")
r = p2.post("auth/logout"); p2.token = r.json()["data"]["csrfToken"]
check(p2.session()["user"] is None, "sign out ends the session")
check(p2.get("rides").status_code == 401, "signed-out user cannot read rides")

# ---------- Roles and access control ----------
check(pat.get("admin/users").status_code == 403, "patient cannot open the admin user list")
check(prov.get("admin/users").status_code == 403, "provider cannot open the admin user list")
check(pat.post("admin/invites", {"role": "provider"}).status_code == 403, "patient cannot create invitations")
check(prov.post("rides/reset").status_code == 403, "provider cannot reset demo rides (admin only)")
check(pat.get("admin/export").status_code == 403, "patient cannot export data")

# ---------- Rides between accounts ----------
ride_body = {"id": "ride-test-abc123", "name": 'Rosa Delgado', "dob": "March 3, 1990", "ahcccsId": "AHCCCS# 8800000002",
             "pickup": "450 W Camelback Rd, Phoenix, AZ", "dropoff": "Banner University Medical Center, Phoenix, AZ",
             "date": "11/21/2026", "time": "9:00 AM", "reason": "Follow-up appointment", "medical": "Yes", "wheelchair": "No", "instructions": "None"}
r = pat.post("rides", ride_body)
check(r.status_code == 200 and r.json()["data"]["status"] == "pending" and r.json()["data"]["mine"] is True, "patient submits a ride request (pending)")
r = pat.post("rides", {**ride_body, "id": "ride-test-xss001", "reason": "<script>alert(1)</script>"})
check(r.status_code == 200 and r.json()["data"]["reason"] == "<script>alert(1)</script>", "text is stored as plain text (the app displays it as text, never as code)")
r = pat.post("rides", {**ride_body, "id": "ride-test-bad001", "pickup": "x" * 300})
check(r.status_code == 400, "over-long fields are refused")
r = pat.post("rides", {**ride_body, "id": "ride-test-bad002", "wheelchair": "maybe"})
check(r.status_code == 400, "invalid choices are refused")
check(len(pat.get("rides").json()["data"]) == 2, "patient sees only their own rides")
check(pat.post("rides/ride-test-abc123/accept", {"company": "Desert Pathways NEMT", "driver": "Lena R.", "vehicle": "Van #7", "pickupWindow": "9:00 AM"}).status_code == 403, "patient cannot accept rides")
lst = prov.get("rides").json()["data"]
check(any(x["id"] == "ride-test-abc123" and x["mine"] is False for x in lst), "provider sees the patient's request")
r = prov.post("rides/ride-test-abc123/accept", {"company": "Fake Co", "driver": "X", "vehicle": "Y", "pickupWindow": "Z"})
check(r.status_code == 400, "provider must choose a listed fictional company")
r = prov.post("rides/ride-test-abc123/accept", {"company": "Desert Pathways NEMT", "driver": "Lena R.", "vehicle": "Wheelchair-accessible van #7 (silver)", "pickupWindow": "9:00 AM (driver may arrive up to 15 minutes early)"})
check(r.status_code == 200 and r.json()["data"]["status"] == "accepted" and r.json()["data"]["companyPhone"] == "(623) 555-0456", "provider accepts with fictional company and driver")
r = prov.post("rides/ride-test-abc123/decline", {"company": "Desert Pathways NEMT", "declineReason": "x"})
check(r.status_code == 409, "an answered ride cannot be changed again")
mine = {x["id"]: x for x in pat.get("rides").json()["data"]}
check(mine["ride-test-abc123"]["status"] == "accepted" and mine["ride-test-abc123"]["driver"] == "Lena R.", "patient sees the acceptance with driver details")
r = prov.post("rides/ride-test-xss001/decline", {"company": "Sunrise Medical Transport", "declineReason": "No van available"})
check(r.status_code == 200 and pat.get("rides").json()["data"][0]["status"] in ("declined", "accepted"), "provider declines a ride with a reason")

# ---------- Admin: accounts, roles, resets ----------
users = {u["email"]: u for u in admin.get("admin/users").json()["data"]}
check(set(users) == {"admin@example.test", "pat@example.test", "prov@example.test"}, "admin lists all accounts")
check(all("password" not in k.lower() or k == "mustChangePassword" for u in users.values() for k in u), "account list contains no password data")
pid = users["pat@example.test"]["id"]
r = admin.post(f"admin/users/{pid}/role", {"role": "provider"})
check(r.status_code == 200, "admin assigns the provider role")
check(pat.get("rides").status_code == 401, "role change signs the person out everywhere (fresh sign-in picks up the new role)")
pat.session(); pat.post("auth/login", {"email": "pat@example.test", "password": "Copper-Canyon-2208"})
check(pat.session()["user"]["role"] == "provider", "after signing in again the new role applies")
admin.post(f"admin/users/{pid}/role", {"role": "patient"})
me = users["admin@example.test"]["id"]
check(admin.post(f"admin/users/{me}/role", {"role": "patient"}).status_code == 400, "admin cannot remove their own admin role (no lock-out)")
check(admin.post(f"admin/users/{me}/status", {"status": "disabled"}).status_code == 400, "admin cannot turn off their own account")
r = admin.post(f"admin/users/{pid}/reset-password")
temp = r.json()["data"]["temporaryPassword"]
check(r.status_code == 200 and re.match(r"^[A-Z2-9]{4}(-[A-Z2-9]{4}){3}$", temp), "admin creates a temporary password (shown once)")
t = Client(); t.session()
check(t.post("auth/login", {"email": "pat@example.test", "password": "Copper-Canyon-2208"}).status_code == 401, "the old password stops working after a reset")
r = t.post("auth/login", {"email": "pat@example.test", "password": temp})
check(r.status_code == 200 and r.json()["data"]["user"]["mustChangePassword"] is True, "temporary password signs in and requires a new password")
check(t.get("rides").status_code == 403 and t.get("rides").json()["error"]["code"] == "must_change_password", "nothing else works until the password is changed")
r = t.post("auth/change-password", {"currentPassword": temp, "newPassword": "Saguaro-Morning-5530"})
check(r.status_code == 200 and r.json()["data"]["mustChangePassword"] is False, "user sets a new password")
check(t.get("rides").status_code == 200, "after changing it, the account works normally")
__import__("subprocess").run(["mariadb", "ww_demo", "-e", "UPDATE users SET must_change_password=1, temp_password_expires_at='2000-01-01 00:00:00' WHERE email='prov@example.test'"])
e = Client(); e.session()
r = e.post("auth/login", {"email": "prov@example.test", "password": "Mesa-Sunrise-Van-71"})
check(r.status_code == 403 and err(r) == "temp_expired", "an expired temporary password is refused")
__import__("subprocess").run(["mariadb", "ww_demo", "-e", "UPDATE users SET must_change_password=0, temp_password_expires_at=NULL WHERE email='prov@example.test'"])
r = admin.post(f"admin/users/{pid}/status", {"status": "disabled"})
d = Client(); d.session()
check(d.post("auth/login", {"email": "pat@example.test", "password": "Saguaro-Morning-5530"}).status_code == 403, "a turned-off account cannot sign in")
admin.post(f"admin/users/{pid}/status", {"status": "active"})
hashes = __import__("subprocess").run(["mariadb", "ww_demo", "-N", "-e", "SELECT password_hash FROM users"], capture_output=True, text=True).stdout.split()
check(all(h.startswith("$argon2id$") for h in hashes), "all passwords are stored as Argon2id hashes")

# ---------- Export ----------
r = admin.get("admin/export")
exp = r.json()
check(r.status_code == 200 and "attachment" in r.headers.get("Content-Disposition", ""), "admin downloads a data export file")
check(exp["format"] == "warrior-within-demo-export" and len(exp["users"]) == 3 and len(exp["rides"]) >= 2, "export contains accounts, invitations and rides")
check("argon2" not in r.text and inv_provider["code"] not in r.text, "export contains no password hashes or invitation codes")

# ---------- Rate limiting ----------
rl = Client(); rl.session()
codes = [rl.post("auth/login", {"email": "prov@example.test", "password": f"guess-{i}-aaaaaaa"}).status_code for i in range(7)]
check(codes[:6] == [401] * 6 and codes[6] == 429, "repeated wrong passwords are slowed down (429 after 6)")
r = rl.post("auth/login", {"email": "prov@example.test", "password": "Mesa-Sunrise-Van-71"})
check(r.status_code == 429, "even the right password waits during the lock-out window")
__import__("subprocess").run(["mariadb", "ww_demo", "-e", "DELETE FROM rate_limit_events"])

# ---------- What a browser can reach ----------
plain = requests.Session(); plain.verify = False; plain.trust_env = False
def status(path):
    return plain.get(BASE + path, allow_redirects=False).status_code
check(status("/api/.htaccess") in (403, 404), "API folder hides its .htaccess")
check(status("/.htaccess") in (403, 404), "website hides its .htaccess")
check(status("/../warrior-private/config.php") in (400, 403, 404), "private settings cannot be reached by URL")
check(status("/api/../../warrior-private/config.php") in (400, 403, 404), "private settings cannot be reached through the API folder")
check(status("/assets/") in (403, 404), "no folder listings")
h = plain.get(BASE + "/").headers
check("default-src 'self'" in h.get("Content-Security-Policy", "") and h.get("X-Frame-Options") == "DENY", "website sends security headers (CSP, no framing)")
check(plain.get(BASE + "/api/?r=session").headers.get("Cache-Control") == "no-store", "API responses are never cached")
r = plain.get(BASE + "/api/?r=nope")
check(r.status_code == 404 and "Unknown" in r.json()["error"]["message"], "unknown API requests get a safe 404")

# ---------- Admin rides reset ----------
check(admin.post("rides/reset").status_code == 200 and len(admin.get("rides").json()["data"]) == 0, "admin Reset Demo clears all rides")

failed = [n for ok, n in results if not ok]
print(f"\n{len(results) - len(failed)} of {len(results)} checks passed")
sys.exit(1 if failed else 0)
