# Sprint 1 read-only checkpoint — 13 October 2026

Scope: Existing Opportunity Checker under The Blues. This is a source review and proposed correction log, not a catalogue publication or proof of an end-to-end user journey. No live database row, schema, Site version, access rule, payment setting or schedule was changed.

## Starting state and source custody

- GitHub: private `Prof-Nath/opportunity-checker`, default branch `main`. Direct commit search and file reads found all 17 expected commits through `c4d0ae1b8be7c2026e6f398aeae5bb413c315c66`. Repository metadata's reported size of zero was inconsistent with direct source reads; direct commit/file results are used here.
- Existing Site: active, owner-private, deployed version 14. GitHub source includes changes made after deployment; the public contact configuration in `lib/config.ts` is source-only until an approved deployment.
- The saved `opportunity-checker-history.bundle` had already passed `git bundle verify`, a separate clone and `git fsck` in the preceding turn. This turn did not re-run Git locally because its checkout environment was unavailable.
- Live D1 binding `DB` exposes 13 user tables. Read-only opportunity rows: 11 published real records (two stored as expired), eight separately flagged fictional samples and three unpublished review candidates. These are database classification counts, not proof that the other nine real records are currently accepting applications.

## Official-source spot checks and proposed catalogue review

All official pages below were checked 13 October 2026. These checks verify only the stated facts. Application submission, every eligibility condition, form operation and every catalogue field were not tested.

| Existing record | Official page observation | Proposed review action |
| --- | --- | --- |
| Commonwealth Master's Scholarships 2027/28 | [CSC](https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/) states applications are open until 20 October 2026, 16:00 BST; applicants also need a nominator, whose own deadline may differ. The stored UTC timestamp 15:00 agrees with BST 16:00. | Retain the official deadline; ensure the nominator requirement and potentially earlier local nominator dates appear prominently. Do not promise eligibility from nationality alone. |
| African Union Internship Program, requisition 1506 | [AU job posting](https://jobs.au.int/job/Internship-Program/1506-en_US/) lists end date 31 December 2026, Ethiopia, AU member-state nationality, and a mandatory AU CV template. The posting describes final-year Bachelor's students or degree holders. | Verify the application action works with a real authorized browser session; check that final-year/graduate and unpaid/travel-cost conditions are prominent before calling this a high-fit student internship. |
| Y Combinator Winter 2027 | [YC application page](https://www.ycombinator.com/apply) says on-time deadline 2 November 2026 at 20:00 Pacific, and that later submissions may still be considered. Stored UTC deadline 3 November 04:00 matches the on-time cutoff. | Keep on-time and late-application states distinct. Do not frame the cutoff as an absolute closing date. |
| The Pollination Project seed funding | [Official apply page](https://thepollinationproject.org/apply/) states rolling applications with a brief year-end closure, monthly review, global volunteer-led charitable projects and additional eligibility limits. | Add a visible year-end closure caveat to the rolling-window description; periodically recheck the actual form. |
| Oxford Clarendon | [Oxford applicant page](https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants) requires a timely graduate-course application by the course-specific December or January deadline; there is no separate scholarship application. | Keep the exact date unknown until the user's chosen course is known; avoid a generic universal deadline or separate Clarendon apply button. |
| Seplat undergraduate scholarship 2026 | [Official 2026 notice](https://www.seplatenergy.com/news-insights/news/nnpcseplat-jv-national-undergraduate-scholarship-2026/) is a historical call; the stored record is already marked Expired, deadline 13 March 2026. | Keep as historical, not a current application. |
| Seplat undergraduate internship (unpublished candidate) | [Seplat careers page](https://www.seplatenergy.com/careers/career-opportunities/) describes requirements and links an application form, but the page itself does not establish a dated current accepting window. | Keep unpublished pending direct form/window confirmation; do not infer an open round from the evergreen programme page. |

Not reviewed here: MTN, AWS Educate, both Cisco courses, YC Startup School, and the other two unpublished candidates. No source evidence or database row was updated. Before any publication, check the complete record, official apply destination, funding, geography, eligibility and current window.

## Feature and acceptance checkpoint

- Source roadmap describes search, filters, deterministic matching, Passport Plus, private D1-backed saves/preparation/tracking, administrative review, and in-app alert logic. These descriptions establish implementation intent and earlier local test reports, not live browser acceptance in this turn.
- A daily Site automation is configured and enabled for 07:00 Africa/Lagos. `docs/SCHEDULED_ALERTS.md` distinguishes configuration from a production occurrence, notification creation, and user readback. This turn did not invoke it, inspect execution logs, or observe a recipient notification. Email and push are not active.
- NathLab remains an outbound learning link with separate accounts. No profile transfer or shared identity was observed or enabled.
- GitHub source is at a newer commit than Site version 14. No build, TypeScript, lint, unit, HTTP, authorization, persistence, OAuth, keyboard or device tests ran in this turn: the selected local execution environment was unavailable. Previous results cannot be restated as fresh Sprint 1 passes.

## Recovery gate and next safe work

`docs/D1_BACKUP_RUNBOOK.md` remains the operator procedure, not backup evidence. Current Sites access can read a bounded D1 overview/rows but cannot enumerate Time Travel bookmarks, export the whole production D1 database, or restore into an isolated disposable database. No production recovery point or tested export was verified. An authorized hosting operator must identify the actual D1 database and retention tier, verify a current bookmark, perform a restricted full export, and test import into a distinct disposable D1 database, recording completeness without displaying private records. Never restore over production for this test.

Resume in a runnable checkout of the same repository. Reconcile GitHub HEAD with the Sites source branch before code edits; do not overwrite either history. Run `pnpm typecheck`, `pnpm lint`, `pnpm test`, `pnpm build` and disposable-local `pnpm test:http` as appropriate, then complete signed-in two-account and owner-only browser acceptance. Apply catalogue corrections only after source evidence and owner review. Do not deploy without the owner's explicit approval.
