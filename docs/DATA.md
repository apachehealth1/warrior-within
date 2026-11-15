# Data: what is stored where

_Last updated: November 14, 2026 (release 1.0.0)._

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
| My Medical Information | Medications, allergies, conditions, emergency contacts, blood type, notes |
| Daily Journal, Mood Check, Mood Trends | Journal entries, mood check-ins |
| Recovery Goals, Reminders, Sober Activities, Coping Tools | Goals, reminders, favorites, custom activities |
| Informed Consent | Consent method and signature |
| Messages | Read markers and replies (the conversations are built-in samples) |
| Provider Account / Practice, Housing admission form, Peer posts | Device only for now |

Verified in testing: a journal entry and the persona's medical details were absent from the database and the server logs.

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
| `schema_migrations` | which database changes have been applied |

Database changes live in `backend/database/migrations/` and only ever add.

## Shared between devices
| Feature | Claude preview | Namecheap |
|---|---|---|
| Ride requests and status | Claude shared storage | MySQL `rides`, via the PHP API, checked every 3 seconds |
| Accounts, roles, persona choice | n/a (open demo) | MySQL `users` |

## Export
**Administrator Tools → Download Data Export** produces `warrior-within-demo-export-<date>.json`
(accounts, invitations, rides; no password hashes or invitation codes).
