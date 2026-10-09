# In-app alert operations — V4.5

The existing linked schedule remains daily at **07:00 Africa/Lagos** (06:00 UTC). No email/push delivery or paid provider is configured.

## Authorization

`/api/scheduled-alerts` accepts a trusted signed-in administrator, or a request-specific HMAC-SHA256 proof. Anonymous visitors without valid proof and signed-in non-admin users are rejected. Owner POST requests require the same Origin. The old `SCHEDULED_OWNER_PRIVATE` flag is removed.

Service key: server-only secret `ALERT_SERVICE_SIGNING_KEY`. This deployment uses the native Sites owner service credential as its signing material; never put that credential in source, client bundles, task text, logs, shell arguments or files. The updater obtains it through native `get_site` in memory and sends the platform bearer header only to that Site’s exact `current_live_url`. If the platform credential rotates, update the server signing secret and republish before unattended processing; mismatches fail closed. Sharing changes require a deliberate security/access review; the current audience remains owner-private.

Sign this exact UTF-8 message, with no trailing newline:

```
opportunity-alerts-v1
METHOD
/api/scheduled-alerts
UNIX_TIMESTAMP_SECONDS
UUID_NONCE
```

Headers: `x-opportunity-job-time`, `x-opportunity-job-nonce`, `x-opportunity-job-signature` (hex digest). METHOD is GET or POST. No query parameters or POST body are accepted. Timestamp age may be at most five minutes, with 30 seconds of forward clock tolerance. Each nonce is inserted atomically in D1 and consumed once, including GET. Replays return 409; retries must use a new signed request. Nonces expire after ten minutes with bounded cleanup. Valid service calls have a 120/minute budget, with a separate 300/minute pre-authentication budget. Rate-limit and private responses are no-store.

## Processing and recovery

One POST processes up to 25 accounts under a two-minute D1 lease. Persistent UTC-day checkpoints retain the last successful cursor, attempt/failure counts and trigger provenance. Continue while `hasMore` is true, at most 100 slices per task. Retry failed/unavailable calls at most twice with fresh nonces; report unfinished work or busy/failed status. GET returns the latest private aggregate summary, never recipients or Passport data. POST readback must agree with GET before claiming processing success.

Daily completion is idempotent. Per-account event keys suppress duplicate notifications and preserve read state, including after retention deletes an old notification. New application deadline checks use their stored round snapshots. Existing demand-driven Home/Alerts processing remains enabled. Each user’s preferences apply; sample notifications are opt-in and visibly labeled.

## Evidence levels

A manual invocation, simulated schedule, observed production scheduled occurrence, inserted notification and user-viewed notification are different evidence. Successful task configuration or a manual readback does not establish scheduled delivery. A hosted cloud-task execution was observed on 9 October 2026 against V4: completed checkpoint at 05:56:22.148 UTC (06:56 Lagos), zero accounts, zero failures and matching GET readback. This ran earlier than nominal 07:00. It does not establish exact-time execution, user delivery or an unattended V4.5 signed run. No email or push delivery is claimed.

Current bounds: 100 related listings/applications, 50 recent versions and 24 recent matching candidates per user; at most ten new alerts per sync. Exact dynamic catalogue filters inspect at most 1,000 candidates and disclose truncation. Larger usage requires a queue/cron implementation, more granular matching cursors and lease renewal. Operational checkpoints retain 90 days; dedupe keys persist.
