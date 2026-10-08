# Version 3 · Experience and visual transformation

This release extends deployed Milestone 2 in the same application. React, TypeScript, Vinext, Workers, D1, Drizzle, Zod, platform authentication, account isolation, Matching V2, opportunity CRUD/import/history, notifications, readiness, retention and rate limiting remain. No schema migration or data reset is introduced. Branding stays in lib/config.ts, and semantic visual tokens stay in app/globals.css.

## Audit and implementation

The audit inspected the deployed version/access metadata and its exact opened source, then read the landing, shell and every main product view, forms, M2 modules and styles. It was a source-based visual/UX audit, not a deployed-browser screenshot audit. M2 TypeScript and all 95 HTTP checks, retention and restart checks passed before changes.

| Surface | Source audit finding | Version 3 implementation |
| --- | --- | --- |
| Landing | V0 badge and first-release copy were stale; the hard-coded white landing ignored dark styling. Hero relied on vague orbit decoration. | Clear Find opportunities action, secondary Passport action, audience line, category strip, workflow graphic and source/trust story. The workspace illustration is explicitly fictional and illustrative. Theme control works here too. |
| Navigation | Parent attribution occupied useful space; mobile used a simple backdrop without dialog focus management. | Dark navigation shell, private context, active page semantics, owner-only navigation, notification access, Radix navigation sheet and a five-destination mobile bottom bar. Parent attribution is kept in the footer. |
| Home | Next-step block and action queue repeated information; counts were prominent without helping decisions. | Deterministic Next best action, Passport completeness, useful match cards, a secondary action queue, deadline list and loaded recently saved records. Empty states provide a next step; unnecessary empty sections are omitted. |
| Discover | Search/filters had weak hierarchy; desktop selectors squeezed into mobile. | Prominent search, removable filter chips, quick filters, visible result updates, URL state, sorting and pagination. On phones, all filters use a labeled, scrollable Radix bottom sheet. Existing server bounds remain. |
| Cards | Plain anatomy and small metadata; trust/deadline state difficult to scan. | Category identity, prominent title/provider, funding/location/format, one significant eligibility cue, icon-and-text match label, explicit fictional or review state and a dedicated deadline band. Saved state uses aria-pressed. Unknown funding/location remain unknown. |
| Details | Match explanation was a long mobile preamble; official destinations and source evidence were buried. | Decision summary strip, section links, application-action panel, source/application destinations and main reading flow: overview, matching, eligibility, readiness, process, source and cautions/history. Exact timestamps and date-only uncertainty remain distinct. |
| Matching | Reasons were a flat list; a basis label alone did not create clear groups. | Conflicts, known matches and needs-confirmation groups. Preferences/interests are separate from eligibility and only show literal recorded alignment. No probabilities or inferred qualifications. |
| Passport | Felt like a settings form; too many initial fields were immediately exposed. | Private summary card, core-fact progress, focused three-section editor, optional education/experience disclosure and visible readiness states. Completeness is not credential verification. Existing fields and privacy/deletion controls are preserved. |
| Onboarding | Save immediately exited to a generic dashboard. | Step progress, optional advanced facts, Save & continue persistence, exploration skip and final transition to Discover sorted by profile relevance. Every field remains optional. |
| Applications | Useful detail was hidden in an undifferentiated list. | Existing stage model, scrollable stage filters, per-stage counts, next-action panel, self-reported checklist progress, deadline/date context and accessible expand controls. Editing and explicit save behavior remain. |
| Saved | Looked like another catalogue page without bookmark-time ordering. | Same rich cards, filters and deadline/match sorting, plus a server-side owner-scoped Recently saved order. Home respects the loaded saved-ID order. |
| Alerts | Read/unread existed but action urgency and information looked alike. | All/unread/needs-attention filters, real event-type categories, distinct icon/text state, persistent read actions, intentional empty states and preserved preferences. No fake email/push delivery. |
| Trust | Important evidence competed with lower-priority content. | Review state in cards and decision summaries; visible destination domains, check date and evidence. Automated caution signals remain labeled separately from review and do not declare scams. Samples cannot look verified. |
| Owner | Dense content and unlabeled repeated actions made review slow. | Responsive owner cards/tables, larger controls, catalogue search and workflow filtering, clear workflow chips, target-specific accessible action labels, readable import/errors and existing preview/history. A rejected oversized local import file now invalidates its prior preview. |

## Design system and mobile work

Semantic light/dark palettes, shared spacing/radius/elevation tokens, system typography, readable task labels, form controls, buttons, badges, progress, focus states, errors and skeletons. The navigation/action surfaces retain a deliberate ink palette in both themes. Light/Dark/System preferences are shared across landing and workspace; initial theme selection runs before hydration, and System follows OS changes.

Responsive rules cover 1200, 1050, 900, 640 and 360 pixel thresholds. Cards and editors stack, source/application links wrap, Passport sections remain selectable, stage filters scroll, owner tables become compact rows, and the bottom bar accounts for the safe-area inset. Phone form inputs use 16px text and primary touch controls are at least 44px. These are implemented CSS rules, not proof of rendered device acceptance.

Accessibility additions: skip links, semantic route headings, visible focus styles, labeled controls, aria-current navigation, aria-pressed filters/bookmarks, aria-expanded application editors, status announcements, alert errors, semantic progress and reusable Radix sheets with focus/Escape behavior. Reduced-motion rules disable transitions and animations. No complete WCAG conformance claim is made; actual keyboard focus flow, zoom, dialog interactions and assistive-technology acceptance remain to be tested in a browser.

## Performance and assets

No new dependencies, remote fonts, stock photography or paid visual services. Existing Lucide icons and Radix sheet/progress primitives are reused. Product graphics are original CSS/HTML workflow compositions, not external photographs or copyrighted scraped assets. Lucide retains its existing ISC license; no new external asset license is required.

M2 pagination/query caps, indexing, ownership isolation and no-store responses remain. The only catalogue query addition is owner-scoped saved-time sorting, using the existing saves key. There is no complete-catalogue fetch for the redesign.

Local build asset comparison (sum of all client artifacts, not first-route payload): JavaScript 514,990 to 601,402 bytes; independently gzipped JS 158,208 to 185,588 bytes (+27,380 bytes); CSS 135,522 to 146,541 bytes (+11,019 bytes). Sheet/progress support and richer UI add code. This is an asset-size measurement, not a latency/Core Web Vitals benchmark.

## Executed checks

- M2 baseline: TypeScript and 95 HTTP checks, operational retention cleanup and full Worker restart persistence.
- Version 3: TypeScript and production build.
- 47 unit/server-render checks: existing 24 domain/import/deadline/trust tests; ten action/profile/theme tests; thirteen UI/contrast checks.
- UI checks rendered actual components using React server rendering across all main views. They cover semantic headings, sample honesty, control labels, empty states, matching groups, source/application distinctions, onboarding, alert categories, owner UI gating, sign-in links and skeleton semantics.
- Theme checks executed Light, Dark, System, OS changes, listener cleanup and initial theme script behavior. Contrast calculations checked nine foreground/background pairs in each light/dark semantic palette at 4.5:1 or greater. They do not measure every computed style or image.
- Responsive/reduced-motion checks inspect the CSS contracts; they do not run a rendered viewport or emulate device gestures.
- 97 local HTTP integration checks: all 95 M2 checks plus saved-time ordering and owner workflow filtering. Account isolation, authorization, profile/application persistence, notifications/read preferences, CRUD/review/import/version workflows, malformed input, pagination, private caching and independent rate-limit budgets passed.
- Retention cleanup and a full Worker restart again preserved private profiles, rich application state and notification/read state.

Tests use local synthetic identities. No test identities or synthetic sourced listings are inserted into production.

## Explicitly untested and limitations

The required managed browser-control skill is unavailable in this environment. No alternative browser-control path was improvised. Therefore no deployed-browser visual checks, multi-viewport screenshots, client hydration/event acceptance, physical Android/iPhone checks, real OAuth sign-in, screen-reader pass, 200% zoom pass, live keyboard/dialog acceptance or Web Vitals measurements were performed. The source/render checks do not replace those checks.

No real opportunity was added. The eight fictional samples and sample/real separation remain unchanged. Alert generation is still demand-driven on Home/Alerts; email/push/background scheduling remain inactive. M2 bounded catalogue/workspace limits remain, including up to 100 applications and 1,000 saved IDs. A tracked opportunity outside the loaded catalogue page may have generic metadata while its private progress remains editable. Home only displays opportunities loaded by its bounded query. Advanced dynamic filtering remains capped at 1,000 candidates.

There are no known failing executed checks. Visual and interactive acceptance remains an open confidence limit. Source review states are still curator assertions, not automatic proof of safety.

## Recommended Version 4

Complete signed-in desktop/mobile acceptance, real OAuth, keyboard/dialog/zoom/screen-reader checks and measured loading performance. Curate a small independently verified real catalogue with the existing review workflow. Improve application/title pagination and scheduled alerts/cleanup based on usage, then add observability. Preserve the separate-product boundary with NathLab; do not add payments or paid AI until their own scope is justified.
