# Opportunity product V0

A new, independent product under The Blues. The working name is replaceable in `lib/config.ts`; global theme tokens live in `app/globals.css`. No NathLab code, paid AI provider, billing integration, or file upload service is included.

## Architecture

React 19, TypeScript, Vinext (Next-style App Router), Vite, Cloudflare Workers, D1, Drizzle schema migrations, Zod, Lucide. Platform-managed Sign in with ChatGPT supplies trusted identity headers. Production must remain behind the Sites dispatcher; do not expose an untrusted Worker endpoint that accepts arbitrary identity headers.

Routes: `/`, `/home`, `/discover`, `/opportunities/[id]`, `/saved`, `/tracker`, `/passport`, `/onboarding`, `/admin`; JSON read/write boundary `/api/data`.

Private records use the dispatch identity's stable site-specific user ID. Never accept a user ID from a request payload. Admin roles use the server-only `ADMIN_EMAILS` environment allowlist, configured through the hosting environment. It defaults to denying all admin access. Local test identities are synthetic and are not included as production administrators.

## Data

D1 tables: `opportunities` (structured validated JSON plus publication state), `profiles` (private passport and readiness), `saves` (composite user/opportunity ownership), `applications` (private stages, notes, checklist, date, URL), `events` (future dispatch foundation), `audits` (admin changes). Each prepare contains one parameterized SQL statement. Atomic batches pair application/profile/admin writes with their events or audit entries. Schema-only migrations are in `drizzle/`.

Eight fictional fixtures are inserted if absent. They never overwrite curated records. Unpublish them in admin when live content is ready. Fixtures have no application links, no claimed verification, and are labeled in discovery and details. Tests and seed insertion do not add real opportunities. Admin manages records without editing application source.

## Matching and trust

Deterministic checks compare education, nationality, field, academic year, and listed skills. Missing facts, unstructured conditions, and incomplete source requirements stay unknown. Any known eligibility or deadline conflict is shown. Opening windows, rolling deadlines, closed cycles and unknown dates are separate states. Strong match means known structured requirements align; it is not a selection probability or a verified qualification.

Age, GPA, residency and other conditions currently require explicit manual/unstructured review, rather than an inferred match. Location, funding and interests are stored as preferences; current eligibility matching does not rank by these preferences.

Source type, source URL, apply URL, check date and review evidence are persisted. Published real listings require source provenance. Verification states require provenance. Source records from secondary sources are labeled separately from official sources. Review flags do not accuse organizations of fraud. Scam detection is not automated.

## Security

Authentication is checked on the server for every write. Every private SELECT and mutation scopes to the identity's user ID. Admin writes check the allowlist server-side. POSTs require same-origin JSON, have a 64 KiB request limit, validate fields and URLs, and reject extra ownership fields. HTTPS links only; credentials in links are rejected. React escapes visible content. User data is not cached. No R2/public document storage exists. Readiness is explicitly self-reported, not verified.

## Tests and development

Generate migrations: `node node_modules/drizzle-kit/bin.cjs generate`.
Typecheck: `node node_modules/typescript/bin/tsc --noEmit`.
Compile domain tests: `node node_modules/typescript/bin/tsc tests/domain.test.ts --outDir .sites-runtime/unit-js --module commonjs --moduleResolution node --target es2022 --esModuleInterop --skipLibCheck`; set the generated directory's package type to commonjs; run `node --test .sites-runtime/unit-js/tests/domain.test.js`.

`tests/http.test.py` exercises the locally built Worker at port 8788 with synthetic dispatch identities. It must never be run against production with spoofed identities. The local test runtime uses `ADMIN_EMAILS=admin-test@sites.test`. Apply schema migrations to the local D1 instance before running. Tests cover private data boundaries, validation, tracker persistence and admin publication. `tests/restart.test.py` orchestrates the HTTP checks and a full runtime restart to confirm durable profiles and application notes. A narrowly scoped retry handles the local Wrangler 'worker restarted mid-request' response. It does not mask application failures.

## V0 boundaries

Responsive layouts and Light/Dark/System controls are implemented. Browser/device visual QA and the real OAuth sign-in/redirect flow remain acceptance checks; server route rendering and HTTP behavior have been tested. The initial deployment is owner-private. A public audience, custom domain, and final brand need a later release decision.

No real opportunities yet. No push/email delivery, automated ingestion, paid AI, payments, secure file vault, automatic scam detection, ecosystem integration, account deletion workflow or advanced matching. `lib/future.ts` preserves provider-independent interfaces; `lib/config.ts` disables those capabilities. Events are recorded, not delivered.

Before broad public launch: curate verified live listings, complete signed-in desktop/mobile browser acceptance, add monitoring/rate limiting and privacy/retention controls, confirm OAuth behavior, and introduce paginated server queries when the catalogue grows. Current V0 reads the small catalogue in one response.
