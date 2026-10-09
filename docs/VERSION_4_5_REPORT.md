# Opportunity Checker V4.5 — implementation and validation

## Starting state and preservation

Existing Site: `appgprj_6ac6c37b20d88191a5834c5567550f33`, https://opportunity-checker.prof-nath.chatgpt.site. Starting saved version 4, source commit `0bfcca0cd5b62e921d14203c9fb705612297a1c1`. Owner-private audience is preserved.

React, TypeScript, Vinext, Workers, D1, Drizzle and Zod remain. Existing authentication, owner allowlist, private ownership, themes, V3 design/navigation, landing, onboarding, Passport, discovery, bookmarks, application stages, readiness, notifications/preferences, admin imports/review/version history, retention and indexed pagination are retained. No dependency or paid service was added. The Sites plugin was used for publication and to update the existing daily task. No schema migration or database reset is required. New fields are optional JSON extensions. Existing account/activity records are not rewritten by catalogue initialization.

## Implemented

- Additive, once-only insertion of three genuine primary-source-reviewed records, with structured evidence, rounds, versions and audit entries. Three V4 sources are rechecked without replacing owner edits or IDs. Owner-edited deadlines differing from the reviewed source receive Needs recheck; unpublished/rejected/substituted-source records are not revived.
- Real-only Discover/Home by default. Explicit fictional demonstration access remains, including all eight original fictional IDs and existing Saved/Tracker references. Real-only facets and published Nigerian geographic-access filter combine with existing category/funding/format/source/saved filters. Geographic access alone never promises full eligibility.
- Stable round IDs, source/check time, current round selection, historical/unannounced/unavailable/awaiting-review states, timestamp/date-only deadlines and optional opening dates. No invented historical rounds were seeded. Round changes enter existing version history.
- New real applications receive a server-owned window snapshot. User edits cannot replace it; deadlines in application alerts, tracker and priority actions use the stored window even when a programme changes rounds. Existing applications remain compatible; no retrospective round is fabricated.
- Fit reports distinguish missing Passport fields from source uncertainty, preserve explicit conflicts and separate preferences from eligibility. Worldwide/AU citizenship rules are explicit; unrecognized AU country names require confirmation. Readiness remains self-reported and source-specific, without sensitive uploads.
- Owner link checks use bounded HEAD requests, manual redirects and a curated host allowlist. Every redirect is validated; private/unreviewed destinations are never fetched. Record reachability separately from source review and programme availability. 403/405/429/5xx/timeouts remain Unavailable; 404/410 are Broken. Broken results prompt recheck and block initial publication, without declaring a programme closed or refreshing its human verification timestamp. Additional hosts can be approved with server-side SOURCE_CHECK_HOSTS.
- Punctuation-normalized programme identities and same provider/source paths flag near duplicates in imports and publication. Imports remain atomic review drafts and do not overwrite existing IDs/verified fields.
- Background authorization requires signed owner service requests or authenticated server-authorized administrators. HMAC-SHA256 binds method/path/time/nonce; five-minute validity, 30-second forward tolerance, atomic single-use D1 nonces, replay rejection, pre-auth and privileged budgets, private no-store responses, same-origin owner POST and no recipient/body parameters. Old private-boundary-only flag removed. Existing lease, cursor, retries, dedupe and notification ownership preserved. Aggregate summaries record trigger provenance.
- Reproducible unit runner and package scripts (`test`, `typecheck`, `test:http`) added; no testing library dependency.

## Catalogue: six real source-reviewed programmes, eight original fictional samples

| Programme | Category | Official source | Availability/important uncertainty |
|---|---|---|---|
| YC Winter 2027 | Accelerator / Incubator | https://www.ycombinator.com/apply | On-time cutoff 2 Nov 2026, 8pm Pacific; explicitly accepts late applications. |
| Startup School | Other: startup education | https://www.startupschool.org/ | Free self-paced online course; no exact dated application window asserted. |
| Clarendon Scholarships | Scholarship | https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants | New Oxford Master’s/DPhil funding; course-specific deadlines and admissions conditions. |
| African Union Internship Program — vacancy 1506 | Internship | https://jobs.au.int/job/Internship-Program/1506-en_US/ | End date 31 Dec 2026; no exact time/timezone. Unpaid; source’s graduate/enrolment and language wording need clarification. |
| The Pollination Project — Seed Funding | Grant | https://thepollinationproject.org/apply/ | Rolling monthly review; up to US$500 for qualifying grassroots projects, not personal academic funding. |
| Commonwealth Master’s Scholarships — 2027/28 | Scholarship | https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/ | CSC closes 20 Oct 2026 at 16:00 BST (15:00 UTC); eligible countries include Nigeria. Separate nominator dates may be earlier. |

New records’ review timestamp: 8 Oct 2026, 21:00 UTC. This indicates reviewed source information, not a guarantee of legitimacy, award, complete eligibility or application-portal acceptance. Authenticated provider application flows were not exercised. AU uses the official vacancy as the application entrypoint; Pollination links to its provider-linked SurveyMonkey Apply portal; CSC links to CSC Central. Cambridge/MLH/Cisco and other candidates were not published where current eligibility/window access remained incomplete. No unverifiable candidate was counted toward the six.

Coverage: two scholarships, one internship, one grant, one accelerator and one startup education programme. Catalogue coverage is still small; no dedicated current SIWES, paid remote internship, cybersecurity/AI competition or Nigerian undergraduate scholarship was added in this increment.

## Tests actually executed before handoff

- TypeScript: passed.
- Production Worker/client build: passed.
- 89 unit/UI tests: passed. Matching V3 regressions, source uncertainty, preferences, GPA scales, timezone/date-only handling, rounds/snapshots, readiness, URL safety, signature validity, method/path binding, redirects and duplicate review included.
- 152 HTTP/API checks against the local built Worker: passed. Existing regression coverage plus real/demo defaults, source safeguards, ownership, admin/origin boundaries, signed service rejection, durable/concurrent replay protection, fixed-window service rate boundary, pinned-round alerts, private caching and curation idempotency included.
- Retention cleanup and full Worker restart: passed for private profile/application state, checklist, read notifications, daily job checkpoint, round snapshot and nonce persistence.
- Local 1,000-record catalogue: stable 24-item pagination, exact search and truthful bounded dynamic-filter response passed. Warm local measurements: 48.64 ms first page, 38.72 ms second page, 37.07 ms search, 296.33 ms bounded matching scan. Synthetic records removed in finally; none published to production. These are not production throughput measurements.
- Python operational/test script syntax compilation and Git whitespace checks: passed.

The initial accumulated-local-data fault test assumed a corrupt profile was always processed first; its checkpoint assertion was corrected to allow earlier valid profiles while still requiring failure, sanitized output, repair and resume. UI assertions were updated for the split uncertainty sections. Shared local test budgets are isolated between runs; rate-limit boundaries are explicitly exercised. No production test data reset occurs.

## Scheduled alert evidence

The existing schedule ID and daily **07:00 Africa/Lagos** timing are preserved. See SCHEDULED_ALERTS.md for signing, secrets, bounds and recovery. The supported cloud task obtains the owner service credential in memory, signs each request and verifies durable readback. In-app notification insertion and read/dedupe behavior were tested locally. A hosted invocation/readback is separate from an actual scheduled occurrence or a user-viewed alert. A hosted cloud-task execution was observed on 9 October 2026: the V4 processor stored completed status at 05:56:22.148 UTC (06:56 Lagos), with zero accounts and zero failures, and GET readback matched. This was earlier than the nominal 07:00 time. It proves that task invocation and V4 checkpoint persistence occurred; it does not prove an exact 07:00 execution, user-visible notification delivery or unattended use of the new V4.5 signature path. Email/push remain inactive. Hosted V4.5 publication succeeded on 9 October 2026 at 06:27 UTC, applying environment revision 4. Fifteen production HTTP checks passed: unsigned/wrong-key/expired/replayed service rejection, injected recipient/body rejection, signed processor/readback, private cache boundary, six real source-reviewed listings, eight fictional listings, real-only defaults, combined Nigeria/internship filtering, no private user identity/activity in service reads, owner route protection, unauthorized Passport writes and landing HTTP rendering. The manual signed processor returned the already completed daily checkpoint: zero accounts, zero failures; readback matched. This is not evidence of a new unattended V4.5 occurrence or user-delivered notification. The existing daily task prompt was updated to sign every request and refuse redirects; its enabled state and 07:00 Africa/Lagos schedule were unchanged. Native task metadata confirms a prior execution at 05:56:45.900 UTC against V4.

## Acceptance and limitations

Browser visual acceptance, live OAuth, live keyboard/dialog behavior and physical Android/iPhone tests were not performed. The Sites managed-preview instructions require the control-browser capability, unavailable in this session; unavailable preview does not block validated publication. Theme/responsive/focus/reduced-motion contracts and rendered UI were tested automatically, not physically accepted.

This remains a controlled, owner-private application. Public-beta blockers/remaining work: owner-led real-account OAuth and browser/device acceptance; observe a scheduled V4.5 signed run and user notification; review catalogue uncertainties and broaden direct undergraduate/SIWES coverage; test sharing/access changes deliberately. Production capacity/load and multi-user external-beta acceptance have not been established.

Other limits: one application per user/programme, with a pinned window, rather than multiple independent historical-round applications; legacy applications cannot be assigned a known past round automatically. Link checks do not parse content changes or guarantee safety; unsupported/HEAD-blocked hosts need manual review. Near-duplicate checks inspect up to 100 same-provider candidates; concurrent distinct-ID publication still needs a database uniqueness constraint at larger scale. Matching/alert bounds are retained (1,000 dynamic candidates, 24 recent matches, 100 related records per user). Platform signing-material rotation requires updating the server secret and republishing. No paid provider or monitoring service was introduced.

## Recommended V5

Opportunity Passport Plus and Prepare to Apply: reusable private evidence metadata, source-specific requirement-gap guidance, accessible preparation workspace, and a designed/authorized private document-storage boundary before uploads. First complete owner-led acceptance, observe the real daily alert occurrence and expand Nigerian undergraduate/SIWES catalogue coverage. Keep AI, payments and NathLab integration deferred.
