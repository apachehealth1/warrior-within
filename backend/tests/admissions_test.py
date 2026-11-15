"""
Warrior Within 1.1.0 — admission request API tests (LOCAL testing, fictional accounts only).
Run against a FRESH install:  python3 backend/tests/admissions_test.py https://localhost:8443 <setup-code>
"""
import json
import sys
import threading
import urllib3
import requests

urllib3.disable_warnings()
BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else "https://localhost:8443"
SETUP = sys.argv[2] if len(sys.argv) > 2 else "local-test-setup-code-1234567890"
results = []


def check(ok, name):
    results.append((bool(ok), name))
    print(("PASS " if ok else "FAIL ") + name)


class C:
    def __init__(self):
        self.s = requests.Session(); self.s.verify = False; self.s.trust_env = False
        self.token = self.s.get(f"{BASE}/api/", params={"r": "session"}).json()["data"]["csrfToken"]

    def get(self, r):
        return self.s.get(f"{BASE}/api/", params={"r": r})

    def post(self, r, body=None):
        res = self.s.post(f"{BASE}/api/", params={"r": r}, data=json.dumps(body or {}),
                          headers={"Content-Type": "application/json", "X-CSRF-Token": self.token})
        try:
            d = res.json().get("data")
            if isinstance(d, dict) and "csrfToken" in d:
                self.token = d["csrfToken"]
        except Exception:
            pass
        return res


def code(r):
    try:
        return r.json()["error"]["code"]
    except Exception:
        return r.status_code


admin = C()
admin.post("setup", {"setupCode": SETUP, "email": "admin@example.test", "displayName": "Admin", "password": "Lantern-River-4471"})


def account(email, name, role, persona="joe"):
    inv = admin.post("admin/invites", {"role": role, "note": name}).json()["data"]["code"]
    c = C()
    r = c.post("auth/register", {"inviteCode": inv, "email": email, "displayName": name, "password": "Copper-Canyon-2208",
                                 "personaId": persona, "acceptDemoTerms": True})
    assert r.status_code == 200, r.text
    c.id = r.json()["data"]["user"]["id"]
    return c


memberA = account("member.a@example.test", "Rosa", "patient", "rosa")
memberB = account("member.b@example.test", "Tyler", "patient", "tyler")
sunrise = account("sunrise@example.test", "Pat (Sunrise)", "provider")
desert = account("desert@example.test", "Lee (Desert Bloom)", "provider")
iop = account("iop@example.test", "Sam (Phoenix Rising)", "provider")
nocat = account("nocat@example.test", "Kim (no facility yet)", "provider")

# ---------- provider profiles (admin) ----------
check(admin.post(f"admin/users/{sunrise.id}/provider-profile", {"facilityId": "sunrise-haven", "categories": ["bhrf", "residential"]}).status_code == 200, "admin assigns Sunrise Haven BHRF + categories to a provider")
check(admin.post(f"admin/users/{desert.id}/provider-profile", {"facilityId": "desert-bloom", "categories": []}).status_code == 200, "admin assigns Desert Bloom (categories default to the facility's)")
check(admin.post(f"admin/users/{iop.id}/provider-profile", {"facilityId": "phoenix-rising", "categories": ["iop"]}).status_code == 200, "admin assigns an IOP provider")
check(admin.post(f"admin/users/{memberA.id}/provider-profile", {"facilityId": "sunrise-haven"}).status_code == 400, "a member account can't be given a facility")
check(admin.post(f"admin/users/{iop.id}/provider-profile", {"facilityId": "made-up-place"}).status_code == 400, "only listed fictional facilities are accepted")
check(admin.post(f"admin/users/{iop.id}/provider-profile", {"facilityId": "phoenix-rising", "categories": ["surgery"]}).status_code == 400, "only listed service categories are accepted")
check(sunrise.post(f"admin/users/{sunrise.id}/provider-profile", {"facilityId": "horizon"}).status_code == 403, "a provider can't change their own routing (admin only)")
users = {u["email"]: u for u in admin.get("admin/users").json()["data"]}
check(users["desert@example.test"]["providerProfile"]["categories"] == ["bhrf", "residential"] and users["desert@example.test"]["providerProfile"]["facilityName"] == "Desert Bloom Recovery Home", "admin account list shows each provider's facility and categories")

form = {"name": "Rosa Delgado", "dob": "March 3, 1990", "preferredStart": "As soon as possible", "reason": "Looking for a structured program near Phoenix."}
n = [0]
def key():
    n[0] += 1
    return f"test-key-{n[0]:06d}"

# ---------- member submits; routing to one facility ----------
r = memberA.post("admissions", {**form, "clientKey": key(), "serviceType": "bhrf", "facilityId": "sunrise-haven"})
a1 = r.json()["data"]
check(r.status_code == 200 and a1["status"] == "submitted" and a1["routing"] == "facility" and a1["facilityName"] == "Sunrise Haven BHRF", "member submits a BHRF request to a chosen facility (Submitted)")
check([e["type"] for e in a1["events"]] == ["submitted"], "history starts with 'submitted'")
check(memberA.post("admissions", {**form, "clientKey": key(), "serviceType": "iop", "facilityId": "sunrise-haven"}).status_code == 400, "a facility that doesn't offer the service is refused")
check(memberA.post("admissions", {**form, "clientKey": key(), "serviceType": "bhrf", "facilityId": "sunrise-haven", "reason": "x" * 700}).status_code == 400, "over-long text is refused")

ids = lambda c: [x["id"] for x in c.get("admissions").json()["data"]["inbox"]]
check(a1["id"] in ids(sunrise), "the chosen facility's provider receives it")
check(a1["id"] not in ids(desert), "another BHRF facility does NOT receive a request sent to Sunrise Haven")
check(a1["id"] not in ids(iop), "an IOP provider does NOT receive a BHRF request")
check(ids(nocat) == [], "a provider with no facility assigned receives nothing")
check(desert.post(f"admissions/{a1['id']}/accept", {}).status_code == 404, "an out-of-scope provider can't accept it (answers 'not found', revealing nothing)")
check(desert.post(f"admissions/{a1['id']}/review").status_code == 404, "an out-of-scope provider can't open it")
check(memberA.post(f"admissions/{a1['id']}/accept", {}).status_code == 403, "a member can't act as a provider")
check(memberB.get("admissions").json()["data"]["mine"] == [], "another member can't see this member's requests")
check(memberB.post(f"admissions/{a1['id']}/reply", {"message": "hi"}).status_code == 404, "another member can't reply to it")
check(admin.get("admissions").json()["data"]["inbox"][0]["id"] == a1["id"], "administrator sees every request")

# ---------- review → more info → member reply → accept ----------
r = sunrise.post(f"admissions/{a1['id']}/review")
check(r.status_code == 200 and r.json()["data"]["status"] == "under_review", "provider opens it: Under Review")
sunrise.post(f"admissions/{a1['id']}/review")
evs = [e["type"] for e in sunrise.get("admissions").json()["data"]["inbox"][0]["events"]]
check(evs.count("review_started") == 1, "'review started' is recorded once, not every time it's opened")
check(sunrise.post(f"admissions/{a1['id']}/more-info", {"message": ""}).status_code == 400, "asking for more information requires a message")
r = sunrise.post(f"admissions/{a1['id']}/more-info", {"message": "Which weekday works best for a phone screening?"})
check(r.status_code == 200 and r.json()["data"]["status"] == "more_info", "provider requests more information")
mine = memberA.get("admissions").json()["data"]["mine"][0]
check(mine["status"] == "more_info" and mine["events"][-1]["by"] == "Sunrise Haven BHRF" and "weekday" in mine["events"][-1]["message"], "member sees the question, attributed to the facility")
check(all("Pat" not in e["by"] for e in mine["events"]), "member sees the facility name, not the provider's personal name")
r = memberA.post(f"admissions/{a1['id']}/reply", {"message": "Tuesdays work best."})
check(r.status_code == 200 and r.json()["data"]["status"] == "under_review", "member replies; request returns to Under Review")
check(memberA.post(f"admissions/{a1['id']}/reply", {"message": "again"}).status_code == 409, "member can only reply while information is requested")
r = sunrise.post(f"admissions/{a1['id']}/accept", {"message": ""})
d = r.json()["data"]
check(r.status_code == 200 and d["status"] == "accepted" and d["responderFacilityName"] == "Sunrise Haven BHRF", "provider accepts the referral (default next-step message)")
check(sunrise.post(f"admissions/{a1['id']}/decline", {"message": "changed mind"}).status_code == 409, "an answered request can't be changed again")
hist = [e["type"] for e in memberA.get("admissions").json()["data"]["mine"][0]["events"]]
check(hist == ["submitted", "review_started", "more_info", "member_reply", "accepted"], "complete history recorded in order: " + ", ".join(hist))

# ---------- duplicates ----------
k = key()
r1 = memberA.post("admissions", {**form, "clientKey": k, "serviceType": "iop", "facilityId": "phoenix-rising"})
r2 = memberA.post("admissions", {**form, "clientKey": k, "serviceType": "iop", "facilityId": "phoenix-rising"})
check(r1.status_code == 200 and r2.status_code == 200 and r1.json()["data"]["id"] == r2.json()["data"]["id"] and r2.json()["data"].get("duplicate"), "the same submission sent twice creates only one request")
r3 = memberA.post("admissions", {**form, "clientKey": key(), "serviceType": "iop", "facilityId": "phoenix-rising"})
check(r3.status_code == 409 and "already have an open request" in r3.json()["error"]["message"], "a second open request for the same service and facility is refused")
check(len([m for m in memberA.get("admissions").json()["data"]["mine"] if m["serviceType"] == "iop"]) == 1, "only one IOP request exists")

# ---------- facility decline closes ----------
iop_req = r1.json()["data"]["id"]
check(iop.post(f"admissions/{iop_req}/decline", {"message": ""}).status_code == 400, "declining requires an explanation")
r = iop.post(f"admissions/{iop_req}/decline", {"message": "No openings this month. Please try New Dawn Recovery Clinic."})
check(r.status_code == 200 and r.json()["data"]["status"] == "declined", "the chosen facility declines: request closed")
r = memberA.post("admissions", {**form, "clientKey": key(), "serviceType": "iop", "facilityId": "phoenix-rising"})
check(r.status_code == 200, "after a decline, the member may request again")

# ---------- network routing, passes and simultaneous acceptance ----------
r = memberB.post("admissions", {**form, "name": "Tyler Brooks", "clientKey": key(), "serviceType": "bhrf", "facilityId": None})
net = r.json()["data"]
check(r.status_code == 200 and net["routing"] == "network" and net["facilityName"] is None, "'help me find a provider' sends the request to the BHRF network")
check(net["id"] in ids(sunrise) and net["id"] in ids(desert), "every eligible BHRF provider receives it")
check(net["id"] not in ids(iop) and net["id"] not in ids(nocat), "providers outside the category do not")
r = desert.post(f"admissions/{net['id']}/decline", {"message": "No beds this week."})
check(r.status_code == 200 and r.json()["data"]["status"] in ("submitted", "under_review") and r.json()["data"]["passedByMe"], "a network decline is a 'pass': the request stays open")
check(desert.post(f"admissions/{net['id']}/accept", {}).status_code == 409, "a provider who passed can't act on it again")
check("passed" not in [e["type"] for e in memberB.get("admissions").json()["data"]["mine"][0]["events"]], "the member doesn't see internal passes")
check(net["id"] in ids(sunrise), "it remains with the other eligible provider")

# simultaneous acceptance: two eligible providers press Accept at the same instant, 5 separate times
second = account("valley@example.test", "Alex (Valley Resilience)", "provider")
admin.post(f"admin/users/{second.id}/provider-profile", {"facilityId": "valley-resilience", "categories": ["bhrf"]})
ok_rounds, wins_total, conflicts_total = 0, 0, 0
for i in range(5):
    m = account(f"race{i}@example.test", f"Race member {i}", "patient")
    rid = m.post("admissions", {**form, "clientKey": key(), "serviceType": "bhrf", "facilityId": None}).json()["data"]["id"]
    barrier = threading.Barrier(2); out = []
    def go(c):
        barrier.wait(); out.append(c.post(f"admissions/{rid}/accept", {"message": "We can take this referral."}).status_code)
    ts = [threading.Thread(target=go, args=(c,)) for c in (sunrise, second)]
    [t.start() for t in ts]; [t.join() for t in ts]
    wins_total += out.count(200); conflicts_total += out.count(409)
    req = [x for x in admin.get("admissions").json()["data"]["inbox"] if x["id"] == rid][0]
    if out.count(200) == 1 and out.count(409) == 1 and [e["type"] for e in req["events"]].count("accepted") == 1 and req["status"] == "accepted":
        ok_rounds += 1
check(ok_rounds == 5, f"simultaneous Accept by two providers: exactly one wins every time ({ok_rounds}/5 races; {wins_total} accepted, {conflicts_total} told 'already responded')")
# network request blocked from member duplicates while open
r = memberB.post("admissions", {**form, "clientKey": key(), "serviceType": "bhrf", "facilityId": None})
check(r.status_code == 409, "duplicate open network request for the same service is refused")

# ---------- persistence ----------
memberA.post("auth/logout"); memberA.token = memberA.get("session").json()["data"]["csrfToken"]
check(memberA.get("admissions").status_code == 401, "signed out: no access")
memberA.post("auth/login", {"email": "member.a@example.test", "password": "Copper-Canyon-2208"})
check(len(memberA.get("admissions").json()["data"]["mine"]) == 3, "after signing back in, all of the member's requests are there")

# ---------- admin oversight ----------
ov = admin.get("admin/admissions").json()["data"]
by = {x["id"]: x for x in ov}
check(len(ov) == len(admin.get("admissions").json()["data"]["inbox"]) and len(ov) >= 9, f"admin overview lists all requests ({len(ov)})")
check(any("Pat (Sunrise) · Sunrise Haven BHRF" == r for r in by[a1["id"]]["recipients"]) and len(by[a1["id"]]["recipients"]) == 1, "admin sees who received a facility request")
check(len(by[net["id"]]["recipients"]) >= 3, "admin sees all recipients of a network request")
waiting = [x for x in ov if x["waitingForResponse"]]
check(any(x["id"] == net["id"] for x in waiting) and not any(x["id"] == a1["id"] for x in waiting), "admin can see which requests have had no provider response yet")
check(by[a1["id"]]["events"][-1]["by"] == "Pat (Sunrise) · Sunrise Haven BHRF", "admin history shows which provider responded")
check(sunrise.get("admin/admissions").status_code == 403 and memberA.get("admin/admissions").status_code == 403, "only administrators get the overview")
exp = admin.get("admin/export")
check(exp.status_code == 200 and len(exp.json()["admissionRequests"]) == len(ov) and "argon2" not in exp.text, "export includes admission requests with history (no password data)")
check(sunrise.post("admin/admissions/reset").status_code == 403, "only administrators can reset demo admissions")

failed = [n for ok, n in results if not ok]
print(f"\n{len(results) - len(failed)} of {len(results)} admission checks passed")
sys.exit(1 if failed else 0)
