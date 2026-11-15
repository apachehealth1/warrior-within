# Warrior Within

A behavioral health and recovery support web app, built as a **demonstration** for investors and a
small group of invited testers. **All data is fictional.** It must not be used for real patient information.

## What's here

| Folder | What it is |
|---|---|
| `frontend/` | The app people see: every screen, the design, and the "services" layer that fetches shared data |
| `backend/` | The PHP + MySQL server: accounts, invitations, rides, admin tools |
| `scripts/` | `build-release.sh` builds the Namecheap ZIP |
| `docs/` | How it's built, what data goes where, deployment, backups, and the Azure migration path |
| `reference/` | Original design pictures, the website plan, and screenshots from the first version (not part of the app) |

## Key documents
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the pieces fit together
- [docs/DATA.md](docs/DATA.md): what stays on each device vs. what is shared, and the fictional-data rules
- [docs/DEPLOY-NAMECHEAP.md](docs/DEPLOY-NAMECHEAP.md): putting the app on help.warriorwith.in
- [docs/BACKUP-AND-ROLLBACK.md](docs/BACKUP-AND-ROLLBACK.md): keeping data safe across updates
- [docs/AZURE-MIGRATION.md](docs/AZURE-MIGRATION.md): moving to Microsoft Azure later
- [docs/SECURITY.md](docs/SECURITY.md): how accounts and data are protected
- [docs/TESTING.md](docs/TESTING.md): what was tested, where, and the results
- [docs/CHANGELOG.md](docs/CHANGELOG.md): what changed, when

## For developers
```
cd frontend
npm install
npm run dev            # local development at http://localhost:8080
npm run build          # website files in frontend/dist (normal hosting)
npm run build:preview  # same app, wired to Claude's shared storage (Claude preview)
npm run typecheck && npm run lint

scripts/build-release.sh          # Namecheap ZIP in ./release
python3 backend/tests/api_test.py https://<test-site> <setup-code>   # API tests (fresh database)
```
