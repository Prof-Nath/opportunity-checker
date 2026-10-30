# Opportunity Checker continuation audit — 30 October 2026

**Scope:** read-only source/repository audit and public primary-source recheck. This document does not authorize deployment, public access, tester invitations, hosted database writes, or production changes.

## Repository checkpoint

- Private repository: https://github.com/Prof-Nath/opportunity-checker
- Default branch `main`: latest observed commit `ec38ba0ad93869d474853375b3518e36d12f0071`.
- Continuation branch: `work/final-beta-readiness-20261020`.
- Latest application-code checkpoint: `7ca9346ff82fafda16c4d0449f724a6e6fa5dc3b` (21 October); the 30 October audit additions are documentation-only and do not change application code.
- The separate release branch remains at `1ac2d9ec9625b1a273f5f245c9f9a158915d4980`; the separate rebrand branch remains at `76e51b016e52a599035c3d0634689b0921b31ef7`.
- No open pull request was returned by repository search. No GitHub commit status entries or PR-triggered workflow runs were returned for the audited application-code checkpoint. This is not evidence of a passing current CI run.
- No local checkout/worktree was available in this audit, so uncommitted local changes cannot be reported.

## Preservation and deployment boundary

The application architecture remains React, TypeScript, Vinext/Vite, Cloudflare Workers, D1, Drizzle and Zod. Existing account identities, routes, opportunity IDs, migrations, profile/application data and the eight fictional samples are preserved by additive initialization and owner-scoped operations.

The latest handoff documents production owner-private revision 14 and private staging V3 (source `c08d45b1a6d2ee1ab5f1a84afa343f2877a41e01`). The readiness branch is not deployed. These hosting facts were last documented on 21 October and were not independently re-read from the hosting control plane on 30 October. No deployment, staging mutation, production mutation, migration or access-policy change was made during this audit.

## Existing implementation and recorded tests

Existing source includes discovery/search/filter/pagination/detail, explicit real/demo/review catalogue states, deterministic eligibility matching, Passport, saved opportunities, preparation drafts/readiness, application tracking, owner catalogue review/import/history, private export/deletion, in-app alerts and signed alert processing.

The 20 October discovery repair addressed the previously reported empty Discover view, apparently inert cards and inaccessible application path. The source now renders Discover/detail data in the initial server response, uses native detail/navigation links, preserves the independent Save action, and resets conflicting quick-filter state. The emergency acceptance note records local Worker/API/HTML checks for 11 real-source rows and eight fictional samples.

The 20 October handoff records:
- TypeScript and production build passed.
- 128 unit tests passed.
- 235 synthetic local HTTP/API checks passed.
- Lint exited 0 with 15 warnings and no errors.
- Production-dependency audit reported zero high/critical findings, one low and two moderate.
- A synthetic local SQLite backup/restore passed integrity and row-count checks.

These are historical recorded results, not tests rerun on 30 October. Hosted authenticated browser acceptance, real OAuth, physical-device testing and accessibility acceptance remain unverified. The two newly added focused HTTP scripts should be checked for inclusion in the standard test runner before relying on their standalone assertions as part of the 235-check total.

## Catalogue review — public primary-source recheck on 30 October

The last documented hosted staging inventory (21 October) was 22 rows: 11 published real-source entries, eight explicitly fictional demonstrations and three unpublished review drafts. This inventory was not re-read from hosted D1 on 30 October.

| Record | Current source finding | Catalogue treatment |
|---|---|---|
| Y Combinator Winter 2027 | Official page still accepts applications. On-time cutoff: 2 November 2026, 8 p.m. Pacific; late applications are still considered, without a promised response date. Batch is January–March 2027 in San Francisco. | Keep as a current real opportunity; show the on-time cutoff and late-application qualification prominently. Do not imply founder eligibility or investment terms are fully established. |
| YC Startup School | Official FAQ says the course is free and for early-stage founders, side-project builders and people exploring startups. | Keep as free training, not a scholarship, cash grant or promised certification. No dated closing date established. |
| Oxford Clarendon | Official applicant page confirms worldwide eligibility for new Master’s/DPhil applicants and automatic consideration by the relevant course-specific December/January deadline. | Keep, but do not invent a universal deadline. Require the selected course's exact deadline and admission requirements. |
| African Union Internship vacancy 1506 | Official vacancy still shows an end date of 31 December 2026 and Ethiopia. It requires AU-member-state citizenship, age no more than 32, and final-year Bachelor’s or completed Bachelor’s/graduate qualification; another full-time final-year-student clause conflicts with the graduate option. The internship is unpaid and AU disclaims financial responsibility for travel, accommodation, living costs and insurance. | Keep only with a visible eligibility-conflict warning and unpaid/self-funded cost disclosure. Do not promise eligibility; seek AU clarification. |
| The Pollination Project seed funding | Official application page confirms worldwide individuals/groups/nonprofits, volunteer-led charitable work, project/organization budget limits, English-only applications and rolling review with a brief year-end closure. International applicants need a referee contact. | Keep as project seed funding, not personal scholarship money. Recheck current grant amount and payment method against the current guidelines before asserting either. |
| Commonwealth Master’s 2027/28 | CSC official page now explicitly says applications are closed; deadline was 20 October 2026 at 16:00 BST. | Mark Expired/Closed and remove from accepting-opportunities filters. Retain only as historical reference if useful. |
| AWS Educate | Official programme page describes free self-paced cloud training/labs and no credit card. Learner terms impose country-specific age rules; Nigeria is in the Africa group with minimum age 18. | Keep as free training, not funding. Display the Nigeria-specific age rule; do not repeat the generic age-13 headline as if it applied in Nigeria. |
| Cisco Introduction to Cybersecurity | Official course page/search metadata describes a free, self-paced introductory course. | Keep as training only; no stipend or employment claim. Provider enrolment was not completed. |
| Cisco Python Essentials 1 | Official course catalogue describes a free, self-paced beginner course of 30 hours. | Keep as training only; no stipend or employment claim. Provider enrolment was not completed. |
| Seplat/NNPC JV Undergraduate Scholarship 2026 | Official 2026 announcement remains historical; its 2026 application round closed in March. | Keep clearly Historical/Expired, with no current application link or inferred new round. |
| MTN Foundation STEM Scholarship 2026 | Official programme page still describes the 2026 edition, but the official application form explicitly says “Submission is closed.” | Keep clearly Historical/Expired; do not treat the programme page's Apply link as proof that submissions are open. |

Three existing review drafts remain unpublished: Microsoft Nigeria university interns (no current vacancy verified), 3MTT DeepTech_Ready (current cohort acceptance not established), and Seplat undergraduate internship (current form acceptance not established). Do not publish them until a current official application window is verified. Do not convert any fictional sample into a real listing.

Primary sources checked:
- https://www.ycombinator.com/apply
- https://www.startupschool.org/faq
- https://www.ox.ac.uk/admissions/graduate/fees-and-funding/funding/clarendon/applicants
- https://jobs.au.int/job/Internship-Program/1506-en_US/
- https://thepollinationproject.org/apply/
- https://cscuk.fcdo.gov.uk/scholarships/commonwealth-masters-scholarships/
- https://aws.amazon.com/education/awseducate/
- https://aws.amazon.com/legal/learner-terms-conditions/
- https://www.netacad.com/courses/introduction-to-cybersecurity
- https://www.netacad.com/courses/python-essentials-1
- https://www.seplatenergy.com/news-insights/news/nnpcseplat-jv-national-undergraduate-scholarship-2026/
- https://www.mtn.ng/scholarships/
- https://apps.mtn.ng/scholarships/form

No hosted catalogue record or publication state was changed by this public-source recheck.

## Security gate — patch is now eligible; implementation and validation remain pending

The readiness branch pins `next@16.3.8`, `react@19.2.6`, `react-dom@19.2.6`, `react-server-dom-webpack@19.2.6`, and `eslint-config-next@16.3.4`; `sharp@0.35.5` remains an existing workspace override. The repository's `pnpm-workspace.yaml` enforces `minimumReleaseAge: 10080` minutes (7 days) and `minimumReleaseAgeIgnoreMissingTime: false`.

The October 14 Next.js security update requires a patched Next 16 release (16.4.1 or later); the React Server Components advisory lists 19.2.9 as the patched React 19.2 release. As of 30 October, the conservative policy-compliant target is `next@16.4.2`, `eslint-config-next@16.4.2`, `react@19.2.9`, `react-dom@19.2.9`, and `react-server-dom-webpack@19.2.9`: Next 16.4.2 was published 15 October and the React 19.2.9 patch was released 14 October, both older than the seven-day threshold. Next 16.4.3 (23 October) is newer but has not yet satisfied the full seven-day window at the 30 October audit time; do not select it until registry metadata confirms maturity. This is a recommended target set, not a tested compatibility result. Preserve the minimum-age policy and do not bypass it.

Implementation still requires a runnable isolated checkout to update `package.json`, regenerate `pnpm-lock.yaml` with pnpm 11.25.0 under the existing policy, inspect the resolved dependency graph, and run the full suite. The exact `react-server-dom-webpack` peer graph and Vinext/Vite RSC integration must be validated before accepting the update. After the policy-compliant upgrade, rerun install, typecheck, build, unit tests, complete HTTP/restart tests, lint, production audit and full dependency audit.

References:
- https://nextjs.org/blog/nextjs-security-update-october-14-2026
- https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3
- https://github.com/react/react/releases
- https://www.npmjs.com/package/next?activeTab=versions
- https://www.npmjs.com/package/eslint-config-next?activeTab=versions

## Alerts and 07:00 Lagos schedule — currently not operational

The source has a signed `/api/scheduled-alerts` endpoint, HMAC-SHA256 authentication, one-use nonce replay protection, a two-minute D1 lease, daily checkpoints, bounded batches of 25 accounts and idempotent notification keys. Existing tests exercise batch processing, account preferences, failure recovery and restart persistence.

The linked recurring “Opportunity Checker daily in-app alerts” task is currently disabled. Its last recorded run was 15 October 2026 and failed after retries with “Operation not permitted”; the recorded action paused the task because access to the Site alert endpoint was unavailable. The earlier 9 October successful observation was a V4 run with zero accounts, not proof of an unattended V4.5 signed run or user-visible delivery. No current scheduled processing or notification delivery is verified.

Do not re-enable the task until the native Site service access is restored, the exact current Site URL and owner-private access are confirmed, and a signed POST plus fresh signed GET readback succeeds. Keep credentials out of source, task text, logs and client code. In-app notification processing is distinct from email/push delivery; neither email nor push is enabled.

## Backup and recovery gate — blocked

The repository contains `scripts/verify-local-d1-recovery.py`, which proves only that one disposable local Wrangler SQLite database can be copied/restored, checked with SQLite integrity validation and compared for table row counts. The recorded local test covered 14 tables and synthetic records.

There is no verified hosted staging D1 export, isolated remote restore, hosted recovery point, restore duration, or operator-approved hosted recovery runbook. A source rollback does not roll back D1. Obtain scoped staging-only Cloudflare access, export staging schema and data to encrypted restricted storage, restore into a newly created isolated D1 using synthetic-only data, compare all table counts/schema and run account-isolation journeys. Never copy production identities/data into staging and never test restore over production or the existing staging database.

## Remaining launch blockers

1. Upgrade Next/React Server Components to policy-compliant patched versions; regenerate lockfile and rerun the complete test/security suite.
2. Obtain and prove a hosted staging D1 backup plus isolated restore.
3. Restore unattended service access and prove the signed daily alert processor with POST/GET readback; verify a real notification record separately from user delivery.
4. Re-read hosted staging inventory and confirm the 11/8/3 split; apply current official-source evidence and visibly close expired rounds. The current 30 October web recheck has not been written into hosted D1.
5. Confirm the AU eligibility conflict with the provider or downgrade the listing's review confidence.
6. Perform authenticated owner browser acceptance on the exact candidate: Discover → detail → Save → Passport → Prepare → external application destination → Tracker, including clearing filters; test desktop, mobile, keyboard and screen reader basics.
7. Confirm real OAuth sign-in/sign-out and the Sites identity boundary on the exact candidate.
8. Complete owner and Nigerian counsel review of the privacy/terms/support drafts, retention and rights-request operations.
9. Confirm staging remains owner-only, then invite disposable testers individually only after all blockers pass. Production revision 14 remains untouched until separate explicit approval.

## Changes made in this audit

- No application code, dependencies, migrations, hosted catalogue rows, secrets, schedules, access policies or deployments were changed.
- This document records the remote repository checkpoint, current public-source findings and outstanding acceptance gates only.
- No tests are claimed as newly executed on 30 October. The 20/21 October test results above are historical recorded evidence.


## Continuation update — security remediation unblocked by package maturity (30 October 2026)

A follow-up registry/release check confirms that the seven-day dependency age policy no longer blocks the conservative patch set. Next.js 16.4.2 was published on 15 October; React 19.2.9 was released on 14 October. Recommended target pins are therefore Next 16.4.2, eslint-config-next 16.4.2, React 19.2.9, React DOM 19.2.9 and react-server-dom-webpack 19.2.9. Next 16.4.3 (23 October) has not yet been proven to meet the full 10,080-minute window at the audit time, so it is not the selected target.

The official React advisory classifies the RSC issue as critical (CVSS 9.5) and explicitly lists 19.2.9 as patched. Next.js 16.4.1 is the first 16.x patch release containing fixes for two critical RCE advisories and a high-severity App Router Server Actions DoS issue; 16.4.2 is a subsequent stable patch release. Sources: https://github.com/react/react/security/advisories/GHSA-xqc2-xf4c-x3h3 ; https://github.com/react/react/security/advisories/GHSA-h3gv-c5rc-p453 ; https://github.com/vercel/next.js/releases

A tracked implementation issue was opened: https://github.com/Prof-Nath/opportunity-checker/issues/1. It specifies the exact target pins, the no-policy-bypass requirement, lockfile regeneration through pnpm 11.25.0, peer-graph checks, full test matrix and a draft-PR acceptance path. No source dependency or lockfile was changed in this follow-up because no runnable checkout/package manager was available in the current execution environment. This is an access/tooling limitation, not a technical incompatibility finding.

**Next action:** execute issue #1 in a disposable local checkout of this branch, regenerate the lockfile with the pinned package manager and unchanged release-age policy, then run the full acceptance matrix. Do not merge or deploy until the exact test evidence is recorded.
