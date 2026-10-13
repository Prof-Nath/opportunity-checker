# Opportunity Checker · owner recovery handoff

Updated 12 October 2026. This is an operational checkpoint, not a public-launch certificate. The product name and Waypoint mark remain provisional.

**Latest source-only continuation:** See [`SAFE_CONTINUATION_2026-10-12.md`](./SAFE_CONTINUATION_2026-10-12.md) for the verified version 14 starting state, current Sites export blocker, proposed official-source review and test checkpoint. [`PRIVACY_TERMS_SUPPORT_DRAFT.md`](./PRIVACY_TERMS_SUPPORT_DRAFT.md) is an unpublished owner review draft. The version 13 notes below are retained as history; they are not the current deployment claim. No production D1 backup or isolated restore has been verified.

**13 October 2026 launch-sprint checkpoint:** The existing Site remains active, owner-private and at deployed version 14. The Sites source repository contained commit `95813a553fd4a4c5841a55dc1aa56c299e0a909f` at the start. See [`../FEATURE_ROADMAP.md`](../FEATURE_ROADMAP.md), [`D1_BACKUP_RUNBOOK.md`](./D1_BACKUP_RUNBOOK.md), and [`SOURCE_GITHUB_MIRROR.md`](./SOURCE_GITHUB_MIRROR.md). Public general/support email values are centralized in source for a future approved deployment; the private founder/admin email is not in browser code and the live Site was not changed. The Privacy/Terms draft remains unpublished. The GitHub mirror and production D1 backup/isolated restore remain unverified. This source checkpoint passed TypeScript, 11 unit test files, lint with 18 existing warnings and zero errors, and production build; it did not run signed-in production, OAuth, physical-device or D1 restore acceptance.

## Identity and safe starting point

- Existing Sites project: `appgprj_6ac6c37b20d88191a5834c5567550f33`; production URL: `https://opportunity-checker.prof-nath.chatgpt.site`.
- Verified starting source commit: `84caec176f339c3bf4008692338abf6d77a9c303`, saved Site version 13. Check the current Site version and Git HEAD again before the next edit; this document may be older than the deployment.
- Site access at this checkpoint: active, custom allowlist containing only the owner, no external visitors. Keep this audience for all deployments.
- Source: the existing Sites Git repository. Use the Sites `get_site` and source-repository write credential workflow to open and push that repository. Never create a new Site, replace the D1 binding, or commit credentials.
- `.openai/hosting.json` binds this project to D1 as `DB`; R2 is `null`. The repo's local `.wrangler/state` is disposable test state, **not** production data.

## Architecture and recoverable source

React 19, TypeScript, Vinext, Cloudflare Worker, D1, Drizzle schema and SQL migrations, Zod validation. Public landing is `app/page.tsx` and `components/landing.tsx`; signed-in pages are under `app/(workspace)`. Server boundaries are `app/api/data/route.ts`, `app/api/prepare/route.ts`, and `app/api/scheduled-alerts/route.ts`. Database schema is `db/schema.ts`; additive migrations are `drizzle/0000_curly_tinkerer.sql` and `drizzle/0001_foamy_ezekiel.sql`. Opportunity data is in D1; source catalogue seed modules in `lib/catalogue-*.ts` use metadata keys and `INSERT OR IGNORE`. They must not be used to overwrite owner edits.

To export **source**, clone the existing Sites source repository using an owner-issued short-lived write credential and archive the checked-out commit. Verify `git rev-parse HEAD`, `git status --short`, and the tracked hosting manifest. A local checkout is source export, not a database backup. This repository and previous saved Site versions provide source recovery; no independent source export was created by this checkpoint.

To back up **production D1**, use the platform's authorized D1 export/snapshot facility for this exact project's `DB` binding, record the snapshot timestamp and restore destination, and verify the backup by restoring to a separate private test database and comparing table counts and representative private records under authorization. Do not run `tests/restart.test.py` or local SQLite tooling against production. No production D1 snapshot or verified restore was performed at this checkpoint. Do not claim disaster recovery is ready until both exist. Before any future migration, capture such a backup and test the additive migration on a copy.

## Data and access map

| Table | Purpose | Access rule |
| --- | --- | --- |
| `opportunities`, `opportunity_versions` | Catalogue JSON, indexed metadata, review history | Published read; unpublished and history through owner review |
| `profiles`, `saves`, `applications` | Passport Plus, bookmarks, preparation drafts/tasks, command history | Server-scoped to authenticated user ID |
| `notifications`, `notification_keys`, `preferences` | Private alerts, deduplication, choices | Server-scoped to authenticated user ID |
| `events`, `audits`, `imports`, `metadata`, `rate_limits` | Operations, evidence, diagnostics, checkpoints | Server/admin/service boundaries; avoid private payloads in logs |

Admin authorization is a server-side `ADMIN_EMAILS` allowlist, deny by default. The owner-private Sites dispatcher supplies trusted ChatGPT identity; direct local test identity headers must never be treated as a public deployment boundary. The scheduled endpoint additionally checks HMAC proofs, timestamp, one-use nonce and rate limits. See `docs/SCHEDULED_ALERTS.md` for its exact protocol and evidence levels. Do not copy service credentials into this file.

Server configuration names (no secret values): `ADMIN_EMAILS`, `ALERT_SERVICE_SIGNING_KEY`, optional `SOURCE_CHECK_HOSTS`, `NOTIFICATION_RETENTION_DAYS`, `AUDIT_RETENTION_DAYS`, `IMPORT_RETENTION_DAYS`. The host manifest declares `DB`; identity dispatch and the current Site audience are managed by Sites. Email, push, paid AI, payments and document uploads are disabled; NathLab referrals are external links only. The actual configured values and secrets were not exported here.

## Catalogue, verification and scope

The latest previous hosted read-only catalogue check reported 11 published real records. Eight fictional samples remain explicit demonstrations. `lib/catalogue-v81.ts` defines Seplat Undergraduate Internship as an unpublished review candidate because the current accepting window was not established. Counts and status must be rechecked from the owner workspace before public beta. A source link or a reachable URL is not proof of an accepting application window. Admin link checks are HEAD requests to an explicit host allowlist; redirects are bounded, and temporary failures are `Unavailable`, not `Closed`.

The official Seplat careers page was read on 12 October 2026. It still described the undergraduate scheme, at least one completed undergraduate year and a Head of Department SIWES letter, and linked a Microsoft Form. The form redirected, but the retrieved page did not reveal whether it currently accepts responses or identify a current closing date. Keep this candidate unpublished. The owner must confirm round availability from an official source, inspect eligibility and application destination, record dated evidence, then publish deliberately. `lib/admin.ts` blocks first publication without structured source evidence and verified review, and checks duplicates. Historical round snapshots on user applications must remain unchanged when a programme reopens. Existing records may age into `Needs recheck`; a human re-review is needed before claiming current availability.

## Capability checkpoint

| Area | State at this checkpoint | Limit |
| --- | --- | --- |
| Landing, configurable working brand, themes | Implemented; public read and source checks previously passed | Permanent name/logo approval pending |
| Sign-in, Passport Plus, bookmarks, command center | Implemented; local ownership/persistence regression coverage | Real signed-in production and OAuth acceptance unverified |
| Discovery, detail, matching and source evidence | Implemented; deterministic explanations and local tests | Catalogue freshness requires ongoing owner review; no guaranteed eligibility |
| Admin import, review, audit, link checks | Implemented; local authorization tests | No indiscriminate crawler or automatic official-content verification |
| In-app alerts and private daily processor | Implemented with checkpoint/deduplication | A job completion is not proof a user viewed an alert; email/push inactive |
| NathLab referral | Optional configured catalogue/path links | Separate identities, no data exchange or account linking |
| Document readiness | Private metadata/checklists | No uploaded file storage |
| Billing/subscriptions | Absent | No charges or entitlements activated |
| Public beta | Blocked | Signed-in/OAuth, accessibility/mobile, backup/restore and source freshness acceptance remain |

## Validation and next safe work

From the existing checkout with dependencies installed: `npm run typecheck`, `npm test`, `npm run build`, `npm run lint`. `python3 tests/restart.test.py` exercises local HTTP/ownership/security/retention and a Worker restart against the ignored local D1 state; it changes that **local** state. Run it only after the build. Browser acceptance requires an authorized test account and supported browser tooling; physical devices require actual owner testing. Record each separate result, with failures, in the next report.

This checkpoint executed TypeScript, 11 compiled unit test files, targeted lint, production build, and the local HTTP/retention/restart suite successfully. The HTTP chain reported 40 V0, 122 cumulative V4, and 152 cumulative V4.5 checks, then V5 (40), V6 (19), V7/V8/V8.1 checks and persistence assertions; these cumulative counts must not be added together. Its first attempt failed because an old ignored local SQLite file was malformed; a fresh **local-only** state was initialized with both existing migrations. A second attempt exposed a test-only fixed-minute rollover assumption, which was corrected; the final run passed. Neither problem was observed on production D1. No production browser, OAuth, real mobile device or D1 restore test was executed here.

Next: verify official current-window evidence for high-value Nigerian student opportunities, especially the unpublished Seplat candidate; perform private signed-in and two-account acceptance; test OAuth, mobile and keyboard flows; take and restore-verify a production backup before any schema changes; then decide a controlled beta audience. Keep the Site owner-private until those gates are reviewed.

## Continuation prompt

“Open existing Sites project `appgprj_6ac6c37b20d88191a5834c5567550f33` and its existing source repository. Read `docs/OWNER_RECOVERY_HANDOFF.md`, verify current Git HEAD, saved/deployed version, owner-private audience, D1 binding and uncommitted state. Do not create a new Site or reset D1. Prioritize source freshness, account-isolated signed-in acceptance and verified backup/restore. Run tests, deploy only compatible changes to the same owner-private Site, and report evidence and limitations precisely.”
