# In-app alert operations

Daily at 06:00 Etc/UTC, using the linked Sites cloud task. No email/push transport or paid external provider.

The updater calls POST /api/scheduled-alerts, then GET on the same path. One POST processes up to 25 accounts, using a two-minute database lease and a persistent UTC-day checkpoint. Continue while hasMore is true. A failed batch retains its last successful cursor for retry; completed daily runs are idempotent. Maximum 10 new alerts per account per check; demand-driven Home/Alerts checks remain enabled. Each account's preferences and permanent event dedupe keys are honored. Returned/logged operational information contains counts/status, never recipient IDs, notes, or profile data.

## Unattended access

This Site is owner-private. A task must get the same Site through native Sites tools, confirm owner-private access is unchanged, obtain the returned platform service credential in memory, and send it ONLY to the Site's exact current_live_url, using OAI-Sites-Authorization: Bearer. Sites consumes that credential and does not manufacture a user identity. No connected sources or user-supplied recipient IDs are involved: the processor reads the Site's own database for the authorized in-app notification purpose.

SCHEDULED_OWNER_PRIVATE=1 explicitly enables this shared processor behind that private platform boundary. Signed-in non-admin accounts are denied; admins retain an authenticated manual batch action. Disable this flag and replace shared service authorization BEFORE making the Site public or adding non-owner viewers. Never expose the credential, persist it, forward it to source websites, or spoof identity headers.

Verify POST processing and GET readback before creating a schedule. Successful schedule creation establishes saved/enabled timing, not proof of a scheduled occurrence. Operators can see latest run, processed accounts, attempts/failures and timestamps in Owner. Retained checkpoints expire after 90 days; dedupe keys do not.

## Bounds and recovery

A daily task should process at most 100 slices, retry failed/unavailable calls twice, and report remaining work instead of silently claiming completion. This is designed for the current small user base. Larger deployments need incremental matching cursors, better per-run query batching and a supported queue/cron trigger. Current candidate bounds: 100 related listings, 100 tracked applications, 50 recent versions, 24 recent matching candidates per account. SQL ranking is a documented coarse eligibility ordering; exact matching filters scan at most 1,000 candidates.

No scraping or automatic source-link fetches are run. Primary-source curation is separate. Source evidence records facts and uncertainties, not a guarantee of legitimacy or selection.
