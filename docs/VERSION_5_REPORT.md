# Opportunity Checker V5 — Passport Plus and Prepare to Apply

## Starting state and preservation

Inspected the existing owner-private Site, saved version 6, deployed source `f43bbead1dc74151965c456e68a25a9e71d7e781`, the checkout at `/workspace/sites/opportunity-checker`, actual route handlers, Drizzle schema, migrations, persistence helpers, catalogue initialization, retention and signed service processing. Native Sites confirmed active/published, owner role, exactly one allowed user and no external viewers. A hosted read confirmed all six V4.5 real IDs. Source was reopened from its configured repository before editing.

React/TypeScript/Vinext/Cloudflare Workers/D1/Drizzle/Zod remain. Branding, V3 design, Light/Dark/System, authentication, account isolation, onboarding, matching, real/sample discovery, bookmarks, rounds, tracker, alerts/preferences, signed service/replay protection, rate limits, owner review, imports, evidence and history are preserved. No database reset or schema migration; optional JSON fields extend existing profiles/applications. No dependency, paid AI, storage provider or messaging provider was added. The Site remains owner-private.

## Implemented Passport Plus

Existing academic/personal facts remain in `/passport`: preferred name, residence/nationality, institution, discipline/programme, education/academic level, graduation year, GPA/scale, languages, interests/destinations, skills and preferences. All advanced information stays optional.

`/passport/plus` adds private structured experiences (Project, Training, Internship, Volunteering, Leadership, Research, Achievement), soft skills, certificates (issuer/completion/skill/link/description), six reusable text sections (biography, academic summary, career/research interests, motivation, experience summary), and a document-readiness inventory. Certificates are explicitly self-reported; evidence links are not automatically checked or verified. Technical skills remain in the original matching profile.

Manual Save persists Plus in the same owner-scoped profile record. Core-profile saves preserve Plus atomically. Concurrent/stale Plus saves return 409 rather than overwriting newer text. Experience/certificate/inventory limits are 20/20/40, reusable text 3,000 characters per section, total Plus input 48 KB. No external submission/sharing. Saved Passport text can be appended to a draft only by the learner; customized writing is not silently replaced.

## Application preparation and source handling

`/opportunities/[id]/prepare` extends the existing application, rather than a new tracker. Start preparation keeps the existing stage, personal notes and round. New real applications receive the existing server-owned round snapshot. Each workspace snapshots programme/source/application URLs, review timestamp, source revision, known requirements and their evidence. Older round requirements are marked Needs verification when current source context differs; no current application URL is substituted for an unknown old-round destination. Changed catalogue revisions produce a comparison warning; source requirements are not silently refreshed.

Tasks distinguish Required by source, Recommended, Needs verification and Personal task. Existing reviewed document/eligibility arrays are reused only when their recorded source evidence supports the field and review is Verified. Unreviewed/demo/historical materials remain Needs verification. Missing document/question information stays unknown; no IELTS/transcript/reference requirement is invented globally.

Owners can correct optional structured preparation requirements in the existing opportunity editor: id, label, kind, classification, source URL/date/note, optional profile field, actual question and published word limit. Required claims must reference a recorded evidence entry. Existing version history includes these changes. Imports remove preparation verification authority and still enter review drafts.

Persistent task status, notes and personal target dates support reopening and personal additions. Required labels/provenance are server-owned. Preparation updates sync matching legacy checklist states; tracker edits preserve drafts and pinned rounds. Home/Tracker/details expose preparation summaries and next tasks. Full draft bodies are fetched only in the dedicated private preparation API. Normal catalogue/Tracker queries remove draft bodies and preparation notes within SQL; alert queries omit preparation text and jobs omit Passport Plus, preventing background matching from loading reusable private writing. These remain bounded queries with existing ownership indexes.

## Readiness and writing

Readiness reports the fraction of known source-required items explicitly marked Ready. Unknown, recommended and personal tasks never inflate its denominator or numerator. A profile requirement also needs the actual specified Passport field (GPA requires its scale). No known required items means no percentage. Readiness is self-reported preparation, not document verification, eligibility, fit, submission or an acceptance prediction. Source uncertainty remains visible separately.

Drafts support create/edit/rename, actual question, optional known word limit, manual save/reopen, word count, server revision time, latest three prior text revisions, archive/restore and explicit Passport reuse. Rule-based checks flag missing questions, over-limit text and template placeholders. A writing rubric asks for relevant truthful evidence and the applicant’s own voice. No AI provider reads or evaluates drafts. Each application permits up to 12 drafts, 6,000 characters per draft, 3,000 per question and 180 KB total application JSON. Manual save is explicit; unsaved edits are not durable.

Official source and official application actions remain separate. Opening an external link neither submits an application nor updates tracker status. Submission/stage/date are recorded by the user in the existing tracker.

## Document storage boundary

Uploads are **not enabled**. The inspected manifest has D1 but no R2 binding; there is no tested private blob/download/quarantine/scanning/recovery system. Document inventory stores type, self-reported availability/preparation state, optional expiry, notes and optional opportunity association only. Expired inventory suggestions require review; reuse is user-controlled. No uploaded-file or verified-document claim is made.

Before uploads, the planned boundary requires authenticated owner-scoped metadata plus private R2 objects with random internal keys; server-mediated authorized downloads with no shared/public URLs; per-user quotas and request/file limits; MIME/signature checks for a small PDF/image allowlist; safe normalized names; quarantine and a tested malware-scanning strategy that fails closed; attachment download headers/no-sniff; no document content logs or external AI processing; owner-authorized deletion covering metadata, objects and derived copies; explicit retention; metadata-only audits; tested backup/restore and deleted-data recovery policy. Provider cost, scanner availability and recovery operations must be approved/validated before activation. V5 has implemented inventory persistence and private-data deletion, not those future blob controls.

## Security/privacy

`/api/prepare` checks server identity before private reads/writes, uses only the authenticated user ID, validates strict action/input schemas, same-origin JSON writes, existing read/write budgets, private/no-store and no-sniff responses. Task/source fields cannot be forged through learner writes. Draft IDs are resolved only inside the owner’s application. Application and profile saves use conditional writes so concurrent changes return 409. Errors log only operation/error class/request ID, not draft text or credentials. Event records contain action/opportunity metadata only. Existing private-data deletion removes Plus, preparation/drafts/checklists with profiles/applications; retention does not automatically expire private content. Owner tools receive aggregate operational data, not other learners’ drafts.

## Catalogue

One new source-reviewed real record: AWS Educate, official programme https://aws.amazon.com/education/awseducate/ and current learner terms https://aws.amazon.com/legal/learner-terms-conditions/ . Reviewed 9 October 2026 at 07:33 UTC. Provider-linked registration destination: https://www.awseducate.com/registration/s/registration-detail?language=en_US&promocode=EducateLP . The research renderer showed a loading/CSS error there; no registration was completed. No access restriction was bypassed.

Free online cloud training/labs/badges, not a scholarship, paid internship or guaranteed job. No published closing date is asserted. The terms specify minimum age 18 for Nigerian residents; a residence-specific rule preserves that actual conflict rather than applying the headline “as young as 13” universally. Other country limits and local access stay source-confirmation items.

Catalogue after validated additive seeding: seven genuine source-reviewed programmes (the six preserved V4.5 IDs plus AWS Educate); eight original fictional samples, unchanged and excluded from genuine totals/default recommendations. New insertion is idempotent and never replaces an existing/owner-edited ID. No dedicated current Nigerian undergraduate scholarship, SIWES, paid internship or funded research placement was added; coverage still needs expansion.

## Validation and acceptance

TypeScript, production build, unit/UI and local HTTP/API/restart checks are run against this increment, not assumed from V4.5. Final prepublication results: TypeScript passed; production Worker/client build passed; 106 unit/UI tests passed (89 baseline plus 17 preparation/age/UI checks); 192 local HTTP/API checks passed (152 V4.5 regression plus 40 V5 checks). Retention cleanup and full Worker restart passed for old and new private state, round snapshots, notifications and durable service nonces. A 1,000-record local catalogue test passed stable pagination/exact search/bounded matching: 27.78 ms first page, 25.33 ms second page, 17.9 ms search and 164.21 ms bounded scan. These are local warm-development measurements, not production throughput. Python syntax checks and Git whitespace checks passed. Hosted verification is reported at handoff. Local acceptance uses synthetic dispatch identities only; it is not production OAuth acceptance. It exercises a real persisted Commonwealth record → preparation → task → draft/save/reopen → Passport edit → readiness → official recorded link → tracker stage → isolation, plus malformed input, quotas, provenance, archival, stale/concurrent writes and deletion. Retention and full Worker restart cover Plus, draft/history, tasks/readiness and round snapshots; prior V4.5 regression/security checks remain.

Browser-control capability required by the Sites managed-preview workflow is unavailable. No rendered browser visual, live keyboard/dialog, real OAuth, physical Android or physical iPhone acceptance is claimed. These remain owner-led public-beta blockers. CSS uses existing responsive/theme tokens, native accessible disclosure/form controls, focus states and reduced-motion rules; automated UI checks are not device acceptance.

## Alerts and deployment

Existing daily 07:00 Africa/Lagos task/signing infrastructure is unchanged. Prior hosted manual execution/readback completed with zero accounts; a V4 task occurrence was previously observed, not an unattended signed V4.5/V5 delivery. New scheduled occurrence and genuine user notification delivery remain unverified; email/push inactive. Existing leases/checkpoints/retries/nonce replay protection/preferences/deduplication are preserved and tested in regression coverage.

Deploy only validated pushed source to the same existing owner-private Site. No account, catalogue, application, Passport or notification reset.

## Remaining limitations and recommended V6

Public-beta acceptance still needs real-account sign-in/out, rendered desktop/mobile/keyboard/dialog testing, physical devices, an unattended signed job occurrence and real user alerts. No public launch claim. One application per programme remains; prior preparation requirements cannot be reconstructed without historical source evidence. Draft versions are bounded text history, not collaborative editing. Stale-save recovery asks the user to retain unsaved text and reload; no autosave/cross-device live merge. Source changes are warned about, not automatically reconciled into old checklists. External application portals have not been submitted/tested. Private document uploads and recovery/scanning are deferred. Catalogue and production load coverage remain limited.

V6 should extend the same application record into clearer timelines, tasks/follow-ups, user-entered submission confirmations and progress evidence, with explicit historical-round behavior. Complete the owner-led acceptance and alert observation first; broaden primary-source Nigerian undergraduate/SIWES coverage. Keep paid AI, monetization, NathLab integration and the V14 visual overhaul deferred.
