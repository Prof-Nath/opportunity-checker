# Emergency owner acceptance record — 20 October 2026

Owner reported an empty Discover screen, apparently inert cards/menu items, and inaccessible application journeys on private staging v2. This is a release-blocking report.

## Diagnosis and repair

Hosted staging D1 contained 22 catalogue rows: 11 published real-source records, 8 explicitly fictional demonstrations, and 3 unpublished review drafts. Recent authenticated `/api/data?view=discover` and `/discover` requests returned HTTP 200. The Discover and detail pages initially rendered only a client skeleton, leaving the useful content dependent on hydration and a later fetch. Card styling suggested whole-card navigation, while only its title was linked. Quick filters merged conflicting prior settings, yielding empty results.

The private staging source now renders the existing API result in the initial server response for Discover and detail. The title is a native detail link, its card hit area is extended while preserving the separate Save control, workspace navigation uses native anchors, and quick filters replace conflicting filter state. Real and fictional catalogue shortcuts are explicit. No D1 rows or production resources were changed.

## Evidence

- Local Worker: genuine discovery API HTTP 200 with 11 rows; fictional dataset HTTP 200 with 8 rows; a detail API HTTP 200 with one row.
- Local Worker HTML: `/discover` HTTP 200 contains a genuine listing and its detail link; `/opportunities/real-yc-winter-2027` HTTP 200 contains the listing and “Visit application site.” External links retain `rel="noopener noreferrer"`.
- `pnpm build` and `pnpm typecheck` passed. `pnpm test:http` exited 0 after all checks, including synthetic account isolation, save, Passport, preparation, tracker, source status, and deadline/follow-up persistence checks.
- Sites staging version 3, source `c08d45b1a6d2ee1ab5f1a84afa343f2877a41e01`, deployment `appgdep_6ad76bca31b48191a48fe51fd3ef4c54` succeeded at https://opportunity-checker-private-staging.prof-nath.chatgpt.site/.

## Still unverified

An independent authenticated visual browser pass on the deployed staging version, including owner-reported menu and apply-link taps across mobile and desktop, has not been completed. The browser available to this run lacked an authorized disposable staging session. Owner should retest the exact path Discover → listing → Save → Passport → Prepare → external application link → Tracker, including clearing previous filters. Do not invite testers until the owner confirms those interactions and remaining release gates.
