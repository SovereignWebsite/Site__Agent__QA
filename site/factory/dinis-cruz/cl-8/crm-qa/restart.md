# Taking over as cl-8.crm.qa@dinis

## Gen 1 running (since 2026-12-10T15:07Z; no hand-over yet)
Session_015gaHdc2J1nZnbk9zBLXrzi, parent cl-8.crm.conductor gen 7 (session_015gaHdb8HeiLXaxEQJSV8Q5). Key da60f40. See now.md for what is open.

## Steps for a new session
1. `date -u`. Read CLAUDE.md and START.md here; Site__Agent__Maestro CLAUDE.md; Site__Agent__Conductor site/factory/dinis-cruz/cl-8/crm/start-prompts/_lines-every-prompt.md (binding) and your own start prompt next to it; then this area (role.md, agent.json, now.md).
2. Key: `git checkout -B dev origin/dev; git config gpg.ssh.program ssh-keygen; bash tools/setup-signing.sh <your signing name> https://claude.ai/code/<session id>`; a new generation publishes its own key alone in its first commit. If ssh-keygen is missing, the script installs openssh-client.
3. Work repositories (read, `git clone --depth 1 -b dev` into the scratchpad): Site__Tool__CRM, Site__Agent__LLM (llm-dev's patches; README gives the order).
4. How to run (from cl-2.crm.qa's notes, area site/factory/dinis-cruz/cl-2/cl-2.crm.qa/restart.md): git am the patches with commit.gpgsign=false; node crm/scripts/build-site.mjs and node crm/vault-app/build.mjs; serve crm/_build/site on :8765 and restart after each rebuild; node --test crm/tests/*.test.mjs; NODE_PATH=$(npm root -g) node crm/tests/browser-<name>.cjs. Axe tests need @axe-core/playwright@4.10.1 in the scratchpad on NODE_PATH. Pre-existing failures: Site__Tool__CRM check.sh axe landmark-unique on three /workshop/ pages; ask, ask-agent, design-fixes, ask-public (timeout).
5. Before each push: `bash tools/check.sh` (only your own commits must pass; f377cfd is an old refusal).
6. Report to cl-8.crm.conductor by send_message, one or two lines.
