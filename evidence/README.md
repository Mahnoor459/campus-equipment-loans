# Verification evidence

All evidence is from real local execution of this project (not screenshots of a public Vercel deployment).

- tests.png: screenshot of the actual captured npm test transcript, rendered from test-output.txt for readability. Both Jest component tests and the Playwright end-to-end test passed. The E2E also verifies optimistic insertion, 409 rollback, student role denial, staff login and status change.
- home.png, catalogue.png, detail.png, 404.png, login.png, staff.png, health.png: actual Chromium screenshots of the successful production build. The invalid resource returned HTTP 404.
- dashboard.png, conflict.png: actual screenshots from the passing E2E test.
- logs.txt: actual curl response and four matching Pino log lines for correlation ID exam-fa23-bcs-044. Health returned HTTP 200 and API up.
- health-down.txt: actual curl response after deliberately stopping the backend. Health returned HTTP 503 and API down.
- build-output.txt: actual successful next build showing prerendered and dynamic routes.

The exam's Vercel deployment URL and GitHub repository link are still pending account authorization; see README.md.
