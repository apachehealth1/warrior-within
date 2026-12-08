# Data: what is stored where

_Last updated: December 8, 2026 (release 1.2.0)._

**Everything in Warrior Within is fictional demonstration data.** Sign-up requires agreeing to use
fictional information only; every signed-in screen shows a "Demo · fictional data" label; the account screens and
the ride request form show a demonstration notice. Testers choose a fictional persona.

## Stays on each device (never sent to a server)
Saved only in that browser (`frontend/src/lib/store.ts`). With accounts, each account has its own
slot on the device, so people sharing a computer don't see each other's entries. Signing in on a
new device starts from the account's fictional persona.

| Screen | Data |
|---|---|
| Profile | Name, date of birth, tribal affiliation, insurance and client IDs, emergency contact, recovery network |
| My Medical Information | Medications, allergies, conditions, emergency contacts, blood type, notes. **Share My Info** (1.1.0) builds its summary from these on the device; sending is simulated, nothing is transmitted, and the recipient address is not saved |
| Daily Journal, Mood Check, Mood Trends | Journal entries, mood check-ins |
| Recovery Goals, Reminders, Sober Activities, Coping Tools | Goals, reminders, favorites, custom activities |
| Informed Consent | Consent method and signature |
| Sponsored messages (1.2.0) | Whether the pop-up was shown and whether the ad was read (Mark as Unread clears these). Requests from the ad go through admission requests, below |
| Messages | Read markers and replies for the six built-in sample conversations (provider-response messages are on the server, below) |
| Provider Account / Practice, Peer posts | Device only for now |

Verified in testing: a journal entry and the persona's medical details were absent from the database and the server logs. Release 1.1.0: after a simulated Share My Info send, the database, server logs and session files contained no medical details and no recipient address.

## Fictional personas (`frontend/src/services/auth/personas.ts`)
| Id | Persona |
|---|---|
| `joe` | Joseph "Joe" Running Deer (the app's original sample person) |
| `rosa` | Rosa Delgado |
| `tyler` | Tyler Brooks |

The server stores only the id. All names, dates, IDs and 555 phone numbers are invented.

## Stored on the server (MySQL)
| Table | Contents |
|---|---|
| `users` | email, display name, password **hash** (Argon2id), role, persona id, status, must-change-password flag and expiry, session version, timestamps |
| `invites` | invitation code **hash**, role, note, creator, created/expires/used/revoked times, who used it |
| `rides` | ride id, owner account, status, the fictional rider and trip details from the form, provider's answer (company, phone, driver, vehicle, pickup window or decline reason), who decided, times |
| `rate_limit_events` | counters for sign-in/sign-up limits (kept 24 hours) |
| `audit_log` | sign-ins, registrations, admin actions, ride decisions (time, account, network address; no passwords) |
| `provider_profiles` (1.1.0) | which fictional facility a provider account represents and which admission categories it receives |
| `admission_requests` (1.1.0) | request id, member account, service type, routing (one facility or the provider network), fictional facility, status, the fictional applicant name, date of birth, preferred start and reason from the form, who responded, times. No insurance, diagnoses or medical records |
| `admission_events` (1.1.0) | each step in a request's history: who, when, what, and any message between provider and member |
| `member_messages` (1.1.0) | automatic Messages-inbox notes to a member when a provider responds to their admission or ride request: title, text, status label, link, read time. Each member sees only their own |
| `schema_migrations` | which database changes have been applied (the server checks this table, not a file, so restoring a database backup re-applies later changes automatically) |

Database changes live in `backend/database/migrations/` and only ever add.

## Shared between devices
| Feature | Claude preview | Namecheap |
|---|---|---|
| Ride requests and status | Claude shared storage | MySQL `rides`, via the PHP API, checked every 3 seconds |
| Accounts, roles, persona choice | n/a (open demo) | MySQL `users` |
| Admission requests and their history (1.1.0) | Claude shared storage | MySQL `admission_requests`, `admission_events` |
| Provider-response messages (1.1.0) | Created on the device | MySQL `member_messages` |

## Export
**Administrator Tools → Download Data Export** produces `warrior-within-demo-export-<date>.json`
(accounts with provider routing, invitations, rides, and from 1.1.0 admission requests with their history; no password hashes or invitation codes).
