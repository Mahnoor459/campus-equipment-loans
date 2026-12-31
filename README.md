# CampusLab — Lab Equipment Loan

CSC337 Advanced Web Technologies Lab Final  
**Mahnoor Irfan | FA23-BCS-044 | Variant 0** (4 mod 4 = 0)

Next.js App Router + TypeScript + Tailwind CSS + TanStack Query + NextAuth + Pino. The supplied companion API implements the exam's resource/loan contract because the original midterm source was not supplied. See [DECISIONS.md](DECISIONS.md) for rendering strategies, security and API assumptions.

## Run locally (quick start)

Install Node.js 22 or newer and extract the project. In a terminal in this folder:

```sh
npm ci
npm run dev
```

Open **http://localhost:3000**. That command automatically starts the bundled API on port 4000 and Next.js on port 3000. The first run seeds 10 lab equipment resources; data is stored at `backend/data/db.json`, excluded from Git. For a fresh demo, stop both servers and delete that JSON file.

| Role | Username | Password |
|---|---|---|
| Student | student1 | pass1234 |
| Staff | staff1 | pass1234 |

These are exam-only test accounts. Never reuse them for real accounts.

## Key routes

| Route | Purpose |
|---|---|
| / | Static landing page |
| /resources | SSR equipment catalogue; search and pagination |
| /resources/eq-101 | ISR equipment detail (60 seconds) |
| /resources/not-a-real-id | Custom 404 |
| /login | NextAuth Credentials sign-in |
| /dashboard | Protected student loans and booking form |
| /staff | Staff-only loan register and forward-only status updates |
| /api/health | Health, uptime, timestamp, API dependency and HTTP status |

To demonstrate a 409 conflict: login as student1, request 999 units of any equipment, observe the optimistic row disappear and the original API's availability error next to the form. Request one unit of available equipment for a successful loan.
To demonstrate staff protection: visit /staff while signed in as a student; the app redirects and displays the denial. Sign in as staff1 and approve or reject a pending loan; return an approved loan. Direct API calls without a staff role are also rejected. Rejection or return restores stock.

## Tests and production build

```sh
npm ci
npx playwright install chromium
npm test
npm run typecheck
npm run build
```

The Playwright runner starts an isolated API with temporary seeded storage and a separate Next.js dev server on 3010, so it does not modify your ordinary demo data. System Chromium is used when its binary is installed at /usr/lib/chromium/chromium, otherwise Playwright's installed Chromium is used. On Linux, use `npx playwright install --with-deps chromium` if needed.

The `evidence/` folder contains actual test output, screenshots and logs. The exact command requested by the exam:

```sh
curl -i -H "x-correlation-id: exam-fa23-bcs-044" http://localhost:3000/api/health
```

On Windows PowerShell use `curl.exe`. The response includes the ID, and server logs show the same ID in middleware and the health handler. If the upstream service is stopped, /api/health returns HTTP 503 with dependencies.api = down.

## Connect the original midterm API, if available

Copy `.env.example` to `.env.local`. Replace `API_BASE_URL` with the backend origin (without `/api/v1`), generate a secret with `openssl rand -base64 32` (or `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"`), set `NEXTAUTH_SECRET`, and keep `NEXTAUTH_URL=http://localhost:3000` locally. `npm run dev` auto-skips the demo API if the URL is not its default origin.

The original API must follow the exam endpoints and JSON shape documented in DECISIONS.md. Any differing field names should be adapted in lib/api.ts and the booking proxy. The optional staff listing is only available if your API supports it; the staff status form still works by loan ID.

## Submission: publish on GitHub and Vercel

The local repo does not imply a published GitHub repository. Actual URLs require signing in to GitHub and Vercel.

1. Sign in to GitHub. Create an empty repository named `campus-equipment-loans` (no README, .gitignore or license).
2. In the extracted folder:
   ```sh
   git init
   git add .
   git commit -m "CSC337 lab final: equipment booking"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/campus-equipment-loans.git
   git push -u origin main
   ```
   If Git is already initialized, skip `git init`. If an origin already exists, set its URL with `git remote set-url origin ...`. Sign in through Git Credential Manager or `gh auth login` when requested.
3. If you still have your deployed midterm backend, use that API origin. Otherwise, sign in to Render, create a Web Service from this GitHub repo (or import the included render.yaml Blueprint). Build command `npm ci --omit=dev`, start command `node backend/server.mjs`. Set a random `API_TOKEN_SECRET`. Copy its public HTTPS origin. Free-host storage may reset on restart or redeployment; use a persistent disk and set API_DB_FILE to that disk's path if durable demo data is needed. Confirm GET `/health` and `/api/v1/resources?page=1&limit=1` return 200.
4. Sign in to Vercel, New Project, import the GitHub repository, choose Next.js. In **Environment Variables**, set:
   - `API_BASE_URL`: public HTTPS origin of deployed midterm or companion API.
   - `NEXTAUTH_SECRET`: unique random secret.
   - `NEXTAUTH_URL`: production Vercel URL (e.g. https://your-project.vercel.app). If you don't know it before the first deployment, set after deployment and redeploy.
5. Deploy. Check the landing page footer, catalogue, loan workflow and /api/health. For /api/health, verify 200 and dependencies.api = up. Verify student/staff logins.
6. Submit the actual GitHub repository URL, live Vercel URL, and screenshots in evidence/; take final live Vercel screenshots as well. Never submit placeholder URLs.

**Note:** your name and registration number are present in the root layout footer shared by every page, including the custom 404.
