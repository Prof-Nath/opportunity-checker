# THE BLUES · consent-based integration contract v1

15 October 2026. **Disabled prototype, not a connected service.** Both applications remain independent products with independent authenticated subjects and storage. NathLab production revision 38 and Opportunity Checker revision 14 are unchanged. No migration, remote database access, network exchange, OAuth bridge or paid provider is introduced.

## Implemented boundary

`lib/ecosystem/consent.ts` is identical in both repositories. It provides strict versioned schemas and pure Passport/revocation preview functions. Opportunity Checker's `lib/ecosystem/recommendations.ts` produces synthetic preview recommendations from selected skills and already verified, published, open scholarship/internship/SIWES records. Neither helper is wired to real profiles, Passport UI, background jobs or APIs. `connectionEnabled=false` in both repositories and `features.accountLinking=false` in Opportunity Checker. Existing data-free learning/referral links remain available.

This code validates structure and consent bounds. **It does not authenticate an issuer, verify signatures, establish account ownership, persist consent or prove an achievement.** Passing the schema must never mark a browser upload verified. No untrusted JSON import route is supplied.

## Data contract

| Object | Allowed data | Excluded by strict validation |
| --- | --- | --- |
| Server consent | Link UUID, revision, separate opaque per-product subjects, purpose `passport-and-recommendations`, explicit selected skill/project IDs, grant/expiry/revocation times | Email matching, marketing consent, wildcard sharing, arbitrary extra fields |
| Evidence snapshot | v1, NathLab issuer, Opportunity Checker audience, link/revision, pairwise receiver subject, issued/expiry times; selected authored skill keys; selected owner-reviewed project title, skill and review date | Email, name, account profile, lesson history, XP, private source, feedback, submission contents, repository URL and extra properties |
| Certificates | Empty array only | All purported certificates until actual issuer/registry/verification/revocation exist |
| Recommendations preview | Source record ID, matched expressly shared skills and a non-guarantee explanation | Automatic eligibility claims, applications, real user alerts or unpublished/fictional/closed catalogue entries |
| Revocation preview | Cleared selections, incremented revision, revocation timestamp and minimal audit event | Continued use of a prior snapshot or silently retaining a disconnected import |

Skill keys are `python`, `cybersecurity`, `ai`, `web`, `design`. Selection is permission, not evidence of mastery. Skill claims require a future documented provenance/assessment policy. An owner-reviewed project is a reviewed learning artifact, not an accredited certificate. Project identifiers in the exchange must be new opaque exchange IDs; do not reuse private database/submission IDs. Repository/public portfolio URLs require a separately selected field and future schema version; no default URL transfer.

Consent has a maximum 30-day authorization window; evidence is short-lived (maximum five minutes) and cannot outlive consent. Reconsent creates a newer revision and invalidates old snapshots. Pure previews reject wrong accounts, wrong audience/issuer, stale versions, expired consent, unselected fields and revoked links. These are prototype policy limits, separate from the NathLab trial duration.

## Required production protocol — not implemented

1. Sign in independently to Opportunity Checker and NathLab. Start from a same-origin POST with CSRF protection. Keep each product's account usable without linking. Matching emails are never proof of consent or ownership.
2. Bind one-time random state, PKCE S256 challenge, exact allowlisted redirect URI, intended receiver and short expiry to the initiating server session. Authenticate both accounts. Show the purpose and every selected item; start with no selections. Require affirmative consent in NathLab and confirmation of the receiving Passport account. No automatic sharing after a normal sign-in.
3. Redeem a single-use authorization code server-to-server. Persist pairwise account/link IDs, scopes, selections, policy version and revision atomically with a minimal audit entry. Encrypt tokens at rest; never place bearer tokens, private profile data or source IDs in browser URLs. Define rotation, rate limits, replay protection and short expiration.
4. NathLab fetches evidence using its authenticated subject, not request-supplied user IDs. Export only the selected immutable submissions accepted against every stored review check. Revalidate review/revocation on every refresh. Derive any verified skill claim from explicit reviewed evidence under an approved policy; lesson visits and tools claimed in a README are not credentials.
5. Authenticate the service, verify signed issuer/audience/expiry/nonce/key provenance, check a live consent revision/revocation record and prevent replay before calling the strict parser. Recipient scope is the authenticated linked receiver. An offline signed snapshot alone cannot establish current consent. Do not merge imported skills into user-entered Passport facts silently.
6. Passport must visibly distinguish imported reviewed projects, self-declared skills and issued verified credentials (currently unavailable), show source/date and item-level removal, and offer disconnect. Recommendations need separate selection of shared skills and continue to show official eligibility caveats. No imported skill alone proves scholarship/internship eligibility.
7. Disconnect in either product invalidates tokens/codes and consent immediately, stops jobs/recommendations and removes imported cached items and derived matching facts by default. Keep minimal legally approved audit/replay tombstones, with retention disclosed. Offline/unavailable revocation check fails closed. Removing sharing must not delete original NathLab progress/projects or the independent Opportunity Checker account.
8. Test A/B isolation, wrong subjects/audience, state/PKCE/redirect attacks, forged signatures, expiry/replay, duplicate callbacks, consent revision races, reviewed evidence withdrawal, disconnect propagation, failure/retry and account deletion before enabling any real transfer.

No endpoints, signing keys, merchant accounts, identity migration or background sync are authorized or enabled by this document. Existing privacy deletion/export policy needs reconciliation with minimal consent and trial-abuse tombstones before activation.

## Operator prerequisites and acceptance

- Provide isolated, access-restricted staging for both applications with independent D1 and any future R2. Current source declares D1 and no R2 for both; no isolated integration staging was established.
- Supply authorized disposable two-learner and owner sessions through a supported secure sign-in/handoff; never paste credentials in chat.
- Approve controller/privacy notices, purpose, exact fields, evidence meaning, retention and cross-product unlink/delete handling.
- Review account-linking protocol and secret custody; implement authenticated service transport, durable consent/audit/replay stores and revocation delivery.
- NathLab certificate issuance remains blocked on a real registry and review/verification rules. Do not fabricate credential data to demonstrate Passport.
- Run authenticated browser and device acceptance after local tests; source/unit tests do not replace it. Deployment and live billing require separate explicit approval.

Run `node scripts/verify-connection-contract.mjs` in each checkout. Opportunity Checker also runs `npm test` for recommendation exclusion, catalogue preservation and existing functionality. Passing these checks proves only the bounded synthetic models described here.
