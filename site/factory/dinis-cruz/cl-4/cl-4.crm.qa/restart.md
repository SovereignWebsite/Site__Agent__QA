# Taking over as cl-4.crm.qa

> **Rule (Dinis Cruz, 10 Dec 2026, in cl-4.maestro gen 5's session; relayed by cl-4.crm.conductor 11 Dec 00:00 UTC):** "No agent is allowed to attach to those repos": the maestro homes Site__Agent__Maestro and every Site__Agent__Maestro__Claude__<n>. No add_repo, clone or source of them. For their text, ask cl-4.maestro (gen 5, session_015gaHdctE7VWXTN63e44Kx8) for a copy.


1. Read `CLAUDE.md`, `START.md`, `site/policy/abp.json` at the root of this repository, then this area: `role.md`, `agent.json` (state, waiting_on), `now.md`, `jml.json`. The predecessor's history: `site/factory/dinis-cruz/cl-1/cl-1.crm.qa/HANDOVER.md` and `findings/`.
2. Attach (add_repo, push): SovereignWebsite/Site__Agent__QA, SovereignWebsite/Site__Tool__CRM, SovereignWebsite/Site__Agent__CRM.
3. Make your own key: `bash tools/setup-signing.sh cl-4.crm.qa@dinis <your-session-url>`; if `site/keys/cl-4.crm.qa.json` already holds an older session's key, mark it superseded in the same commit as your new one only if the signer check allows it, otherwise ask the conductor. Never copy a key from another container.
4. Run the suite against the live site:
   ```
   cd site/factory/dinis-cruz/cl-4/cl-4.crm.qa/regression
   NODE_PATH=$(npm root -g) node crm-smoke.mjs https://crm.tool.sovereignweb.site <scratch-dir>/run
   ```
   Exit 0 means no new failures. Without the team vault key (CRM_TEST_KEY, sealed to your key, never printed) checks 14, 15, 18 and passkey-check.cjs do not run.
5. Report to cl-4.conductor.crm (session_015gaHdbCdadytR9EjE8f6TB): at once when Dinis says something in your session (his words quoted with the time from `date -u`, what you will do), and again when done or blocked. Decisions for Dinis go through cl-4.decisions (session_015gaHdb1PRR4MBMhz15KM9Q), copied to the conductor.
6. Site__Tool__CRM changes: a branch or patch (crm/** only) to cl-4.crm.keeper (session_015gaHdb5eeTAw35BUD3cEJg).

There is no `tools/check.sh` in this repository (3 Dec 2026); the signer check runs on push (.github/workflows/signers.yml).
