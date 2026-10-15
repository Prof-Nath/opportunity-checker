# Opportunity Checker · THE BLUES integration review

15 October 2026. Starting source SHA `041b2a37cb684b3cab9b0e5cc987c69507c135e6`, 21 commits. Production remains private revision 14, SHA `1f92801d584e090926e002db32cf02c262c29cd6`. NathLab production remains revision 38. No deployment, billing, account creation, profile import or remote database operation is included.

## Implemented and checked

- Byte-identical strict v1 consent/evidence schemas and pure Passport/revocation previews in both applications. Extra private fields and certificate claims are rejected. Separate subjects, selection, expiry and revision/revocation are checked. These do not verify signatures or real account ownership.
- Pure recommendation preview based only on explicitly shared skills, restricted to verified, published, non-fictional, open scholarships/internships/SIWES. Historical/unverified/closed records and unshared skills are excluded. No existing catalogue, Passport profile, saved opportunity, alert or application is modified.
- `features.accountLinking=false` and shared `connectionEnabled=false`. Existing outbound NathLab learning referrals remain available. No real-account linking, Passport import UI, network transport, token storage or synchronization job exists.
- Shared feature register preserves 52 prior roadmap rows plus explicit billing, integration and future-product distinctions. No previous feature is removed or certified merely through documentation.
- Both strict contract test runs pass. Opportunity Checker passes all 125 unit tests (including the new recommendation test), TypeScript, production build and targeted lint. Shared contract, register, module and contract test copies compare byte-for-byte. Build classification notices are retained. No authenticated browser/device or production integration acceptance is claimed.

## Exact next owner/operator actions

1. Review `BLUES-INTEGRATION-CONTRACT.md` and `BLUES-FEATURE-REGISTER.md`. Approve exact evidence fields, meaning, consent/revocation and retention policy before implementing real linking. Certificates remain blocked on NathLab's missing issuer registry.
2. Provide restricted, isolated staging for both products with independent storage, verified recovery and authorized disposable A/B learner and owner sessions through secure sign-in. Never share passwords or tokens in chat.
3. Implement and review server identity/PKCE/state/redirect, issuer authentication/signatures, replay protection, durable consent/audit and immediate disconnect/cache removal. Complete A/B acceptance before enabling any real imports.
4. For NathLab billing, ₦2,250/month and proposed 7-day trial are already confirmed; review its `docs/MONTHLY-SUBSCRIPTION-REVIEW.md`. Choose a sandbox merchant/provider and review the proposed card-free non-renewing trial; live charges and deployment still require separate explicit approval. Opportunity Checker payments remain disabled; no price is invented for this product.

Current source checks establish a bounded disabled prototype, not beta readiness or live billing. Existing source recovery, D1 recovery and browser acceptance runbooks remain applicable. Commit synchronization to GitHub does not publish a Sites version or change production access rules.
