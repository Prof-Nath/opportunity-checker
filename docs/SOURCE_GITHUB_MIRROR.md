# Source preservation and private GitHub mirror

Prepared 13 October 2026. The existing Sites source repository has preserved commit `95813a553fd4a4c5841a55dc1aa56c299e0a909f` and earlier Git history. This is **source only**; it does not include the production D1 records, uploaded private files or runtime secrets. No owner-controlled GitHub mirror has been verified at this checkpoint.

1. In the owner's GitHub account, create a new **private, empty** repository named `opportunity-checker`. Do not initialize README, license or `.gitignore`; do not make it public. Confirm the account owns the destination and approve its access through the supported GitHub connection or a scoped credential mechanism. Never paste a personal access token in chat or commit it. The current workspace has no configured Git remote and no authorized GitHub destination, so a mirror cannot be claimed yet.
2. Clone/open the existing Sites source with its short-lived Sites source credential using the supported Site workflow. Verify project ID in `.openai/hosting.json`, `git rev-parse HEAD`, `git status --short`, branch and full history. Do not use a ZIP export if preserving history is required.
3. Add the owner-approved private GitHub URL as a **second remote**, preserving the Sites source remote. Fetch the GitHub remote and inspect refs before any push. For an empty target, push the existing branch and tags, including full ancestor history. Avoid `--force`, `--mirror` against a nonempty destination, or overwriting unrelated history. If the target has commits, stop and reconcile its history first.
4. Verify GitHub visibility is private, remote HEAD equals the tested source commit, history and tags are present, and a clean clone builds. Record repository URL, branch, final SHA and date in owner recovery docs. Protect credentials and scan for accidental secrets before push.

This mirroring does not deploy or modify the Site and cannot replace the D1 backup procedure. If no GitHub connection is authorized, provide this runbook and a source archive through an owner-accessible channel; never claim a remote push occurred.

## Contact identity boundary

The owner supplied `thebluesinternational@gmail.com` for public general contact and `thebluessupport@gmail.com` for support; both are centralized in `lib/config.ts` for a future approved deployment. The owner supplied `ajibolaseyi.62@gmail.com` as the **private** founder/admin identity. Never render that private address in the browser or put it into a public branding object. The server-side `ADMIN_EMAILS` setting is managed through the Site's secure environment configuration; verify its actual value and account ownership through an authorized operator before changing it. This source checkpoint does **not** change admin access.
