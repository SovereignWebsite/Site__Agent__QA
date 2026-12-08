# Test plan: crm.tool.sovereignweb.site main flows, against dev

By cl-2.crm.qa@dinis gen 1, for cl-2.crm.conductor (task from cl-2.crm.blackhat-eu gen 3). Base: Site__Tool__CRM `crm/tests/` (127 files: `*.test.mjs` unit tests, `browser-*.cjs` Playwright tests; how each runs: `crm/tests/BROWSER-TESTS.md`).

## Rules for every run
- Read only, or made-up vaults on the stand-in vault service (`crm/tests/lib/fake-vault-service.cjs`, in memory). Never a real vault, never dev.send.sgraph.ai writes, never a real person's data. Made-up names only.
- Against dev: a fresh `git clone --depth 1 -b dev`, built locally (`node crm/scripts/build-site.mjs`, `node crm/vault-app/build.mjs`), served on :8765. Then read-only checks on the live site, noting which dev commit is live (`/version.json`).
- Order matters: build first, then `node --test crm/tests/*.test.mjs` (three outbox unit tests import the built `signoff.mjs`).
- Phone (390, 320 px) and desktop (1440 px), as the tests already do.

## Flows, what covers them, and gaps

| Flow | Existing tests | What they prove | Gap (proposed) |
|---|---|---|---|
| Invitation (invite link, key, hand-over, join, accept) | browser-invite, browser-join, browser-selfserve, browser-share-receive, join.test, join-screens.test, accept-join.test | invite link names the inviter; 3-step stepper; join entry sealed to the onboarding key; another key or bad `by` refused; self-serve lane; a shared vault offered, dismissed, accepted, already held | G1: an end-to-end invite on the stand-in vault service: invitee's key reaches the maker, maker shares, invitee opens and reads, all in one run (share-e2e covers the share half only) |
| Decisions with a write | browser-decision (demo), decisions.test, decision-blocks.test, answer-request.test, smoke 04 | the decision page, confirm summary, "Write it" records the answer in the demo | G2: a decision answered and written to a made-up vault on the stand-in service, read back, history line present; a write refused (no token, service down) says so plainly. This is also the check for R3 (show whether a write went through) and R4 ("Other" free text) once patches B and D land |
| Outbox (drafts, basis for email, sign-off) | browser-outbox, browser-drafts, browser-send, outbox unit tests in crm.test (105 to 108) | basis recorded first; draft signed off with this browser's key; Gmail tool's own sending rules pass, modules pinned at e31d4c2; every "Review the draft" opens the draft | G3: a draft that the Gmail rules refuse is refused in the browser with a plain reason; G4 (after R12): "Add to Gmail" makes a Gmail draft only from an approved draft, on a stand-in |
| Admin | admin.test, admin-views.test, admin-unpushed.test, browser-workshop (needs axe), live link check | admin pages build offline; views and unpushed lists; no broken links | G5: the "CRM of the CRM" requests page (R9, patches C and I) reads requests.md's table by its headings and counts done states; a test on a fixture copy of the table |
| Cross-cutting | routes, app-path, ux, agent-view, smoke 01 to 18 | navigation, deployed paths, menus, agent views | G6: CSP-safe waits (no waitForFunction) on any new test, checked with Playwright 1.49.1 as CI uses |

## Run order
1. Clone dev, build site and vault app, start :8765.
2. `node --test crm/tests/*.test.mjs`.
3. Browser: invite, join, selfserve, share-receive, decision, outbox, drafts, send, create, share-e2e, share-maker, crud, notify.
4. Live, read only: `version.json` against dev head; cl-4.crm.qa's `regression/crm-smoke.mjs` (no team vault key: checks 14, 15, 18 skip); link check of `/admin/`.
5. Record the run in `runs/`; each bug to the conductor in the requests.md row format.

## After each landing of R2 to R12
Re-run steps 2 to 4 and the gap tests that apply (G2 for R3/R4, G5 for R9, G4 for R12).
