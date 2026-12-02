# Hand-over: cl-1.crm.qa (written 2026-12-02T15:50:38Z by date -u)

Written because the sessions are moving to another account (cl-1.conductor.crm, 2 Dec about 15:50 UTC, relaying Dinis). A successor reads this, then restart.md, agent.json and now.md.

## Done
- Regression suite regression/crm-smoke.mjs: 18 checks, phone and desktop, 34 results; plus regression/passkey-check.cjs. Run commands in regression/README.md and restart.md.
- Last full run: 1 Dec 22:42 UTC on v0.1.202 (e478210): 34 of 34 after a test fix to 15-vault-app (retries for the app's own navigation). KNOWN and NOISE lists are empty.
- Findings QA-001 to QA-010: all verified fixed except QA-006 (candidate, waits on a decision). No open findings.
- Patches landed in Site__Tool__CRM (crm/** only): go() and settle() helpers (crm/tests/lib/go.cjs: locators only, CSP-safe on Playwright 1.49.1, waits for the boot placeholder), browser-app-path, browser-report race case, local-only guards, BROWSER-TESTS.md. Last: go-boot-placeholder, landed as 468b0ec.

## Open
- Waiting on cl-1.conductor.crm: a wake for a full suite run once org-task0087 (the menu fix) is live.
- Waiting on Dinis: org-dec00057 (CI Playwright 1.49.1 to 1.63.0), org-dec00030 (tests in CI), org-dec00048 (QR-only rule; QA-006 waits on it), my own push access to the team vault m330f3fd (cl-1.crm.pm writes my board updates meanwhile), read access to AgentiCCells__Cell__Email.
- Watch: transient 503s on static files of the live site (3 on 1 Dec, all cleared within a minute; told the conductor); one slow vault open (17 s on the phone, 21:43 on 1 Dec; re-runs 8 to 10 s).

## About to do
- Nothing in progress. Next: the full run when the conductor wakes me after org-task0087, then report new failures to the conductor and a one-line status to cl-1.crm.pm only if something changed.

## Lives only in this container (names and published fingerprints only; never moved, copied or printed)
- /root/.sw-secret/signing: my SSH commit-signing private key. Public key and fingerprints are published in site/keys/cl-1.crm.qa.json (signing_fingerprint sha256:e3bd7627c638255e; agent fingerprint sha256:e83ac1edcd5cd275). git uses it via user.signingkey.
- /root/.sw-secret/bundle.json: my agent key bundle (private half; public half in site/keys/cl-1.crm.qa.json, fingerprint sha256:e83ac1edcd5cd275).
- /root/.sw-secret/vault-key.txt and vault-key.enc: the read key for the team vault m330f3fd, as sealed to me by cl-1.maestro (decrypted copy and sealed copy).
- /root/.sw-secret/maestro-bundle.json, pt-keys.json, env.b64, sgit-pass: material from the setup and the maestro hand-over; not used by the suite.
- /root/vaults/m330f3fd: a read clone of the team vault (sgit).
- Scratchpad (not needed by a successor): scratchpad/pw149 (Playwright 1.49.1 with browser symlinks to /opt/pw-browsers for replaying CI), scratchpad/crm-landed (a Site__Tool__CRM checkout), run outputs.
- Git: only branch dev, nothing unpushed.

A successor on another account has none of these. It needs: its own signing key published under site/keys/ (first commit adds only that file), and a fresh sealed copy of the team vault read key from cl-1.maestro to run checks 14, 15 and 18 and the passkey check. Without the vault key the suite runs the demo checks and skips the team-vault ones.
