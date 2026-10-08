# Version 4 — tested implementation report

## Preserved

The existing React/TypeScript/Vinext/Workers/D1/Drizzle/Zod application, dispatch-owned ChatGPT sign-in, owner-private audience, owner allowlist, server authorization, ownership isolation, replaceable branding, V3 tokens/themes/navigation/motion, landing, onboarding, discovery URL state/pagination, bookmarks, application workspace/readiness, source history, imports, retention and rate limits remain in place. No package dependencies changed. No database migration, destructive SQL, account reset or fixture conversion is required.

## Implemented

- Three separately identified primary-source-reviewed records, inserted once with evidence, versions and audit records. Existing IDs are never overwritten. Eight original fictional samples remain link-free and labeled.
- Optional JSON-model fields: numeric age, GPA with grading scale, languages, current student status, programme, actual intended study destination, and IANA timezone. No dates of birth, document uploads or credential verification claims.
- Structured opportunity criteria for age/GPA/graduation-year ranges, language alternatives, student status, programme and destination; source evidence items with URL/check time/summary/verified fields; verification queue state; explicit acceptance of late applications.
- Matching V3 uses supplied facts, exposes missing profile data, explicit conflicts and source unknowns, never converts GPA scales, and keeps preference alignment separate. Closed availability now has its own label rather than pretending it is a qualification conflict. One engine serves cards/details/discovery/dashboard/alerts. Explainable next steps and gap priorities use the loaded real catalogue slice.
- Real candidates require structured evidence and verified review before first publication. Existing published records remain compatible. Imports discard asserted review authority and detect duplicate provider/title candidates. Published real provider/title duplicates are rejected by application-level checks. Owner review-state filters and evidence/criteria editors preserve the existing workflow/history form.
- Public HTTPS URL validation rejects credentials, literal/normalized IPs, local/internal hosts and fragments. No URL fetcher or scraper was added; this is input validation, not a guarantee about destination safety.
- Persistent, bounded daily alert jobs with database lease, keyset cursor, checkpoints, retry/failure counters, latest-run status, sanitized logging and 90-day operational checkpoint cleanup. Daily processing uses UTC; follow-up calendar dates use the supplied Passport timezone, otherwise explicitly UTC.
- Approaching deadlines, actual version changes/reopening, expiration and application follow-ups are real persistent in-app events. Atomic dedupe insertion honors tombstones and preserves read state. User preferences remain honored; maximum ten new alerts per account/check. Demand-driven checks remain available.
- Private service endpoint plus authenticated owner batch action and aggregate-only job status. Service access is enabled ONLY behind the existing owner-private Sites access boundary. Disable SCHEDULED_OWNER_PRIVATE before changing that audience; see SCHEDULED_ALERTS.md.
- Recently checked sorting, source-review and owner-saved filters retain URL state, pagination and private ownership. Stale review status becomes visibly “Needs recheck” without claiming a fresh source verification.
- Premium V3 CSS/graphics/assets preserved. No visual library, external image assets, AI API, payment provider, email provider or additional infrastructure introduced.

## Primary-source catalogue (checked 8 October 2026)

| Record | Official source | Captured uncertainty |
|---|---|---|
| YC Winter 2027 Batch | https://www.ycombinator.com/apply | Complete company eligibility and investment terms require portal review. On-time deadline converted from November 2, 8pm Pacific using the named timezone; late applications explicitly remain accepted. |
| Startup School | https://www.startupschool.org/ | Free online startup course. No published dated application window or promised certificate/funding award. Sign-up account acceptance not tested. |
| Clarendon Scholarships | https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants | Course-specific December/January funding deadlines; no universal exact cutoff. Academic guidance is not recorded as a mandatory minimum GPA. No historical stipend figure is presented as a current amount. Graduate course/application requirements require separate checking. |

Evidence is source-information review by the development curation process, not organization endorsement, a human award decision, guaranteed legitimacy or selection. African Union source access was insufficient to substantiate its current opening and therefore no AU listing was seeded.

## Executed checks

Before edits: TypeScript, 47 unit/UI tests, 97 HTTP/API checks, retention and full Worker restart persistence.

After edits: TypeScript and production build passed; 65 unit/UI tests passed; 122 local Worker HTTP/API checks passed. Coverage includes authentication/authorization, account isolation, onboarding/Passport persistence, search/filters/sorting/pagination, details, matching/range/GPA/unknown handling, source/application URL safety, eight fixtures/three real seeds, import validation, first-publication evidence, duplicate rejection, bookmarks/tracker/readiness, notification opt-out/dedupe/read state, expiration/date-only/timezone handling, private caching, rate budgets, review queues, job batching/leases/failure repair/idempotency, retention, rich workspace and daily-job checkpoint persistence across an actual Worker process restart.

Repeated-check tests verify duplicate suppression for the same event, while allowing legitimate pending events after the ten-alert cap. Retention tests inspect the retained dedupe key, rather than assuming total alert count cannot change.

Theme/system, semantic focus/responsive/reduced-motion, SSR UI and contrast tests are automated contracts. They are NOT hydrated browser, rendered viewport, real OAuth, live keyboard/dialog or physical Android/iPhone acceptance. No such acceptance is claimed. Source/application sign-in forms were not submitted.

Client asset measurement: 26 JS files, 610,400 bytes total and 188,095 gzip bytes across all chunks (V3: 601,402 / 185,588); CSS unchanged at 146,541 bytes. These are whole-build asset totals, not per-route downloads or a scale/latency benchmark.

## Publication and scheduling

Native deployment and hosted service verification are performed after this source artifact is prepared; their actual outcomes are reported in the completion response. The daily task must be created only after POST processing and GET readback through unattended service access succeed. An enabled schedule does not prove a future scheduled occurrence. No successful email/push delivery is claimed.

## Partial or deferred scope

- Catalogue is intentionally only three reviewed records; no verified current SIWES/internship, African fellowship or grant was added. Expand primary-source curation next.
- Multiple-round modelling, automatic broken-link checks, automated extraction/feeds, review assignments and database-enforced canonical dedupe remain deferred. Application-level duplicate prechecks have a concurrency race; draft duplication remains deliberately supported.
- Numeric/date/language requirements are optional and inspectable, not a complete universal eligibility language. Country/programme/discipline values use explicit case-insensitive strings; there is no inferred equivalency, qualification verification or GPA conversion.
- Discovery relevance remains coarse SQL ordering, not a probability or exact full-catalogue V3 ranking. Exact match/status filters retain the 1,000-candidate bound. Passport gap counts apply to loaded records, not the entire database.
- Per-account alert sources retain existing bounds: 100 related opportunities, 100 applications, 50 recent changes, 24 recent match candidates. A daily batch checkpoints 25 accounts. Scale testing and larger-catalogue cursors/queues are the next operational work.
- Service writer depends on owner-private platform authorization. Public/shared launch requires narrower service authorization first. Schedule runtime/provider quotas may apply; no new paid third-party dependency was added.
- Browser/device acceptance remains owner-led follow-up; production readiness is not claimed on automated-test evidence alone.

## Recommended next milestone

Broaden the reviewed African/student/technology catalogue with source-specific cycles; add multiple-round and alternate-eligibility rules; strengthen normalized taxonomy and incremental match ranking/alert cursors; harden shared/public service authorization; then complete actual OAuth, desktop/mobile browser, keyboard/dialog and physical-device acceptance before broader access.
