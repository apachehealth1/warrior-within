# Data: what is stored where

_Last updated: November 14, 2026._

**Everything in Warrior Within is fictional demonstration data.** Testers must not enter real
personal or health information. Today the ride request form shows a demo notice; the sign-in phase
adds demo notices to every form that accepts typing, and a fictional persona choice at sign-up.

## Stays on each device (never sent to a server)
Saved only in that browser (`frontend/src/lib/store.ts`). Clearing the browser or using another device starts fresh.

| Screen | Data |
|---|---|
| Profile | Name, date of birth, tribal affiliation, insurance and client IDs, emergency contact, recovery network |
| My Medical Information | Medications, allergies, conditions, emergency contacts, blood type, notes |
| Daily Journal, Mood Check, Mood Trends | Journal entries, mood check-ins |
| Recovery Goals, Reminders, Sober Activities, Coping Tools | Goals, reminders, favorites, custom activities |
| Informed Consent | Consent method and signature |
| Messages | Read markers and replies (the conversations themselves are built-in samples) |
| Provider Account / Practice | The fictional provider's details |

## Shared between devices
| Feature | Today (Claude preview) | Namecheap (next phases) |
|---|---|---|
| NEMT ride requests and status | Claude shared storage, `rides` collection | MySQL `rides` table via the PHP API |
| Accounts, roles, persona choice | n/a (open demo) | MySQL via the PHP API |
| Housing admission requests, peer posts | Device only | Candidates for sharing later, same pattern as rides |

### Ride record (shared)
`id`, `status` (pending / accepted / declined), `createdAt`, `decidedAt`, rider details as typed on the
form (`name`, `dob`, `ahcccsId`: fictional), trip (`pickup`, `dropoff`, `date`, `time`, `reason`),
needs (`medical`, `wheelchair`, `instructions`), and the provider's answer (`company`, `companyPhone`,
`driver`, `vehicle`, `pickupWindow`, `declineReason`).

The MySQL table design will be added here in the backend phase.
