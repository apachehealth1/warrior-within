# Moving to Microsoft Azure later

_Last updated: November 14, 2026. This is a plan; nothing here is set up yet._

The app is organized so the move is mostly **copy files and change settings**, not a rebuild.

| Part | Namecheap now | Azure later | What changes |
|---|---|---|---|
| Screens (React) | Files in the subdomain's web folder | **Azure Static Web Apps** | Upload the same `frontend/dist` files |
| PHP backend | `public_html/api` + `warrior-private` | **Azure App Service** (PHP on Linux) | Same code; settings move from `config.php` to App Service settings |
| Database | MySQL in cPanel | **Azure Database for MySQL** | Import the export file; change the connection settings |
| Sign-in | PHP accounts (secure password hashing, sessions) | Keep, or switch to **Microsoft Entra External ID** | If switching, replace only `backend/app/Auth` and `frontend/src/services/auth` |
| Shared demo data | MySQL | Azure Database for MySQL | Moves with the database export |
| Device-only data | Each tester's browser | Each tester's browser | Nothing |

## Steps (outline)
1. Export the database (phpMyAdmin) and the admin **Export demo data** JSON.
2. Create the Azure resources above in one resource group.
3. Import the database; set the backend's settings in App Service.
4. Deploy `frontend/dist` to Static Web Apps; point it at the App Service API address.
5. Test with the invited testers, then move the `demo.warriorwith.in` DNS record to Azure.

## Important: real patient data is a different project
This demo is designed for **fictional data only**. Handling real health information would require a
HIPAA-compliant design (Business Associate Agreement with Microsoft, audit logging, encryption
policies, access reviews, and more). Treat that as a separate, later project.
