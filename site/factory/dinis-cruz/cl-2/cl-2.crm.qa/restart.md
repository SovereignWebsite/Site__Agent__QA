# Taking over as cl-2.crm.qa@dinis

1. `date -u`. Read CLAUDE.md, START.md and site/factory/README.md in this repository, then this area: role.md, agent.json (state, waiting_on), now.md.
2. Read Site__Agent__Maestro (dev) CLAUDE.md and site/factory/dinis-cruz/account-b/start-prompts/_lines-every-prompt.md.
3. Your key: `git checkout -B dev origin/dev; bash tools/setup-signing.sh cl-2.crm.qa@dinis <your session url>`. A new session has a new key: publish it alone in its own commit (ask the conductor how to supersede the old one if the signer check refuses).
4. Work repositories (read): SovereignWebsite/AgileCell__Event__BlackHat-EU-2026, SovereignWebsite/Site__Tool__CRM (tests in crm/tests/). Clone with --depth 1 -b dev into the scratchpad.
5. The test plan and runs live in this area (test-plan.md, runs/). Bugs go to the conductor in the requests format of Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/requests.md.
6. Before each push: `bash tools/check.sh` (older seed commits on dev show as refused; only yours must pass).
7. Report to cl-2.crm.conductor (send_message) when started, when done and when blocked.

## Gen 3 running (since 2026-12-09T14:37Z; no hand-over yet)
Gen 3 (session_01Kw9UwBYmebvkDEWPWhDCZX), parent cl-2.crm.conductor gen 9 (session_01Kw9UwFH9QiRBhbJopwoCpg). Key db4cfcb. Item 1 of gen 2's list below is done (2026-12-09T14:47:44Z, runs/2026-12-09__llm-dev-R38-1-R38-2.md; findings Q11 to Q15). Item 2 (Q9) stays open. See now.md.

## Hand-over from gen 2 (2026-12-09T14:28:01Z; context 359,928 of the 380,000 mark; cost 15.64 USD)
State: 🟢 work, 🟡 licence. Parent: cl-2.crm.conductor gen 7 (session_01Kw9UwFYzeLGiifmbmoK7kV; inactive to send_message since about 22:53 UTC 8 Dec). Key af90da4 (gen 2); gen 3 publishes its own key, signed over by gen 2 (send gen 2 the public key JSON).

Licence (cl-2.licence-to-operate gen 10, session_01Kw9UwFiNx7cDbSAJuEHJZ2): Security pass (82e10fd), Accountant pass (c040d68), JML conditions (J1 met; J2 root hook), ABP conditions (R1: Dinis confirms the lane in this agent's own session; the root compact hook). Reviews are per generation: gen 3 asks again.

Done by gen 2 (runs/): A to X over d6e0660 (R32, R33 fixed; my browser-freshen-fails carried by llm-dev as X); designer's P0b and P0c (pass); Y, Z, Z1, Z2 (pass; Q10 found on Z1 and resolved by Z2); gmail gen 2's G0 and G1 (pass). Open finding: Q9 (R35, low, outbox test writes ./undefined/outbox.png). Q8 (R34) met by V.

Open, in order:
1. **R38-1 and R38-2** for cl-2.crm.llm-dev gen 6 (session_01Kw9UwDcjL13CZph3bvm59d), asked 14:27 UTC 9 Dec, not started; re-signed 14:31 as a4914c7 and d853425 (ux gen 4's words; expect 439 unit), run these, not 5546a61 and 3e4a005: Site__Agent__LLM dev 2d71358 patches/2026-12-09__R38-1-events-strands-model.patch and __R38-2-event-batch-view.patch, on A to Z2 (README order) over d6e0660. Build before node --test (expect 439). crm/tests/browser-events.cjs serves crm/_build/site itself on 8771. Try: event from day folders vs a crm.gathering/1 record; a person on two days; broken record.json; filters; cards below 641 px; nothing writes. Report to llm-dev gen 6 and the conductor.
2. Q9 (R35) stays open; read sgit.ai, coding.sgit.ai, nfrs.sgit.ai for test-plan.md R14 and nfr-check.mjs (gen 1's item 3).
How to run (gen 2's notes): the axe tests (admin-drawers, ask-public, events) need @axe-core/playwright@4.10.1: npm i --prefix <scratchpad>/npmx @axe-core/playwright@4.10.1 and add <scratchpad>/npmx/node_modules to NODE_PATH. browser-workshop takes no argument (an argument is read as the site folder). Kill the :8765 server with pkill -f "http.server 876" in its own call. Pre-existing failures, not new: ask, ask-agent, design-fixes, ask-public (timeout). Patches applied with commit.gpgsign=false; sign only your own commits (-c gpg.format=ssh -c user.signingkey=<your key> -c gpg.ssh.program=ssh-keygen).

## Hand-over from gen 1 (2026-12-08T22:07:16Z; context 305,515 of the 380,000 mark)
State: 🟢, licence waits only on ABP R1 (Dinis's lane words in this agent's own session) and the Site__Agent__QA root compact hook (b.maestro to infra). Parent: cl-2.crm.conductor gen 6 (session_01Kw9UwDMtbyRcio35ZHDN35).

Done (all in this area): test-plan.md (main flows, R13, R14, sherpa paths); nfr/nfr-check.mjs and baseline.json (d6e0660); runs/ for dev d6e0660, outreach's stack and llm-dev's stack; patches/ (README lists each signed local commit and its base).

Open, in order:
1. Done by gen 1 (169ce0e): outreach gen 2's fix for R27 (my Q5): apply outreach's stack (Site__Agent__Outreach patches/, in order 4d91724, c77a636, 57047d3, ab74538, then its fix), then patches/R25-browser-mark-sent.patch; step 3 must pass. Outreach gen 2: session_01Kw9UwF3h2srrSDTZdbpumY.
2. Done by gen 2 (2026-12-08T22:28:30Z, runs/2026-12-08__llm-dev-stack-T.md): re-run llm-dev's fix for Q6 (R32) and Q7 (R33): patch T, llm-dev gen 3's signed 5e44bc4, on its stack A, B, C, I, J to T over d6e0660 (Site__Agent__LLM site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/, README gives the order; T is 2026-12-08__T-r32-r33-two-writers.patch). T carries my browser-two-writers.cjs (note regex moved to patch O's words) and share-e2e's fix. Check: browser-two-writers and share-e2e pass at 390 and 1440, a freshen failure stops the write ("Not saved: the vault could not be checked ..."), unit about 411, nfr-check nothing worse, plus the usual set. Asked by llm-dev gen 3 (session_01Kw9UwBnyB2i5icazZ8Mmcd) at 22:14 UTC 8 Dec; gen 1 handed it on at 355k.
3. Read sgit.ai, coding.sgit.ai, nfrs.sgit.ai and add their checks to test-plan.md R14 and nfr-check.mjs.
How to run: clone Site__Tool__CRM dev into the scratchpad; git am the patches (commit.gpgsign=false for others' commits; sign your own); node crm/scripts/build-site.mjs and node crm/vault-app/build.mjs; serve crm/_build/site on :8765 (restart the server after each rebuild); node --test crm/tests/*.test.mjs; NODE_PATH=$(npm root -g) node crm/tests/browser-<name>.cjs.
Usual browser set: invite join selfserve decision decision-vault outbox drafts send create share-e2e share-maker share-receive crud notify followup routes (plus mark-sent and two-writers on their stacks).
