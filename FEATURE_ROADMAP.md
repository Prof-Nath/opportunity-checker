# Opportunity Checker · feature audit and launch sequence

Source inspection checkpoint: 13 October 2026, local source commit `95813a553fd4a4c5841a55dc1aa56c299e0a909f` before this documentation/contact change. Deployment remains owner-private application version 14. “Implemented” means code exists, not that a real production user journey passed. The latest previous source report counted 11 published real records and eight labeled fictional samples; recheck live counts and current source status before beta.

| Capability | Source status | Beta acceptance still needed |
| --- | --- | --- |
| Scholarships, grants, internships, SIWES, traineeships, training, research | Extensible categories, source-reviewed catalogue and separate fictional fixtures implemented | Current accepting windows, Nigerian student coverage and catalogue freshness; Seplat SIWES remains unpublished pending official current-window evidence |
| Search, category, geography, funding, deadline, saved and review filters | Implemented with pagination and URL state | Signed-in browser and mobile filter journey, search relevance with growing real catalogue |
| Explainable matching and Passport Plus | Deterministic rules and optional profile fields implemented; missing fields and preferences separate | Two-account production acceptance and source-specific rule review; no guaranteed eligibility |
| Source, application links, rounds, expiry, deduplication | Evidence, admin review, link checks and historical rounds implemented | Recheck links and deadlines against official sources; a reachable programme page does not prove the round is open |
| Bookmarks, preparation, drafts and application command center | Private D1-backed code and local persistence tests implemented | Real signed-in journey across refresh/logout; opening an application link does not submit it |
| In-app alerts, preferences, deadline and job checkpoints | Persistent processor, deduplication and signed service boundary implemented | Observe genuine per-user notification creation/readback; email and push inactive |
| Owner review, import, source evidence, audit and aggregate operations | Server-side admin boundaries and review workflow implemented | Authorized owner browser acceptance, stale-source operations and live job monitoring |
| Landing, onboarding, dashboard, themes and responsive UI | Implemented | OAuth, physical mobile, keyboard/dialog and screen-reader acceptance |
| NathLab connection | Optional configurable outbound learning referrals only | Verify destinations periodically; no account linking, skill sync or Passport transfer |
| Partners/sponsors | Honest public enquiry entry point proposed in source | No partner marketplace or verified partnerships; inbox workflow acceptance |
| Privacy, Terms, support | Internal drafts plus public contact addresses in source | Legal/controller review, publish approved notices, test inbox routing and privacy requests |
| Production recovery | Source preserved in Sites repository; D1 binding observed | Full restricted D1 export, Time Travel check and isolated restore blocked on hosting permissions |

## Shortest safe beta path

1. Obtain owner-controlled GitHub mirror of **complete Sites Git history** and verify mirrored HEAD; keep the Site source as the authoritative project until a deliberate cutover. See `docs/SOURCE_GITHUB_MIRROR.md`.
2. Complete `docs/D1_BACKUP_RUNBOOK.md` with host/operator access; do not deploy data-changing changes before verified recovery.
3. Review high-value published records against current official windows; keep unverified candidates unpublished. Complete real two-account OAuth/signed-in and owner authorization acceptance, plus mobile/keyboard checks.
4. Review legal notice/controller details, public support inbox, incident contacts and beta access policy. Publish only after approval; do not activate billing, uploads or email/push to meet a superficial launch date.

## Later work

- Consent-based NathLab skill/project evidence exchange with revocation, separate accounts and explicit authorization.
- Partner-submitted opportunities and sponsorship, always labeled and owner-reviewed before publication.
- Secure documents only with private storage, ownership, scanning and deletion design; no current uploads.
- Paid productivity features only after pricing, entitlement, payment and trust review. Critical official links remain accessible.

## 15 October 2026 · disabled THE BLUES connection prototype

`docs/BLUES-FEATURE-REGISTER.md` reconciles both existing inventories without replacing them. `docs/BLUES-INTEGRATION-CONTRACT.md` defines explicit separate-account consent, selected reviewed evidence, expiry, future authenticated service transport and revocation. Byte-identical strict schema/preview helpers are added under `lib/ecosystem`; an isolated recommendation preview accepts only expressly shared skills and verified published open scholarship/internship/SIWES records. No helper is connected to real Passport profiles, APIs, background jobs or UI. `features.accountLinking` and the shared connection flag are false; outbound learning referrals remain available. Certificates are rejected until NathLab has a legitimate issuer registry. Production revision 14 stays unchanged; no payment provider, source listing, alert schedule or production data is modified.
