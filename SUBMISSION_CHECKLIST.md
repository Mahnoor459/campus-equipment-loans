# CSC337 lab final submission checklist

**Mahnoor Irfan, FA23-BCS-044 — Variant 0**

| Exam item | Source / evidence |
|---|---|
| Q1: Next.js App Router, TypeScript, Tailwind, four required pages and shared layout | app/, components/, tsconfig.json, tailwind.config.ts |
| Q1: SSG, ISR (60 seconds), SSR, Client Component | DECISIONS.md, app/page.tsx, app/resources/[id]/page.tsx, app/resources/page.tsx, components/Dashboard.tsx |
| Q2: TanStack Query, loading/error, optimistic creation and rollback, readable 409 | components/Dashboard.tsx, components/BookingForm.tsx, evidence/dashboard.png, evidence/conflict.png |
| Q2: NextAuth Credentials, middleware and server role enforcement | lib/auth.ts, middleware.ts, lib/route-utils.ts, app/staff/page.tsx, app/api/staff/bookings/route.ts, app/api/bookings/[id]/status/route.ts |
| Q3: Two Jest/React Testing Library tests and one Playwright E2E test | tests/, e2e/, evidence/test-output.txt, evidence/tests.png |
| Q4: Health endpoint and Pino correlation logging | app/api/health/route.ts, lib/logger.ts, middleware.ts, evidence/logs.txt, evidence/health-down.txt |
| Q4: Deployment and GitHub publication | Follow README.md; actual repository and Vercel URLs must be supplied after publishing. |
| Required footer | app/layout.tsx; present on all UI pages, including 404. |

## Before submitting

- [ ] Push the source and evidence folder to the actual GitHub repository.
- [ ] Connect the deployed API and Vercel project (environment variables; no committed secrets).
- [ ] Verify the actual public Vercel health URL returns 200 while the API is running.
- [ ] Submit the real GitHub and live Vercel links plus screenshots; do not substitute local URLs for live deployment.
- [ ] If the instructor expects the original midterm backend, connect it rather than relying on the supplied compatible demonstration backend.
