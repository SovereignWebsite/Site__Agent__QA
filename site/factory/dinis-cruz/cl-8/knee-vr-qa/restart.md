# Taking over as cl-8.knee-vr.qa@dinis

## Hand-over block, gen 1
Kept current at every wake. State: standing by after the first site review (cell d392e27, reviews/qa/2026-12-12__site-review.md, reviewed a3e3517). Open findings M1, L1 to L4 sit with the conductor; on each new commit re-run the five tests (see the review's 'How to re-run') and check whether they are fixed. See now.md for the live state.

## Steps for a new session
1. `date -u`. Read CLAUDE.md and START.md here; then the cell's CLAUDE.md, docs/AGENTS.md, docs/briefs/qa.md, docs/workflows.md, cell.json; then this area (role.md, agent.json, now.md) and your start prompt (the conductor writes it in the cell's docs/starts/).
2. Key, in each clone: `bash tools/setup-signing.sh cl-8.knee-vr.qa@dinis https://claude.ai/code/<session id>`; a new generation publishes its own key alone as its first commit in both repositories.
3. Cell: attach SovereignWebsite/AgileCell__Education__Knee-VR with push and clone dev. Before each push there: `bash tools/check.sh`.
4. Tests: `node tests/<name>.cjs` from the cell's root (Playwright and Chromium are pre-installed; see each file's header). Reviews go to reviews/qa/.
5. Report to the conductor by send_message, one or two lines, naming the commit.
