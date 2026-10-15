# THE BLUES · shared feature register

15 October 2026. Source baselines: NathLab `e3dc76658bf1a2157789d6f197ad46e4534555a4` (47 commits), Opportunity Checker `041b2a37cb684b3cab9b0e5cc987c69507c135e6` (21 commits). Production stays NathLab revision 38 / Opportunity Checker revision 14. Source status is not production acceptance. This register preserves the full existing roadmap inventories and later additions below; it does not replace either product's roadmap or detailed version reports.

**IMPLEMENTED**: source capability exists, real-user acceptance may be pending. **PARTIAL**: some implementation exists with explicit gaps. **PLANNED**: no completed implementation. **BLOCKED**: dependency/approval/access prevents completion. **VERIFIED**: only the named bounded checks actually passed in this change; never whole-product certification. Historical “Completed” statements below are preserved as source descriptions and normalized to IMPLEMENTED, not retroactively certified.

## Existing inventories preserved

NathLab traces: `lib/learning`, `lib/paths`, `lib/labs`, `lib/portfolio`, `lib/billing`, `lib/ai`, `lib/site-config.ts`, learner/owner `app` routes, `FEATURE_ROADMAP.md`, `docs/OWNER-HANDBOOK.md`, V26–V32 and Sprint 1–4 reports. Opportunity Checker traces: `lib/domain.ts`, `lib/store.ts`, `lib/catalogue-*`, `lib/alerts.ts`, `lib/jobs.ts`, `lib/preparation.ts`, `lib/application-command.ts`, `lib/future.ts`, `lib/config.ts`, `app/api/data`, workspace components, README, FEATURE_ROADMAP and V3–V8 reports. These are source inventories, not new live-record inspections. No catalogue freshness or live learner count is claimed.

| ID | Product / feature | Classification | Preserved implementation and gap |
| --- | --- | --- | --- |
| NL-01 | nathlab · Explore / Focus / Primary Skill | IMPLEMENTED | Completed: Skill introductions, one primary selection, dashboard guidance; cross-track exploration preserves focus |
| NL-02 | nathlab · Python | PARTIAL | Completed core; Partial full mastery journey: Start Here + 25 core modules, 83 items, 270 drill cases, 8 Arena challenges/70 cases, module assessments and projects; full manual teaching-quality review remains |
| NL-03 | nathlab · Cybersecurity | PARTIAL | Partial: 16 defensive workshops and 3 fictional investigations; no VM cyber range |
| NL-04 | nathlab · AI | PARTIAL | Partial: 17 workshops, 85 checkpoints, 5 calculators, 9 Python cases, 6 prompt exercises; supplied outputs are not live models |
| NL-05 | nathlab · Web Development | PARTIAL | Partial: 16 workshops, 7 code challenges, real isolated HTML/CSS/JS preview, viewport controls; browser/device acceptance and depth review remain |
| NL-06 | nathlab · UI/UX | PARTIAL | Partial: 16 workshops/cases, component prototypes, contrast, critique, flows and testing plans; no full Figma editor or fabricated research |
| NL-07 | nathlab · Data Analysis / Data Science / Cloud / SQL / GIS | PLANNED | Planned full paths: Introductions/sample discovery only. Do not advertise full authored courses |
| NL-08 | nathlab · New skills | PLANNED | Planned: Expand after validating current learning quality and launch reliability |
| NL-09 | nathlab · Structured learning progression | IMPLEMENTED | Completed: Lesson/practice/checkpoint gates, stable IDs and persisted drafts; actual signed-in production journey remains Blocked for acceptance |
| NL-10 | nathlab · Videos | PARTIAL | Partial framework; Planned production: Hosted/YouTube metadata validation aligned, caption filename fix, workshop placements and transcript readability; 0 published, 30 planned briefs; three original unrecorded pilot scripts; variables has eight original recording scenes, executable demo, measured-caption tooling and release instructions; no recording exists |
| NL-11 | nathlab · Instructional diagrams | PARTIAL | Partial: 19 supported teaching placements: five original diagrams plus 14 topic-specific SVG diagrams and explanations; learner/owner integration, phone-accessible scrollable SVGs and text alternatives; full coverage and real-device acceptance remain incomplete |
| NL-12 | nathlab · Coding/playgrounds/labs | PARTIAL | Partial: Real local Pyodide practice, sandboxed browser preview, deterministic defensive/AI/design labs; local Python is not a secure high-stakes assessment runner |
| NL-13 | nathlab · Projects / evidence / review | IMPLEMENTED | Completed foundation: Private drafts, immutable submissions, review criteria, owner feedback and revision workflow; human review capacity must be planned |
| NL-14 | nathlab · Private portfolio / career preparation | PARTIAL | Partial: Reviewed-evidence summaries and manual LinkedIn-ready copies; edited descriptions session-only |
| NL-15 | nathlab · Public portfolio publishing | PLANNED | Planned: Consent-based snapshots, selective fields, revocable links and private default still required |
| NL-16 | nathlab · Certificates / verification | PLANNED | Planned: No issuing registry or public verification endpoint. Never label lesson visits as credentials |
| NL-17 | nathlab · Nath AI | PARTIAL | Partial; live provider Blocked: Context resources, teaching modes, hints, privacy, retention, limits and usage foundations; provider inactive, no live model claims; private-history retry and bounded requests preserve typed questions |
| NL-18 | nathlab · XP / streaks / goals / motivation | IMPLEMENTED | Completed: Recorded meaningful activities, idempotent rewards, timezone-sensitive streaks, dismissible encouragement |
| NL-19 | nathlab · Friendly reminders | PARTIAL | Partial: On-site notices/updates exist; automated learning reminders and mobile push remain Planned |
| NL-20 | nathlab · Leaderboard | PARTIAL | Partial: Owner-only rankings, public disabled, minimum 500 reported; manual public-enable toggle/public route not implemented |
| NL-21 | nathlab · Profile / avatars / themes | IMPLEMENTED | Completed foundation: Profile preferences and code-rendered character choices; original supplied avatar references Blocked because assets are missing |
| NL-22 | nathlab · LinkedIn | PARTIAL | Partial: Private validated profile URL + manual project preparation; no OAuth, auto-posting or credential synchronization |
| NL-23 | nathlab · Newsletter | PARTIAL | Partial: Consent/subscription records and owner counts; email delivery is not connected |
| NL-24 | nathlab · Owner Preview | IMPLEMENTED | Completed bounded sprint; authenticated browser acceptance Blocked: Server-authorized inventory for five authored paths, ten introductions, nine labs, Python Arena, assessments/project briefs and honest media status; local-only hints and no learning-state writes in isolated tests |
| NL-25 | nathlab · Owner analytics | PARTIAL | Partial: Real recorded counts, consented activity, paths, projects, feedback, billing/tutor foundations; no invented revenue, retention or conversions |
| NL-26 | nathlab · Sponsorships / partnerships | PARTIAL | Partial: Enquiry information and private owner queue; no funded-cohort allocation, scholarship administration, donation processing or existing-partner claims |
| NL-27 | nathlab · Free/Pro | PARTIAL | Partial: Server entitlement rules, open-beta protection, administrative grants, subscription-state foundations; billing remains disabled |
| NL-28 | nathlab · Focus Pro proposal | PARTIAL | Partial, source draft: ₦2,250/month = 225,000 kobo, Recommended for deeper study, not on sale; annual/international prices unset; stored owner configuration not overwritten |
| NL-29 | nathlab · Payments | BLOCKED | Blocked: Disabled provider and checkout/webhooks; verification/HMAC/ledger primitives tested. Merchant eligibility, approved credentials, concrete adapter, sandbox acceptance, reconciliation/cancellation/refund testing and explicit live approval remain |
| NL-30 | nathlab · Public contact identity | IMPLEMENTED | Completed source; not deployed: General `thebluesinternational@gmail.com`, support `thebluessupport@gmail.com`, centralized reusable contact links; no mail delivery service activated |
| NL-31 | nathlab · Owner authorization | IMPLEMENTED | Preserved: Private `ajibolaseyi.62@gmail.com` remains server owner policy; public contact changes must never broaden authorization |
| NL-32 | nathlab · Multilingual interface / Yoruba | PLANNED | Planned: No reviewed whole-interface translations, locale routing or complete multilingual curriculum; use message catalogues and human review before paid translation |
| NL-33 | nathlab · Future mobile apps | PLANNED | Planned clients: Existing versioned backend/account data can be reused; no native Android/iOS app delivered |
| NL-34 | nathlab · Opportunity Checker | PARTIAL | Partial: Optional configured data-free referral and preparation guidance; no account matching, shared login, private-data transfer or outcome guarantee |
| NL-35 | nathlab · Registration / onboarding | PARTIAL | Partial verified; acceptance Blocked: Revision 38 buttons and OAuth entry visually checked; isolated routing/profile tests pass. Real sign-up, consent, return callback, save/focus/resume on authorized accounts still needed |
| NL-36 | nathlab · Mobile/accessibility | PARTIAL | Partial: Responsive code, shared modal Python menu, skip targets/single main landmarks, coarse-pointer button sizing, phone code-input safeguards and labelled diagram scrollers; physical-device, full keyboard/screen-reader and low-bandwidth acceptance remain |
| NL-37 | nathlab · Legal / privacy / data rights | PARTIAL | Partial: Accurate beta data notice, contact fallback, private evidence disclosures; final Terms, retention policy, verified export/deletion process, jurisdiction/eligibility review remain |
| NL-38 | nathlab · Backups / recovery | PARTIAL | Partial source; data recovery Blocked: Persistent Sites Git source and validated code export. No verified production D1 export or restore; source is not learner-data backup |
| NL-39 | nathlab · Monitoring / operations | PARTIAL | Partial: Application error handling and owner overview; complete alerting, incident procedure and recovery drills not verified |
| NL-40 | nathlab · Branding | IMPLEMENTED | Completed configurable foundation: Temporary platform branding and THE BLUES attribution; final name/logo approval, domain/trademark checks Planned; Nath AI unchanged |
| OC-01 | opportunity-checker · Scholarships, grants, internships, SIWES, traineeships, training, research | IMPLEMENTED | Extensible categories, source-reviewed catalogue and separate fictional fixtures implemented: Current accepting windows, Nigerian student coverage and catalogue freshness; Seplat SIWES remains unpublished pending official current-window evidence |
| OC-02 | opportunity-checker · Search, category, geography, funding, deadline, saved and review filters | IMPLEMENTED | Implemented with pagination and URL state: Signed-in browser and mobile filter journey, search relevance with growing real catalogue |
| OC-03 | opportunity-checker · Explainable matching and Passport Plus | IMPLEMENTED | Deterministic rules and optional profile fields implemented; missing fields and preferences separate: Two-account production acceptance and source-specific rule review; no guaranteed eligibility |
| OC-04 | opportunity-checker · Source, application links, rounds, expiry, deduplication | IMPLEMENTED | Evidence, admin review, link checks and historical rounds implemented: Recheck links and deadlines against official sources; a reachable programme page does not prove the round is open |
| OC-05 | opportunity-checker · Bookmarks, preparation, drafts and application command center | IMPLEMENTED | Private D1-backed code and local persistence tests implemented: Real signed-in journey across refresh/logout; opening an application link does not submit it |
| OC-06 | opportunity-checker · In-app alerts, preferences, deadline and job checkpoints | IMPLEMENTED | Persistent processor, deduplication and signed service boundary implemented: Observe genuine per-user notification creation/readback; email and push inactive |
| OC-07 | opportunity-checker · Owner review, import, source evidence, audit and aggregate operations | IMPLEMENTED | Server-side admin boundaries and review workflow implemented: Authorized owner browser acceptance, stale-source operations and live job monitoring |
| OC-08 | opportunity-checker · Landing, onboarding, dashboard, themes and responsive UI | IMPLEMENTED | Implemented: OAuth, physical mobile, keyboard/dialog and screen-reader acceptance |
| OC-09 | opportunity-checker · NathLab connection | PARTIAL | Optional configurable outbound learning referrals only: Verify destinations periodically; no account linking, skill sync or Passport transfer |
| OC-10 | opportunity-checker · Partners/sponsors | PARTIAL | Honest public enquiry entry point proposed in source: No partner marketplace or verified partnerships; inbox workflow acceptance |
| OC-11 | opportunity-checker · Privacy, Terms, support | PARTIAL | Internal drafts plus public contact addresses in source: Legal/controller review, publish approved notices, test inbox routing and privacy requests |
| OC-12 | opportunity-checker · Production recovery | PARTIAL | Source preserved in Sites repository; D1 binding observed: Full restricted D1 export, Time Travel check and isolated restore blocked on hosting permissions |

## Reconciled additions and explicit future subfeatures

| ID | Product / feature | Classification | Evidence and remaining boundary |
| --- | --- | --- | --- |
| BILL-01 | NathLab owner-confirmed ₦2,250 monthly price | VERIFIED | 225000 integer kobo fallback and monthly display checked; annual/USD unset. Previously saved owner prices preserved; actual production saved config not read or changed. Production source fallback remains unset. |
| BILL-02 | Configurable introductory trial, 7 days / later 30 | PARTIAL | Owner draft configuration and compatible default implemented; validated 1–30 days. Issuance route always disabled; no production trial created. |
| BILL-03 | One-use trial eligibility and audit | VERIFIED | Internal test-only ledger uses registered account, stable unique event, no prior subscription and atomic event/subscription/audit batch. Expiry, subscription deletion, duration changes and eight racing requests cannot reissue a claim in isolated D1. Cross-account farming/identity recycling is not solved. |
| BILL-04 | Real trial entitlement | BLOCKED | Test records cannot unlock live access. Approved activation path, secure eligibility, identity-retention policy, staging and authenticated acceptance remain. |
| BILL-05 | Verified provider subscription lifecycle | PARTIAL | State/reducer, HMAC, expected payment fields and test ledger exist; malformed expiry/event time now fails closed. Checkout/webhooks remain 503. No merchant adapter or provider sandbox payment was tested. |
| BILL-06 | Hosted payment authorization, renewal and cancellation | BLOCKED | Recommend separate opt-in after card-free non-renewing trial; real provider cancellation/reconciliation/refund flow and disclosures require sandbox acceptance and approval. No live charge or provider call made. |
| BILL-07 | Permanent Free and retained progress | VERIFIED | Existing Free minima, grandfathering/started work, forged Pro denial and billing isolation pass V27 regression. No data migration. Full signed-in browser journey remains blocked. |
| BILL-08 | Discounts / sponsored seats / scholarships | PLANNED | Existing owner grants are separate, auditable access; not payments, promotional discounts, funded allocations or scholarship awards. |
| BILL-09 | Trial AI costs | VERIFIED | Actual daily/monthly allowance remains zero and no provider activates; trial draft cannot increase spend. |
| LINK-01 | Optional independent account linking | PARTIAL | Disabled shared schemas, explicit separate subjects and context binding; no OAuth bridge, identity transport or consent store. Never match emails. |
| LINK-02 | Selective reviewed evidence / Passport display | PARTIAL | Strict pure preview selects skills and reviewed-project summaries only; no real Passport import UI or data exchange. Private fields rejected. |
| LINK-03 | Verified certificates | BLOCKED | Certificate registry absent; prototype rejects nonempty certificate payloads. |
| LINK-04 | Shared-skill scholarship/internship recommendations | PARTIAL | Pure synthetic helper excludes fictional, unpublished, unverified, closed and unrelated records; no actual user recommendations, matching imports or alerts wired. |
| LINK-05 | Disconnect / revoke / audit | PARTIAL | Pure revisioned revoke model clears selections, rejects old snapshots and is idempotent; durable revocation propagation, token invalidation, cache purge and operator audit storage remain blocked. |
| LINK-06 | No default sharing / isolation | VERIFIED | Strict field selection, separate subject checks, expiry and revoked snapshots covered by synthetic negative tests in both apps. Service signatures, real OAuth and browser acceptance remain unverified. |
| OC-F01 | Email / push / SMS delivery | PLANNED | In-app notifications exist; no external delivery activated. |
| OC-F02 | Secure document uploads / vault | BLOCKED | Flag off, no private R2/upload/scanning/deletion design; readiness checklists are not document verification. |
| OC-F03 | AI application assistant | PLANNED | Provider interface only; deterministic preparation is preserved, no paid model enabled. |
| OC-F04 | Opportunity Checker paid productivity / institution plans | PLANNED | Entitlement interface only; payments flag remains false, no price invented. |
| OC-F05 | Partner submissions, sponsorship marketplace | PLANNED | Enquiry entry is not a partner agreement or owner-reviewed marketplace. |
| OC-F06 | Catalogue SIWES / internships and listing verification | PARTIAL | Existing official-source review queues and historic rounds preserved. No fresh live vacancy or accepting window asserted in this task. |
| OC-F07 | Scheduler and signed service jobs | IMPLEMENTED | Supported source contract, signed service boundary and checkpoints exist; unattended delivery/monitoring and production scheduling not accepted here. |
| OC-F08 | Learning referrals | IMPLEMENTED | Existing no-data NathLab pathway links preserved; account-linking flag is separate from outbound ecosystem links. |

No feature is deleted, hidden, replaced or marked VERIFIED because of a roadmap statement alone. Nath AI, every existing pathway/playground/project/portfolio, future credentials, permanent Free, proposed premium, sponsorships, reminders, XP/streaks/motivation, owner-only tools, consent newsletters/LinkedIn, Yoruba/multilingual and mobile vision all remain tracked above. Opportunity discovery, alerts, verification, Passport/eligibility, dates/rounds, saved opportunities and application preparation/tracking remain independent and intact.

## Acceptance still required

Use each existing owner recovery/acceptance runbook. Isolated authenticated staging, true two-account OAuth/browser/device acceptance, recoverable D1 backup/isolated restore, privacy/legal decisions, production service identity and provider sandbox approval are unresolved. Automated synthetic checks do not certify these gates. No deployment, billing activation, paid service, migration or production-data write is included.
