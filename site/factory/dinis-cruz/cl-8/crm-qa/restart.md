# Taking over as cl-8.crm.qa@dinis

## Hand-over from gen 1 (2026-12-10T19:07Z; get_session 382,406 tokens, past the 380k mark; 14.98 USD)
State: 🟢, holding. The R38 and R39 series (60 patches over Site__Tool__CRM dev a88ddfc, R39-0d3b last) is QA PASS for landing: runs/2026-12-10__llm-dev-R39-0d2-0d3a-series-complete.md (landing order inside; U needs its readVault placements lines merged by hand). Every finding Q27 to Q41 and Q9 is resolved. Only the pre-existing /workshop/ landmark-unique failure in Site__Tool__CRM check.sh remains, and bare a88ddfc has it too.
Open, in order:
1. When cl-8.crm.keeper gen 4 (session_015gaHdbu7APNtd5gNLgg298) gives the landed head (after the conductor's go and crm.security's T1), re-run on it: unit (expect 544), browser-debriefs (104 checks), browser-events (108) and the 24 others, NFR (nfr/ here, baseline 3,254), check.sh. Report to the conductor and the keeper.
2. Licence round (issuer cl-8.licence-to-operate, session_015gaHddqLWG9CBjk4r8CuQU): setup.json is ready. Dinis's one-sentence lane confirmation was asked once in gen 1's session at 19:08 UTC; a new generation asks again in its own session and quotes it with the time.
3. Whatever llm-dev sends next (R40). llm-dev is gen 3 (session_015gaHdboJufSDNvFxhJ8keK); crm.security session_015gaHdeC6RnLKSKJmd7a61L; ux session_015gaHdcP8dzbvnoFoNFM8EE; conductor is gen 8, session_015gaHdaBBFcy8Wv26Aw3X6m since 19:10 UTC (gen 7 session_015gaHdb8HeiLXaxEQJSV8Q5 handed over); it starts gen 2 when a slot frees, after security gen 2.
How to rebuild the stack: Site__Tool__CRM a88ddfc; gmail G0, G1 (Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/gmail/patches/2026-12-09__g0-g1/); cl-2 llm-dev patches (Site__Agent__LLM site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/, README order; U by hand); then cl-8 llm-dev patches/ in the order in the series-complete record. Probes for each round are in runs/ (2026-12-10__qa-*.mjs), each run with `node <probe> <crm clone>`. Serve crm/_build/site on :8765 for the browser tests; @axe-core/playwright@4.10.1 on NODE_PATH; ssh-keygen comes from openssh-client (setup-signing.sh installs it).
Compaction rule: working on my own, recycle at 380k; if Dinis is actively working with me, compact and reload from this block, now.md and agent.json.

## Gen 1 (session_015gaHdc2J1nZnbk9zBLXrzi, from 2026-12-10T15:07Z), parent cl-8.crm.conductor gen 7. Key da60f40.

## Steps for a new session
1. `date -u`. Read CLAUDE.md and START.md here; Site__Agent__Maestro CLAUDE.md; Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/_lines-every-prompt.md (binding) and your own start prompt next to it; then this area (role.md, agent.json, now.md).
2. Key: `git checkout -B dev origin/dev; git config gpg.ssh.program ssh-keygen; bash tools/setup-signing.sh <your signing name> https://claude.ai/code/<session id>`; a new generation publishes its own key alone in its first commit. If ssh-keygen is missing, the script installs openssh-client.
3. Work repositories (read, `git clone --depth 1 -b dev` into the scratchpad): Site__Tool__CRM, Site__Agent__LLM (llm-dev's patches; README gives the order).
4. How to run (from cl-2.crm.qa's notes, area site/factory/dinis-cruz/cl-2/cl-2.crm.qa/restart.md): git am the patches with commit.gpgsign=false; node crm/scripts/build-site.mjs and node crm/vault-app/build.mjs; serve crm/_build/site on :8765 and restart after each rebuild; node --test crm/tests/*.test.mjs; NODE_PATH=$(npm root -g) node crm/tests/browser-<name>.cjs. Axe tests need @axe-core/playwright@4.10.1 in the scratchpad on NODE_PATH. Pre-existing failures: Site__Tool__CRM check.sh axe landmark-unique on three /workshop/ pages; ask, ask-agent, design-fixes, ask-public (timeout).
5. Before each push: `bash tools/check.sh` (only your own commits must pass; f377cfd is an old refusal).
6. Report to cl-8.crm.conductor by send_message, one or two lines.
