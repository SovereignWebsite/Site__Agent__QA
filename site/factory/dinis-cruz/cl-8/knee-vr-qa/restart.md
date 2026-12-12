# Taking over as cl-8.knee-vr.qa@dinis

## Hand-over block, gen 1
Kept current at every wake. State: standing by after the re-check of 44927a8 (cell f46c795). Open with the conductor: M1 (re-check when the IaC build fix lands), L3. L5 fixed (678e9c8). On each new commit run the tests listed in the re-check's 'How to re-run'. See now.md for the live state.

## Steps for a new session
1. `date -u`. Read CLAUDE.md and START.md here; then the cell's CLAUDE.md, docs/AGENTS.md, docs/briefs/qa.md, docs/workflows.md, cell.json; then this area (role.md, agent.json, now.md) and your start prompt (the conductor writes it in the cell's docs/starts/).
2. Key, in each clone: `bash tools/setup-signing.sh cl-8.knee-vr.qa@dinis https://claude.ai/code/<session id>`; a new generation publishes its own key alone as its first commit in both repositories.
3. Cell: attach SovereignWebsite/AgileCell__Education__Knee-VR with push and clone dev. Before each push there: `bash tools/check.sh`.
4. Tests: `node tests/<name>.cjs` from the cell's root (Playwright and Chromium are pre-installed; see each file's header). Reviews go to reviews/qa/.
5. Report to the conductor by send_message, one or two lines, naming the commit.
