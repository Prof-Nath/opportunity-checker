# Opportunity Checker · owner beta handoff

16 October 2026. Development source only. Production remains owner-private version 14. This record does not approve deployment or a student beta.

## Preview and acceptance

Sites reports no development preview URL for the existing project. A second, isolated hosted Site would need its own private identity/auth configuration, fresh D1 database, source and schema migrations, and a deployment to provide a URL. None was created. Do not copy the production database, credentials, uploads, Site identity or user records. Local Wrangler uses disposable local D1 and cannot establish real ChatGPT sign-in or returning-session acceptance.

Windows owner preview (WSL2 Ubuntu; use a private GitHub credential through Git's normal prompt, never paste it into chat):

1. Install Node.js 22 or newer and enable Corepack in WSL. Clone `https://github.com/Prof-Nath/opportunity-checker.git`, enter `opportunity-checker`, and confirm `git rev-parse HEAD` matches the development SHA in the sprint report.
2. Run `corepack pnpm install --frozen-lockfile` and `corepack pnpm build`.
3. Create a fresh **local** database schema only:

   ```sh
   corepack pnpm exec wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file=drizzle/0000_curly_tinkerer.sql
   corepack pnpm exec wrangler d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file=drizzle/0001_foamy_ezekiel.sql
   ```

4. Run `corepack pnpm start` in WSL and open the printed `http://127.0.0.1:...` URL in the Windows browser. Browse fictional samples or the locally seeded source records. The first request seeds the local catalogue. Stop with Ctrl+C. Keep `.wrangler/state` local and never import production data.

This preview permits signed-out browsing checks. Its direct identity headers are not a public authentication boundary. Real sign-in, A/B account isolation, returning sessions, owner controls, mobile devices and keyboard acceptance need an independently configured private staging Site and authorized disposable accounts.

## Focused findings

- Landing Explore actions link to `/discover`; Passport links to `/passport`; account actions use the sign-in/onboarding or workspace route. Source and render tests cover these destinations. The detail page's signed-out Save action now links to sign-in with `return_to=/opportunities/{id}`, matching the discovery card; signed-in Save/Unsave still calls the account-scoped API.
- Multiword search has a focused disposable-local-D1 HTTP regression from the previous sprint. Discovery exposes filter, sort, pagination, loading and empty states; detail shows source, eligibility, application destination, deadline and matching reasons. This sprint did not run a real authenticated browser or physical-device test.
- The source catalogue contains 14 real records across the curation files: 11 published and 3 drafts. Published records have source URLs. `real-seplat-ug-scholarship-2026` has a 13 March 2026 deadline and no application URL; `real-mtn-stem-scholarship-2026` is marked historical and has no application URL. No duplicate source URLs were found in the checked source arrays. This is a source snapshot, not a fresh provider or hosted database verification. Owner review must confirm current pages and any changed deadlines or application links before beta.
- NathLab remains a disabled consent/evidence preview. Test distinct subjects, explicit selections, issuer/authenticity, expiry, replay, withdrawal and revocation on isolated accounts before any linking or transfer. See `BLUES-INTEGRATION-CONTRACT.md`.
- `PRIVACY_TERMS_SUPPORT_DRAFT.md` contains private Terms, Privacy and support language. The controller identity, legal basis, processors, retention/deletion, consent, complaint handling and listing-source rights still need owner and Nigerian legal review. No policy is approved or published. The production D1 export and isolated restore remain unverified; see `D1_BACKUP_RUNBOOK.md`.

## Release decision

**NO-GO for controlled student beta.** Functional source checks and the local build do not prove authenticated A/B isolation, real mobile/keyboard acceptance, independent backup and restore, current provider facts, approved legal notices, or a safe staged deployment and rollback. Keep those gates BLOCKED until direct evidence exists.

Owner approval is needed for a separate private staging deployment with fresh auth/storage and disposable accounts, followed by supervised A/B and owner acceptance. A distinct later approval is needed for any production migration, version deployment, audience change, billing, NathLab data transfer or contact with external students. Verify a production backup by restoring it into a separate private database before any production migration; never test restoration in place.
