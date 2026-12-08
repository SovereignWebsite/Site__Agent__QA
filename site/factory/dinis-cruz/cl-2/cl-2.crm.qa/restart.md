# Taking over as cl-2.crm.qa@dinis

1. `date -u`. Read CLAUDE.md, START.md and site/factory/README.md in this repository, then this area: role.md, agent.json (state, waiting_on), now.md.
2. Read Site__Agent__Maestro (dev) CLAUDE.md and site/factory/dinis-cruz/account-b/start-prompts/_lines-every-prompt.md.
3. Your key: `git checkout -B dev origin/dev; bash tools/setup-signing.sh cl-2.crm.qa@dinis <your session url>`. A new session has a new key: publish it alone in its own commit (ask the conductor how to supersede the old one if the signer check refuses).
4. Work repositories (read): SovereignWebsite/AgileCell__Event__BlackHat-EU-2026, SovereignWebsite/Site__Tool__CRM (tests in crm/tests/). Clone with --depth 1 -b dev into the scratchpad.
5. The test plan and runs live in this area (test-plan.md, runs/). Bugs go to the conductor in the requests format of Site__Agent__Conductor site/factory/dinis-cruz/cl-2/crm/requests.md.
6. Before each push: `bash tools/check.sh` (older seed commits on dev show as refused; only yours must pass).
7. Report to cl-2.crm.conductor (send_message) when started, when done and when blocked.
