# Final beta technical handoff — 20 October 2026

**Status: owner review candidate, not invited-beta launch authorization.** This branch is based on the owner-accepted functional repair at `1ac2d9ec9625b1a273f5f245c9f9a158915d4980`. The separate rebrand branch `work/rebrand-preparation-20261020` at `76e51b016e52a599035c3d0634689b0921b31ef7` is untouched. Joblarship is not an approved name.

## Actual changes

- Private beta HTML metadata now requests no indexing, following or archiving. The Sites access gate remains the primary access control; robots metadata is not authentication.
- The existing privacy settings panel now gives the configured support address for access, correction, large export, deletion help and abuse reports, while advising users not to email sensitive documents.
- Pinned Next.js moved from 16.3.4 to 16.3.8. Transitive sharp, browserslist and source-map-js are pinned to patched versions through the workspace policy and lockfile. The 16.4.1 attempt was rejected by the repository's minimum-release-age policy; that guardrail was not bypassed. No identity provider, database schema, catalogue record, feature flag or sharing state changed.

## Baseline and evidence

- Private staging remains version 3 at `https://opportunity-checker-private-staging.prof-nath.chatgpt.site/`, deployed from Sites source `c08d45b1a6d2ee1ab5f1a84afa343f2877a41e01`. Production remains owner-private revision 14. This GitHub branch is **not deployed**.
- Sites access is `custom`: one allowed owner, zero external visitors and zero groups. The owner may separately invite external viewers; no invitation was sent or public registration opened. Access-denied behavior is supplied by the Sites access gate, not this application.
- Read-only hosted staging D1 inventory: 22 opportunity rows, comprising 11 published real-source entries, 8 separately marked fictional demonstrations and 3 unpublished review drafts. No production or staging records were modified. The published historical MTN and Seplat records retain expired workflow labels.
- The recorded Commonwealth Master's 2027/28 cutoff is 20 October 2026 at 15:00 UTC, confirmed by the CSC official page. It is now past and must display closed rather than accepting. The Y Combinator on-time cutoff in the record (3 November at 04:00 UTC) matches the official 2 November 8 p.m. Pacific notice; YC says late applications may still be considered. AU's official programme page and recruitment listing were checked. The other catalogue records were not all revalidated against live providers in this sprint; source review timestamps must not be interpreted as fresh acceptance.
- Existing routes scope private reads/writes to server identity: profile, saves, applications, Passport Plus, preparation drafts, notification preferences and export. Admin actions check the server-side email allowlist; JSON mutations require same-origin requests and size limits; structured error logs omit private payloads. The code review found no demonstrated cross-account authorization defect. It is not a penetration test of hosted identity dispatch.
- `pnpm typecheck` and `pnpm build` passed with the patched lockfile. `pnpm test` passed 128/128. Full `pnpm test:http` passed 235 checks, zero failures after applying local migrations to a **synthetic local D1**. The suite includes two-account read/write isolation, admin denials, CSRF/origin negatives, input limits, export/deletion, Passport, preparation, tracker, notification preferences, alerts, deadline/follow-up persistence and Worker restart recovery.
- `pnpm lint` exited 0 with 15 warnings before the dependency patch, zero errors. No post-patch lint rerun was needed for the dependency-only change. `pnpm audit --prod --audit-level high` now exits 0: zero high/critical findings, with one low and two moderate reported. A full dev-dependency audit and threat model are still separate work.
- A local synthetic SQLite D1 backup was copied to an isolated disposable file and restored again: `PRAGMA integrity_check` returned `ok`; 14 tables; restored counts included 31 synthetic opportunity rows, 8 synthetic profiles, 5 saves, 7 applications and 15 notifications. These counts are local test fixtures, **not hosted data**.

## Release blockers

1. **Hosted D1 backup and restore — BLOCKED.** The available Sites connector permits schema/table reads but exposes no hosted D1 export, backup or restore operation. A local migration/SQLite copy does not verify a hosted recovery point. The owner or hosting operator needs an access-controlled staging backup, an isolated fresh-storage restore using only authorized synthetic data, verified schema/counts, restore timing, ownership, encryption and retention. Never copy production identities or data into staging.
2. **Hosted candidate acceptance — BLOCKED.** Owner accepted staging V3's functional experience, but the security-patched branch is not deployed. Its signed-in paths, mobile/keyboard behavior and Sites identity boundary have not been independently browser-tested. Preserve V3 until a separate owner-private candidate with isolated storage and credentials is accepted.
3. **Legal/privacy publication — BLOCKED.** `docs/PRIVACY_TERMS_SUPPORT_DRAFT.md` remains OWNER REVIEW REQUIRED. The owner and Nigerian counsel must settle controller/processor details, rights request operations, backup retention, policy wording, support targets and applicable obligations before publication.
4. **Catalogue freshness — PARTIAL.** Three time-sensitive official sources were revisited; the other published source records need a fresh provider-by-provider acceptance/window check before invitation. Historical/draft/demo labels and existing source evidence remain intact.
5. **Invitation scope — OWNER ACTION.** Sites custom access currently allows only the owner. Invite disposable testers individually only after the blockers above are resolved, verify each grant and revocation, and keep general/public access disabled.

## GO / NO-GO

- **GO for owner review** of this isolated GitHub branch and a separate private candidate deployment after hosted backup access is arranged.
- **NO-GO for inviting external beta testers** until hosted D1 recovery, legal approval, current catalogue checks and authenticated acceptance on the exact deployed candidate pass.

## Rollback and recovery runbook

1. Keep the existing production revision 14 and staging V3 running. The candidate makes no live change, so no immediate rollback is needed.
2. For source rollback during review, return to release branch `release/private-beta-2026-10-19` at `1ac2d9ec9625b1a273f5f245c9f9a158915d4980`; do not force-push or delete the readiness branch. To restore the pre-readiness staging deployment after a future deployment, select the already saved Sites staging **version 3** tied to source `c08d45b1a6d2ee1ab5f1a84afa343f2877a41e01` and deploy that saved version privately. Verify the resulting URL, access policy and `/discover`/detail behavior.
3. If a future schema/data release fails, pause mutations and follow the operator's verified hosted D1 point-in-time or export restoration procedure into isolated storage first. Compare schema and counts, test synthetic user isolation, then approve any live restore separately. There is **no verified hosted snapshot in this sprint**; source rollback does not roll back D1.
4. Recheck the Site access policy remains custom/owner-only, revoke any unwanted viewer grant, confirm catalogue separation, and record the deployment ID, source SHA and incident timeline. Do not deploy a different branch or run destructive migrations to recover a display issue.