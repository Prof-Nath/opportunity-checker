# Safe continuation checkpoint — 12 October 2026

This is an owner review document. It changes no production record or deployment.

## Verified state

- Existing Sites project `appgprj_6ac6c37b20d88191a5834c5567550f33` was active, saved/published at version 14, commit `1f92801d584e090926e002db32cf02c262c29cd6` at the start of this work.
- The Site used a custom audience containing its single owner and no external visitors. Preserve this audience.
- Git HEAD matched the deployment at the start; the working tree was clean. `.openai/hosting.json` binds D1 as `DB`, with no R2 binding.
- No production database export, snapshot, restore, migration or data mutation was performed. No verified production backup exists in this checkpoint.

## Backup access required

The available Sites integration exposes a database overview and paged row reads, but no complete D1 export, snapshot, or isolated restore operation. Paged row reads are not an adequate consistent backup. The generated local Wrangler configuration uses a placeholder D1 ID, so it cannot identify the managed production database for a remote export.

Ask the Sites hosting operator to enable an owner-authorized export/snapshot of the existing project's `DB` binding, together with an isolated private disposable D1 database for an import-and-restore test. Alternatively, have the operator provide an authorized Cloudflare account/database access path for this exact binding: production export/read capability, the real account and database identifiers, and create/write capability scoped to a **separate** disposable database. Obtain access through the platform's secure credential mechanism, never chat or the repository. The operator should confirm the exact token permissions accepted by its D1 export API. Cloudflare's [documented remote SQL export](https://developers.cloudflare.com/d1/platform/import-export/) is `wrangler d1 export <database_name> --remote --output=./database.sql`; an export can briefly block database requests. [D1 Time Travel](https://developers.cloudflare.com/d1/platform/time-travel/) restores in place and must **not** be run against production as the verification test.

Once authorized, export into restricted storage, record timestamp and source database ID, verify file integrity and table coverage without exposing user rows, create a disposable D1 database, import the export there, compare schema/table counts and representative ownership invariants under authorized access, then destroy only the disposable database. Document the export location, retention and restore proof. No part of this sequence has been executed here.

## Source-only changes in this checkpoint

- ESLint excludes generated `.sites-runtime` and `.wrangler` output. The five prior source errors were addressed in the preparation route, client data loaders, application editor and theme selector. Existing source warnings remain separately visible.
- No schema, migration, authentication, account, catalogue or admin publication code was changed.
- The theme preference still hydrates from local storage after mount; the application editor keeps its expanded state while refreshing its draft from a changed server revision.

## Proposed source review — no catalogue edits

| Existing record | Official source checked on 12 October 2026 | Proposed owner action |
| --- | --- | --- |
| Seplat Energy Undergraduate Internship Scheme, unpublished candidate | [Seplat career opportunities](https://www.seplatenergy.com/careers/career-opportunities/) describes the undergraduate scheme and duration, but the page does not establish a current accepting round or closing date. | Keep unpublished. Obtain dated provider confirmation that its linked form is currently accepting applications before publication. |
| African Union Internship Program, vacancy 1506 | [AU vacancy](https://jobs.au.int/job/Internship-Program/1506-en_US/) displays posting 16 February 2026 and end date 31 December 2026. | Keep the recorded date-only deadline; check the application control and eligibility wording in the owner workflow before claiming a successful application path. |
| Commonwealth Master's Scholarships 2027/28 | [CSC programme](https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/) says applications are open and close 20 October 2026 at 16:00 BST. | Recheck CSC and the applicant's nominator before the deadline; no catalogue change proposed from this read. |
| Oxford Clarendon | [Oxford applicant information](https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants) ties automatic consideration to the applicant's course-specific December or January deadline. | Continue to avoid a universal deadline or separate Clarendon application link. |

This is a limited official-page review, not a complete audit of every record, redirect, application form or current production status. Publication and correction decisions remain with the owner review workflow.

## Acceptance and next steps

Executed in this source checkout: `npm run lint` passed with 0 errors and 18 existing warnings; `npm run typecheck` passed; `npm test` passed 11 compiled unit test files; `npm run build` passed. `python3 tests/restart.test.py` initially could not bind a local Worker under the filesystem/network sandbox, then reached a malformed **ignored local** SQLite test state with loopback access. That state was moved aside to `/tmp`, a fresh **local-only** D1 was initialized with the two existing SQL migrations, and the suite passed its HTTP/API, ownership, retention, notification and Worker restart assertions. These HTTP tests use synthetic local identities, not production OAuth. No schema change was applied to production.

Source inspection found existing visible focus styling, 44px control dimensions, mobile breakpoint styles (including the filter sheet), and reduced-motion rules. This is not a rendered mobile or keyboard acceptance test. Browser sign-in/OAuth, production two-account isolation, physical devices and a production D1 restore remain unverified. Keep the Site owner-private. First resolve export and isolated restore access; then perform authorized signed-in acceptance and source review before any production data or deployment changes.
