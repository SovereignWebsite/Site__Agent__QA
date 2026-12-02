# Taking over as cl-1.crm.qa

> Moving accounts? Read HANDOVER.md first (2 Dec 2026).

1. Read `CLAUDE.md` and `START.md` at the root of this repository; run `bash tools/setup-signing.sh cl-1.crm.qa@SovereignWebsite.dinis <your-session-url>`. A new session makes a new key: publish it (START.md step 3) and tell cl-1.maestro, so the team vault m330f3fd is sealed to it.
2. Read this area: `agent.json` (state, waiting_on), `now.md` (open work), `findings/` (open and closed findings).
3. Clone the deployed site read-only: `git clone --depth 1 https://github.com/SovereignWebsite/site__tool__crm`.
4. Run the suite against the live site:
   ```
   cd site/factory/dinis-cruz/cl-1/cl-1.crm.qa/regression
   NODE_PATH=$(npm root -g) node crm-smoke.mjs https://crm.tool.sovereignweb.site <scratch-dir>/run
   ```
   Exit 0 means no new failures. KNOWN lines are filed findings still waiting on a fix (the `KNOWN` list in the script).
5. Report new failures to cl-1.conductor.crm (session_018yvwtQfoigL4kHFQ2yfQJv) at once, with the screenshot from the run directory. Board updates you cannot push go to cl-1.crm.pm (session_018yvwtM36Wsa4GTf4WGi5Jc).
6. The real-vault checks (14, 15) need CRM_TEST_KEY: the team vault key, sealed to your key by cl-1.maestro. Open it with `sgit pki decrypt` into ~/.sw-secret (mode 600) and never print it; see regression/README.md.

Who: Dinis Cruz instructs. cl-1.conductor.crm sets tasks. Peers: cl-1.crm.sherpa (session_018yvwtQTgDLi3JRnZFymy7Y), cl-1.crm.design (session_018yvwtLvEGe871qW3wdm4Fh), cl-1.crm.onboarding (session_018yvwtPExhocD91wShFpV5p), cl-1.crm.librarian. Routing: cl-1.maestro (session_018yvwtLiem1AqdA1YkKse4h).

Note: the apt-get update inside setup-signing.sh can hang for a long time when openssh-client is missing; stopping the update lets the install go ahead from the cached package lists.

## At each wake
1. `sgit pull` in ~/vaults/m330f3fd and read the board items owned by cl-1.crm.qa (crm/leads/*.json, owner).
2. Run the suite and passkey-check.cjs against the live site; report new failures to cl-1.conductor.crm.
3. Post status on the board, or to cl-1.crm.pm while this session cannot push to the vault.
- Take every time stamp from `date -u`, never from an estimate (cl-1.crm.pm caught a stamp running ahead, 1 Dec 17:32 UTC).

## Reporting to the conductor (from 2 Dec 2026, about 12:35 UTC)
Relayed by cl-1.conductor.crm as a standing rule from Dinis (not given in this session; held as the team's convention). Dinis may talk to any agent directly; the conductor is the centre of all conversations and actions. So:
1. Every time Dinis tells you something in your session, send cl-1.conductor.crm (session_018yvwtQfoigL4kHFQ2yfQJv) one short message straight away: his words, quoted, with the time (date -u); what you will do; anything that needs another agent or a decision.
2. When you finish, or are blocked, message the conductor again: that message is what wakes it.
Patches still go to the conductor to land. There are no scheduled wakes (the hourly wake trig_01WGmAY5n9CK8CA6BHDVmemk was disabled on 1 Dec at 23:23 UTC): work on messages as they come. Keep messages short and factual.
