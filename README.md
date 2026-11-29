<<<<<<< HEAD
# Campus Loop — Lost & Found Portal

Individual project starter for Sai University, School of Computing and Data Science, B.Tech Computer Science, Academic Year 2026–2027. This is a full-stack Express/MongoDB application with a responsive HTML/CSS/JavaScript client.

## Features

- Student registration, login, logout, session authentication, protected routes, and role checks.
- Create and manage lost/found listings, optional JPG/PNG/WebP image uploads (3 MB maximum), listing search and category/type/location filters.
- Claim submission, owner review and approve/reject actions, and personal dashboard.
- Admin statistics and admin listing/claim API routes.
- **Additional feature: date sorting** (newest/oldest) on the listing board.
- `seed.js` creates an optional administrator only; add your own listings through the site.
- `npm run clean:samples` removes only the old seeded demo account, its listings, and related claims from the configured database.

## Requirements and setup

Install Node.js 20+ and run MongoDB locally or create a MongoDB Atlas database. In this directory:

```sh
npm install
cp .env.example .env
```

On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`. Edit `.env`; set a long random `SESSION_SECRET`, a valid `MONGODB_URI`, and a unique admin password. Then run:

```sh
npm run seed
npm start
```

If you used the earlier project version and want to remove its demo listings from this same Atlas database, run `npm run clean:samples` after configuring `.env` and before `npm start`. This command targets only records owned by `sample@saiuniversity.edu.in`; it leaves other accounts and listings alone. Review the terminal output before continuing.

Open `http://localhost:3000`. Do not use the example admin password outside a local demonstration. Set `NODE_ENV=production` behind HTTPS for deployment. Uploaded images are stored on the server filesystem; use persistent storage or a managed image service if the chosen hosting platform has ephemeral disks.

## API overview

All routes are under `/api`. Authentication uses an HTTP-only session cookie.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | App/database health |
| POST | `/auth/register`, `/auth/login`, `/auth/logout` | Public/session | Authentication |
| GET | `/auth/me` | Public/session | Current user |
| GET | `/items?q=&category=&type=&location=&sort=` | Public | Search/filter listings; sort is `newest` or `oldest` |
| GET | `/items/:id` | Public | Listing detail |
| POST | `/items` | User | Create listing; multipart form supports `image` |
| PATCH/DELETE | `/items/:id` | Owner/admin | Update or remove listing |
| POST | `/items/:id/claims` | User | Submit claim |
| GET | `/claims/mine`, `/claims/received`, `/dashboard` | User | Personal claims/dashboard |
| PATCH | `/claims/:id` | Listing owner/admin | Approve/reject claim |
| GET | `/admin/stats`, `/admin/items`, `/admin/claims` | Admin | Administration |

## Postman

Import `postman/Campus-Lost-Found.postman_collection.json`. The collection has more than eight API cases, including success, invalid input, item retrieval/update, claim submission, and unauthorized access. Run register/login before protected requests. Postman must retain cookies for the collection. To update a listing, set `itemId` to a listing owned by the signed-in user, or use an admin account. Capture your own Postman screenshots/exports after running it; the collection is test setup, not evidence of execution.

## Deployment, GitHub, and submission checklist

Use the cloud host and database approved by your instructor. Configure `MONGODB_URI`, `SESSION_SECRET`, `NODE_ENV=production`, and optional admin credentials as platform secrets. Deploy the repository, verify the HTTPS URL, create your own listings, then test registration, uploads, claims, admin access, and persistence after restart. Push your own repository and include its URL, deployed URL, executed Postman evidence, report, and demonstration notes in Google Classroom by **30 November 2026**. Confirm the prescribed Sai University report format with your instructor; it was not included in the project brief.

## Project report

See `PROJECT-REPORT-DRAFT.md`. Replace every bracketed prompt with your own verified details, screenshots, test results, deployment details, and personal AI-use disclosure. Understand and be ready to explain the code in the viva.
=======
# Campus_lost_found_project
>>>>>>> 401786d052ad0a2e0863fc3fae6a5f2f4b278d37
