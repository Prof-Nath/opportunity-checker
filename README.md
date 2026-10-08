# Opportunity product · Milestone 2

This extends the existing V0 under The Blues. Identity remains replaceable in `lib/config.ts`, with theme tokens in `app/globals.css`. The original landing, platform sign-in, onboarding, passport, discovery, detail, bookmarks, tracker, dashboard, admin, provenance, themes and eight fictional samples remain. No replacement Site or data reset is required.

## Architecture and routes

React 19 / TypeScript / Vinext / Vite / Cloudflare Workers / D1 / Drizzle migrations / Zod. Platform-managed ChatGPT authentication supplies trusted identity headers. The Worker must remain behind the Sites identity dispatcher; an endpoint accepting arbitrary client identity headers is not an appropriate deployment boundary.

Routes: `/`, `/onboarding`, `/passport`, `/home`, `/discover`, `/opportunities/[id]`, `/saved`, `/tracker`, `/admin`, and new `/alerts`. `/api/data` is the server-side, validated read/write boundary. `lib/future.ts` retains provider-independent contracts. AI, payments, uploads, push and ecosystem integration remain disabled.

## Additive data migration

`drizzle/0001_foamy_ezekiel.sql` adds indexed metadata/revision/workflow columns to opportunities and creates metadata, notifications, notification_keys, preferences, opportunity_versions, imports and rate_limits. Original opportunity JSON, profiles, saves, applications, events and audits are preserved. No migration deletes user records or converts samples into real listings. A bounded backfill derives indexed columns, without replacing the original JSON. Fixture insertion is idempotent and never overwrites records.

The opportunity schema now supports description, countries of residence, academic levels, experience levels/months, graduation status, skills, tags, custom structured rules, cycle information, source/application URLs, manual review evidence, payment information and explicit unknowns. Date-only deadlines carry a separate calendar date and optional source IANA timezone. Profile and application JSON gain optional fields, preserving older records.

## Curation, imports and history

Owner/admin create, edit, preview, publish/unpublish, archive, mark expired and duplicate as draft. Workflow states are Draft, Needs Review, Reviewed, Published, Expired and Archived. Real publication requires source provenance, check date, review evidence and explicit review confirmation. Recorded review is a curator assertion, not proof that the platform independently inspected a website. Samples cannot become real records or claim verification.

JSON and CSV imports support 1–50 candidates within a 64 KiB request. Preview has no writes. Imports clear publication/review authority and enter Needs Review. Invalid batches are rejected entirely, existing IDs are not overwritten, and commits atomically write drafts, versions, audits and the import result. CSV arrays use `|`; quoted commas, escaped quotes and multiline values are supported. Dangerous/duplicate headers are rejected. No scraping or automatic source retrieval is active. `lib/ingestion.ts` contains the future provider boundary.

Meaningful changes record before/after versions, grouped deadline, eligibility, funding, application, review, content and publication differences, plus closing/reopening events. Optimistic revisions prevent stale edits. Owner operations show aggregate catalogue/user/application counts, review/expiry/check freshness, recent audits and import failures without application notes or profile details.

## Matching, deadlines and trust

Deterministic Matching V2 checks supplied nationality, residence, education, discipline, academic year, skills, graduation and experience facts, plus supported explicit rules. Results: Strong match, Possible match, Needs confirmation, Not eligible. Reasons distinguish confirmed profile facts, missing profile information, incomplete source information and actual conflicts. Missing skills need confirmation rather than an invented qualification. Age/GPA and unsupported conditions stay explicit manual requirements. No probabilities or AI claims.

Deadlines support open, closing soon, closed, opening soon, rolling, unspecified and expected reopening. Timestamp cutoffs are exact and displayed in UTC. Date-only records never display exact countdowns; source calendar/timezone is retained. Without a specified timezone, closure uses a conservative latest-day cutoff. Expired records remain available for reference. Automated caution signals cover missing official sources, unclear payment/provider information, old checks and differing application domains. They are visibly separate from review status and do not label providers scams.

## Preparation and alerts

Readiness lists known documents and additional requirements. Ready / Missing / Needs update / Not specified are manual states, never document verification. Existing boolean checklist and readyDocuments values are compatible. Applications retain the existing stages and add date applied, follow-up date and next action alongside notes, important dates, application link and readiness. The dashboard prioritizes actions, unfinished items, deadlines and unread alerts.

Persistent in-app alerts cover strong matches, saved/application deadlines, opportunity changes, eligibility changes and reopening. Preferences and read state are private and durable. Alerts sync when Home or Alerts opens, at most ten new alerts per check, with durable event deduplication. Sample alerts are off by default and clearly prefixed if enabled. No background deadline scheduler, email or push delivery is active. Notification delivery contracts permit later channels.

## Privacy and operations

Every private read/write scopes to the authenticated identity, never a payload user ID. Admin authorization uses the server-only ADMIN_EMAILS allowlist and defaults to deny. Same-origin JSON, streamed 64 KiB body limits, strict Zod validation, HTTPS URL checks and parameterized SQL protect writes. Responses containing workspace data use `private, no-store`. No public document storage or file vault is enabled.

Private workspace deletion requires explicit confirmation and removes only that user's profile, bookmarks, applications, preferences, notifications and events. Catalogue/audit data is retained. Profiles and applications do not automatically expire. Operational cleanup is bounded and demand-driven hourly: notifications/events default 90 days, audit/version history 365 days, import diagnostics 90 days. Environment overrides: NOTIFICATION_RETENTION_DAYS, AUDIT_RETENTION_DAYS, IMPORT_RETENTION_DAYS (7–3650 days). Deduplication keys remain until workspace deletion to prevent old alerts being regenerated. Policy controls are foundations, not a complete regulatory retention program.

Durable hashed-identity fixed-window rate limits per minute: reads 120, user writes 60, admin writes 30, imports 10. Public reads use dispatcher IP when available, otherwise a shared fallback. Authentication itself belongs to the platform dispatcher. Fixed windows allow boundary bursts; shared public fallback and D1 writes per request should be monitored. Structured errors log only operation, request ID and error class, without private request payloads. Users receive retryable failures; there is no external error monitoring service yet.

## Performance and measured checks

Discovery uses SQL filtering, stable sorting and offset pagination, default 12/max 24. Search uses escaped LIKE, not full-text indexing. Indexed publication/category/sample/deadline metadata reduces scanning; a local EXPLAIN QUERY PLAN used the deadline index. Detail fetches one record; Passport/Alerts do not fetch catalogue records. Dynamic exact match/status filters stream bounded batches, capped at 1,000 candidates with an explicit limit notice. SQL profile relevance is a coarse ordering; it is not a full match score. Facets are capped at 50, home priority at 12, alerts related records at 100/recent matches at 24, private applications at 100 and saved IDs at 1,000. These bounds need cursor-based continuation as usage grows. No large-scale load benchmark has been run.

## Executed validation

Before expansion: TypeScript, 11 domain tests, 40 local HTTP checks and a Worker restart persistence check passed on V0.

After expansion: TypeScript and production build passed; 24 domain/import/deadline/trust tests passed; 95 HTTP integration checks passed (including the 40 V0 regression checks). Checks exercised ownership/admin boundaries, CRUD, review/publication, atomic invalid imports, CSV/JSON imports, stale revisions/history, pagination/search, profile/readiness, bookmarks, application updates, notifications/preferences/deduplication/read state, reopening/requirement changes, deletion isolation, malformed input, no-store responses and independent read/write/admin/import rate budgets. Operational retention cleanup was executed and verified while preserving private profiles and dedupe keys. A full Worker restart preserved profiles, rich application state and notification read state.

The additive local migration was executed against a populated V0 database; exact pre-existing profile, bookmark and application rows were compared and preserved. This is a local migration test, not a production-data snapshot inspection.

Commands:

```sh
node node_modules/typescript/bin/tsc --noEmit
node node_modules/typescript/bin/tsc tests/domain.test.ts --strict --outDir .sites-runtime/unit-js --module commonjs --moduleResolution node --target es2022 --esModuleInterop --skipLibCheck
# The ignored generated unit-js directory must have package.json {"type":"commonjs"}.
node --test .sites-runtime/unit-js/tests/domain.test.js
node /root/.codex/plugins/cache/openai-curated-remote/sites/0.1.75/scripts/build-site.mjs
python3 tests/restart.test.py
```

Apply local migrations before HTTP tests. `tests/restart.test.py` uses synthetic identities and ADMIN_EMAILS=admin-test@sites.test on a local Worker only. Never target production with spoofed headers. Its narrow retry handles only Wrangler's explicit worker-restarted-mid-request response, not application errors. Generated test state/logs and local DB remain ignored and outside the deployment archive.

## Acceptance and next milestone

Responsive desktop/mobile CSS and existing Light/Dark/System support are preserved. Real OAuth, signed-in browser interactions, visual/responsive acceptance, physical devices, accessibility audits and production concurrency/load testing were not executed. Automated results do not establish broad production readiness.

No real opportunity was added. The eight fictional samples remain fictional; synthetic sourced records exist only in local tests. No live sourcing/verification claim is made.

Next: curate a small independently checked official-source catalogue using this review workflow; perform signed-in desktop/mobile and OAuth acceptance; add scheduled alert/cleanup jobs and operational monitoring; measure representative catalogue/user workloads; add full-text/cursor queries and private application pagination where measurements justify them. Also extend locale-aware country/discipline vocabularies and privacy/export policies before broad international launch.

## Version 3 experience release

The current frontend extends Milestone 2 with a shared responsive visual system, landing/workspace redesign, deterministic Next best action, rich cards, decision-page matching, progressive Passport/onboarding, stage-oriented application list, saved-time sorting, notification categories and efficient owner filters. No schema migration or data reset is introduced. See `docs/VERSION_3_REPORT.md` for the audit, exact changes, tests, measured asset sizes and browser/device limitations.
