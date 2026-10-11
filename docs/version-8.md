# Version 8 source and integration decisions

Reviewed 11 October 2026. The catalogue addition is a historical record, not an open application.

| Record | Official evidence | Publication decision |
| --- | --- | --- |
| MTN Foundation STEM Scholarships, 2026 | https://www.mtn.ng/scholarships/ describes STEM, academic progression, GPA alternatives and 2026 award; https://apps.mtn.ng/scholarships/form says submission is closed. | Published as **historical** with no current deadline or apply link. The 200-to-300-level transition and alternative GPA scales remain prose rather than misleading automated conflicts. |
| Microsoft University Interns, Nigeria | https://careers.microsoft.com/v2/global/en/internship_eligibility describes Engineering and MCAPS programme rules. | **Owner review only**. A currently recruiting Nigeria role, vacancy URL and deadline were not verified. Right to work is not replaced with a citizenship condition. |

An indexed Kuda 2026 SIWES posting returned HTTP 410 when checked. It was not published. No current Nigerian SIWES/internship vacancy was verified in this increment.

## NathLab phase one

Verified NathLab site: https://nathlab.prof-nath.chatgpt.site. The `/explore` catalogue and `/explore/python`, `/explore/cybersecurity`, `/explore/web`, `/explore/ai`, `/explore/design` returned HTTP 200 on 11 October 2026. The Home card links to the catalogue. Opportunity details link to a pathway only when the published opportunity's explicit skills or tags name a mapped skill; otherwise they link to the catalogue. The routes are centralized in `lib/config.ts`. Links have no profile values, email, user ID, referral query or account action. No personal data is sent to NathLab by this application. Browser navigation can still expose ordinary network metadata to the destination; the link requests no referrer.

## Future account-linking design (not implemented)

Use separate provider authorization with an explicit consent screen showing selectable evidence types and purpose. Exchange a short-lived authorization code server to server; bind to the authenticated Opportunity Checker user and NathLab account with one-time state/PKCE and narrow scopes. Keep encrypted tokens server-side, rotate them, and permit revoke/disconnect. Import only user-selected verified skill, certificate or portfolio evidence with provenance and refresh timestamps. Revocation stops synchronization and offers removal of imported evidence. Never link by matching email addresses, copy drafts/Passport fields by default or silently share application activity. Test two-user isolation, replay, token expiry and consent withdrawal before launch.

No database schema migration, external API, paid service or automatic account synchronization was added in V8.
