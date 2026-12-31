# Rendering decisions

**Mahnoor Irfan — FA23-BCS-044 — CSC337 Variant 0 (Lab equipment / Loan)**

| Page | Strategy | Reason |
|---|---|---|
| `/` | SSG (`dynamic = 'force-static'`) | The landing description and navigation links are stable. Build-time HTML provides fast first paint and requires no API call. Auth-dependent navigation is a small Client Component. |
| `/resources` | SSR (`dynamic = 'force-dynamic'`, API `cache: 'no-store'`) | Search and pagination depend on each request's URL. Frequently changing available units must be retrieved fresh rather than serving cached lists. |
| `/resources/[id]` | On-demand ISR (`revalidate = 60`, `generateStaticParams() = []`, `dynamicParams = true`) | Generate each equipment detail page on its first request and revalidate after 60 seconds. Descriptions change infrequently; availability may be briefly stale, so the API validates real stock when creating a loan. 404 from the upstream API invokes the custom Not Found page. |
| `/dashboard` | Dynamic server page + Client Component (`Dashboard` with TanStack Query) | The server verifies the session and student role and fetches the equipment options without caching. The interactive list uses TanStack Query on the client for loading/error states, mutation, immediate optimistic update, rollback, and refetch. |
| `/login` | Dynamic server page + Client Component (`LoginForm`) | The callback URL is request-specific; controlled form state and NextAuth credentials sign-in need browser interaction. |
| `/staff` | SSR + Client Component (`StaffWorkspace`) | Staff session/role is rechecked on the server. Client fetching/mutations support the optional loan register and forward-only status updates. Staff API route handlers independently reject non-staff tokens. |

## Other implementation decisions

- NextAuth Credentials sends credentials to the upstream login endpoint. It stores the role and upstream access token in its signed/encrypted JWT. Only the role and user identifier are exposed in the client session; server Route Handlers obtain the upstream token from the protected JWT cookie.
- A same-origin Route Handler proxy keeps upstream tokens out of JavaScript. Booking endpoints reject unauthenticated requests (401) and wrong-role requests (403).
- The optimistic mutation cancels any in-flight bookings query, takes a snapshot and adds a temporary row; it replaces that row on success and restores the snapshot on failure, then invalidates the query. A 409 preserves the API's exact error message by the form.
- The health endpoint probes the public resource API without caching and returns 200 or 503 accordingly. Middleware validates/creates a correlation ID, forwards it upstream via request headers, adds it to responses, and logs with Pino. Application logs for the health and booking routes use the same ID. No credentials or bearer tokens are logged.
- Original midterm backend code was not provided. The supplied standalone Node demo implements the stated contract and uses an atomic JSON file for persistence on a single process. It assumes resource fields `id,name,category,description,totalUnits,availableUnits`; loan fields `id,resourceId,quantity,status,createdAt`; POST `{resourceId,quantity}`; statuses `pending → approved/rejected; approved → returned`. Adjust the adapters in `lib/api.ts` and route handlers if the actual midterm schema differs. A staff-only GET /api/v1/bookings is a demo extension; the manual status form works without it.
