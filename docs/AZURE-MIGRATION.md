# Moving to Microsoft Azure later

_Last updated: November 14, 2026 (release 1.0.0). This is a plan; nothing here is set up yet._

The app is organized so the move is mostly **copy files and change settings**, not a rebuild.

| Part | Namecheap now | Azure later | What changes |
|---|---|---|---|
| Screens (React) | Files in the subdomain's web folder | **Azure Static Web Apps** | Upload the same `frontend/dist` files |
| PHP backend | `demo.warriorwith.in/api` + `warrior-private` | **Azure App Service** (PHP 8.x on Linux) | Same code. Put `warrior-private` beside the web root, or adjust the folder search in `api/index.php`; settings move from `config.php` to App Service settings (a small change in `Support/Config.php`) |
| Database | MySQL in cPanel | **Azure Database for MySQL – Flexible Server** | Import the phpMyAdmin SQL export; change the connection settings. Azure requires encrypted connections: add the SSL option in `Repositories/Database.php` |
| Sign-in | PHP accounts (Argon2id hashes, secure sessions) | Keep (hashes move with the database), or switch to **Microsoft Entra External ID** | If switching, replace `backend/app/Auth` + the account parts of `Services/AccountService.php`, and `frontend/src/services/auth` |
| Sessions | Files in `warrior-private/sessions` | App Service storage, or a database/Redis session handler if running several servers | Only `Auth/SessionManager.php` |
| Shared demo data | MySQL | Azure Database for MySQL | Moves with the database export |
| Device-only data | Each tester's browser | Each tester's browser | Nothing |

## Steps (outline)
1. Export the database (phpMyAdmin → Export) and the admin **Download Data Export** JSON.
2. Create the Azure resources above in one resource group.
3. Import the database; set the backend's settings in App Service.
4. Deploy `frontend/dist` to Static Web Apps; point it at the App Service API address.
5. Test with the invited testers, then move the `demo.warriorwith.in` DNS record to Azure.

## Important: real patient data is a different project
This demo is designed for **fictional data only**. Handling real health information would require a
HIPAA-compliant design (Business Associate Agreement with Microsoft, audit logging, encryption
policies, access reviews, and more). Treat that as a separate, later project.
