# Opportunity Checker V6 — Application Command Center

## Starting production state

Native Sites inspection on 11 October 2026 showed the existing project active and published at `https://opportunity-checker.prof-nath.chatgpt.site`, version 7, source commit `9d894d86d397b31c104f55f7fe0a89848ba90d2d`. Access was custom owner-only: one allowed owner and no external viewers. The source helper reopened the configured repository at that exact commit. Hosting binds D1 as `DB` and has no R2 binding. The current schema, original migrations, `/api/data`, `/api/prepare`, V5 Passport Plus, preparation tasks/drafts, round snapshots, source evidence and tracker UI were inspected. No production database query copied private user content into this work environment.

## Implemented

- Existing stage values remain valid. Additive choices include Submitted, Under review, Interview / assessment, Offer received and Closed / expired. The user changes a stage manually; external links never alter it.
- The same owner-scoped application JSON now holds a bounded activity history of up to 40 changes: creation, stage, follow-up, dates, next action, checklist and note/link update metadata. Note bodies, draft text and personal URLs are excluded from history. Existing records acquire history on their next tracker save; earlier changes are not reconstructed.
- Tracker updates can send the last seen `updatedAt`. The server rejects a stale tab with HTTP 409, validates input, retains server-owned activity and pinned application round, and uses the existing conditional write. Existing clients without this optional field remain compatible.
- Application cards rank overdue user-targeted preparation tasks, user follow-ups and recorded closing rounds, with explicit source/round context. Due dates use the user's configured IANA time zone or UTC default. Home's Next Best Action and radar now surface due follow-up/preparation work. Finished stages do not create pending-action prompts.
- The tracker shows activity history, source type, review state, last check date, recorded round, preparation progress and links to the V5 preparation workspace and detailed source evidence. It explains that readiness is self-reported and links do not submit an application. The preparation checklist remains in the existing application record; historical tracker checklist state is retained.
- API catalogue/tracker response still omits full draft bodies and preparation notes. Only a bounded summary of overdue tasks is added. Full drafts remain in the authenticated preparation route. Server authorization, private caching, signing, rate limits, preferences, notification records and admin protections remain in place.
- The V5 real catalogue remains seven source-reviewed records. Eight fictional demonstrations remain marked as such. No new opportunity, deadline, funding, eligibility claim or live application link was inserted. No migration or data reset; no file upload, paid service, payment change or NathLab connection.

## Validation

- TypeScript passed; production Vinext Worker/client build passed.
- Unit/UI suite passed. It now contains 111 declared `test(...)` cases across eight files, including V6 activity privacy, ordering, time zone and student-versus-graduate examples.
- Local Worker integration suite passed 211 HTTP/API checks (152 prior V4.5 checks, 40 V5 checks, 19 V6 checks). V6 exercised real stored Commonwealth listing, Passport, bookmark, preparation, stage and follow-up, activity, ownership, malformed injection, stale save, required source context and overdue task summary. Test identity headers were used only against an isolated local Worker, never production.
- Retention cleanup, a full Worker restart, Passport Plus, drafts, pinned round, stage, notes, activity history, follow-up, due tasks and job checkpoint persisted. A synthetic 1,000-record local catalogue run checked pagination/search/bounded matching. Local warm timings are not production measurements.
- Hosted checks and native deployment status: reported separately after deployment. Browser visual, real OAuth sign-in/out, keyboard/dialog, physical Android/iPhone and delivered user notifications were not completed in this implementation run.

## Limits and next steps

One application remains associated with one programme, with the original round snapshot pinned. Activity history begins with V6 saves; it does not backfill prior actions and keeps 40 recent entries. The user must manually set Submitted or another outcome after acting at the provider site. Personal dates appear inside the app; this change does not add email or push delivery. The daily signed in-app processor is unchanged; a successful manual batch does not prove unattended user delivery. The real catalogue is still too small for broad Nigerian SIWES, undergraduate internship and funded research coverage. Source review is a recorded check, not a guarantee of ongoing availability.

Next: owner-led real OAuth and responsive acceptance, observation of an unattended signed run with a genuine notification, additional primary-source catalogue curation, and only then controlled public-beta evaluation. Any NathLab relationship requires an explicit opt-in consent and separate authorization design; none is active.
