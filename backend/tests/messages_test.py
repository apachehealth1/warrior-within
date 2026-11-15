"""
Warrior Within 1.1.0 — automatic member message tests (LOCAL, fictional accounts only).
Run against a FRESH install:  python3 backend/tests/messages_test.py https://localhost:8443 <setup-code>
"""
import json, subprocess, sys, urllib3, requests

urllib3.disable_warnings()
BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "https://localhost:8443"
SETUP = sys.argv[2] if len(sys.argv) > 2 else "local-test-setup-code-1234567890"
results = []
def check(ok, name):
    results.append((bool(ok), name)); print(("PASS " if ok else "FAIL ") + name)
def sql(q):
    return subprocess.run(["mariadb", "ww_demo", "-N", "-e", q], capture_output=True, text=True).stdout.strip()

class C:
    def __init__(s):
        s.s = requests.Session(); s.s.verify = False; s.s.trust_env = False
        s.t = s.s.get(f"{BASE}/api/", params={"r": "session"}).json()["data"]["csrfToken"]
    def get(s, r): return s.s.get(f"{BASE}/api/", params={"r": r})
    def post(s, r, body=None):
        res = s.s.post(f"{BASE}/api/", params={"r": r}, data=json.dumps(body or {}), headers={"Content-Type": "application/json", "X-CSRF-Token": s.t})
        try:
            d = res.json().get("data")
            if isinstance(d, dict) and "csrfToken" in d: s.t = d["csrfToken"]
        except Exception: pass
        return res
    def msgs(s): return s.get("messages").json()["data"]

admin = C(); admin.post("setup", {"setupCode": SETUP, "email": "admin@example.test", "displayName": "Admin", "password": "Lantern-River-4471"})
def account(email, name, role, persona="joe"):
    code = admin.post("admin/invites", {"role": role, "note": name}).json()["data"]["code"]
    c = C(); r = c.post("auth/register", {"inviteCode": code, "email": email, "displayName": name, "password": "Copper-Canyon-2208", "personaId": persona, "acceptDemoTerms": True})
    c.id = r.json()["data"]["user"]["id"]; c.email = email; return c
A = account("a@example.test", "Rosa", "patient", "rosa")
B = account("b@example.test", "Tyler", "patient", "tyler")
P = account("p@example.test", "Pat", "provider")
D = account("d@example.test", "Lee", "provider")
admin.post(f"admin/users/{P.id}/provider-profile", {"facilityId": "sunrise-haven", "categories": ["bhrf", "residential"]})
admin.post(f"admin/users/{D.id}/provider-profile", {"facilityId": "desert-bloom", "categories": ["bhrf", "residential"]})
form = {"name": "Rosa Delgado", "dob": "March 3, 1990", "preferredStart": "Soon", "reason": "Looking for a structured program."}

check(A.msgs() == [] and B.msgs() == [], "new members start with no automatic messages")
a1 = A.post("admissions", {**form, "clientKey": "msg-key-0001", "serviceType": "iop", "facilityId": None}).json()
a1 = A.post("admissions", {**form, "clientKey": "msg-key-0002", "serviceType": "bhrf", "facilityId": "sunrise-haven"}).json()["data"]["id"]
check(A.msgs() == [], "submitting a request doesn't create a message (only provider responses do)")

# viewing is not a status change
for _ in range(3): P.get("admissions")
check(A.msgs() == [], "a provider viewing requests does not send a message")
r = P.post(f"admissions/{a1}/review")
m = A.msgs()
check(r.status_code == 200 and len(m) == 1 and m[0]["statusLabel"] == "Under Review" and "Sunrise Haven BHRF" in m[0]["body"], "Mark Under Review (an explicit status change) sends one 'Under Review' message")
P.post(f"admissions/{a1}/review")
check(len(A.msgs()) == 1, "repeating Mark Under Review doesn't send another message")

P.post(f"admissions/{a1}/more-info", {"message": "Which weekday works for a phone screening?"})
m = A.msgs()[0]
check(m["title"] == "Warrior Within — Admission Update" and m["statusLabel"] == "More Information Requested" and "Which weekday" in m["body"] and m["linkType"] == "admission" and m["linkId"] == a1, "More Information Requested message quotes the question and links to the request")
A.post(f"admissions/{a1}/reply", {"message": "Tuesdays."})
r = P.post(f"admissions/{a1}/accept", {"message": "Please expect a call this week."})
m = A.msgs()[0]
check(r.status_code == 200 and m["statusLabel"] == "Referral Accepted", "acceptance sends a 'Referral Accepted' message")
check("accepted for review and follow-up by Sunrise Haven BHRF" in m["body"] and "not an admission or a guaranteed place" in m["body"] and "intake appointment" in m["body"], "accepted message names the facility and says it is not a guaranteed admission, with the intake next step")
check("Please expect a call this week." in m["body"] and "BHRF" in m["body"], "accepted message includes the provider's response and the service")
before = len(A.msgs())
r2 = P.post(f"admissions/{a1}/accept", {"message": "again"})
check(r2.status_code == 409 and len(A.msgs()) == before, "pressing Accept again is refused and creates no duplicate message")
check(sql("SELECT COUNT(*) FROM member_messages GROUP BY user_id, dedupe_key HAVING COUNT(*) > 1") == "", "no duplicate messages exist in the database")

# decline (chosen facility) vs network pass
a2 = A.post("admissions", {**form, "clientKey": "msg-key-0003", "serviceType": "residential", "facilityId": "desert-bloom"}).json()["data"]["id"]
D.post(f"admissions/{a2}/decline", {"message": "No openings this month."})
m = A.msgs()[0]
check(m["statusLabel"] == "Declined" and "Desert Bloom Recovery Home" in m["body"] and "No openings this month." in m["body"] and "request another provider" in m["body"], "a decline sends a 'Declined' message with the explanation and next steps")
n_before = len(B.msgs())
b1 = B.post("admissions", {**form, "name": "Tyler Brooks", "clientKey": "msg-key-0004", "serviceType": "bhrf", "facilityId": None}).json()["data"]["id"]
D.post(f"admissions/{b1}/decline", {"message": "No beds."})
check(len(B.msgs()) == n_before, "a network 'pass' sends no message (the request stays open)")

# a failed action creates no message
cnt = sql("SELECT COUNT(*) FROM member_messages")
bad = P.post(f"admissions/{a2}/accept", {})
check(bad.status_code in (404, 409) and sql("SELECT COUNT(*) FROM member_messages") == cnt, "an action that fails creates no message")

# ---------- rides ----------
ride = {"id": "ride-msgtest-001", "name": "Rosa Delgado", "dob": "March 3, 1990", "ahcccsId": "AZ00000002", "pickup": "450 W Camelback Rd, Phoenix, AZ",
        "dropoff": "Valley Vista Recovery Center, Phoenix, AZ", "date": "11/24/2026", "time": "9:30 AM", "reason": "Appointment", "medical": "Yes", "wheelchair": "No", "instructions": "None"}
A.post("rides", ride)
check(A.msgs()[0]["category"] == "admission", "submitting a ride creates no message by itself")
r = P.post("rides/ride-msgtest-001/accept", {"company": "Desert Pathways NEMT", "driver": "Lena R.", "vehicle": "Wheelchair-accessible van #7 (silver)", "pickupWindow": "9:30 AM (driver may arrive up to 15 minutes early)"})
m = A.msgs()[0]
check(r.status_code == 200 and m["title"] == "Warrior Within — Transportation Update" and m["statusLabel"] == "Confirmed", "ride acceptance sends a 'Transportation Update' message")
check(all(x in m["body"] for x in ["accepted by Desert Pathways NEMT", "confirmed for 11/24/2026 at 9:30 AM", "Driver: Lena R.", "Status: Confirmed", "Open My Ride Status"]) and m["linkType"] == "ride" and m["linkId"] == "ride-msgtest-001", "ride message has company, driver, pickup date and time, status, and links to My Ride Status")
c = len(A.msgs())
check(P.post("rides/ride-msgtest-001/accept", {"company": "Desert Pathways NEMT", "driver": "x", "vehicle": "y", "pickupWindow": "z"}).status_code == 409 and len(A.msgs()) == c, "accepting the ride again creates no duplicate message")
A.post("rides", {**ride, "id": "ride-msgtest-002"})
P.post("rides/ride-msgtest-002/decline", {"company": "Sunrise Medical Transport", "declineReason": "No van available at that time."})
m = A.msgs()[0]
check(m["statusLabel"] == "Declined" and "Sunrise Medical Transport could not take your ride" in m["body"] and "No van available" in m["body"], "a declined ride sends a message with the reason")

# ---------- privacy, read state, persistence ----------
mine_ids = {x["id"] for x in A.msgs()}
check(all(x["id"] not in mine_ids for x in B.msgs()), "another member never sees this member's messages")
check(B.post(f"messages/{next(iter(mine_ids))}/read").status_code == 404, "another member can't mark this member's message read")
check(P.msgs() == [] and admin.msgs() == [], "providers and admins don't receive members' messages")
anon = C(); check(anon.get("messages").status_code == 401, "signed out: no access to messages")
first = A.msgs()[0]["id"]
check(A.post(f"messages/{first}/read").status_code == 200 and A.msgs()[0]["read"] is True, "member marks a message read")
unread_before = sum(not x["read"] for x in A.msgs())
A.post("auth/logout"); A.t = A.get("session").json()["data"]["csrfToken"]
A.post("auth/login", {"email": "a@example.test", "password": "Copper-Canyon-2208"})
after = A.msgs()
check(len(after) == len(mine_ids) and sum(not x["read"] for x in after) == unread_before, "after signing out and back in, all messages and read states remain")
check(all(isinstance(x["createdAt"], int) and x["createdAt"] > 0 for x in after), "every message has a date and time")

failed = [n for ok, n in results if not ok]
print(f"\n{len(results) - len(failed)} of {len(results)} message checks passed")
sys.exit(1 if failed else 0)
