# Changelog

## November 14, 2026: Code reorganization (no visual changes)
- Backup created first: `warrior-within-backup-2026-11-14.zip` (tag `v1-preview-working`), tested by restoring and rebuilding it.
- App moved into `frontend/` as a plain React website; `backend/` and `docs/` added.
- Retired Grok's unused Node.js server, sign-in system, embedded database and preview tools (see ARCHITECTURE.md).
- New services layer: `services/config.ts` (which data source), `services/auth` (roles; open demo for now), `services/rides` split into swappable storage plugs.
- The provider star now asks the auth layer before showing (everyone still sees it until sign-in arrives).
- Media files now load with relative paths, so the site works at any address.
- Verified: 222 of 228 screen snapshots pixel-identical (the other 6 differ only where charts animate in), the Messages test and the 22-step two-session ride test pass.

## November 14, 2026: NEMT transportation demo
- Patient request → provider Transportation screen (PDF page 35) → accept or decline with fictional company and driver → patient notification and My Ride Status. Shared between devices in the Claude preview. Reset Demo.

## November 14, 2026: Messages fix
- Conversations open from the inbox; fixed a hidden crash in the conversation screen.
