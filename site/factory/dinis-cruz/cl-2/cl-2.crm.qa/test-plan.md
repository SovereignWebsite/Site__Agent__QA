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

## R13 Experiments (feature toggles): tests to write when the page lands
Flows from Site__Agent__UX 90fbc8e and 2b94153, sections 8 and 9 (E1 to E4, A9). Each at 390 and 1440 px, on the built site, made-up data.

| # | Test | Pass when |
|---|---|---|
| X-E1 | every toggle in the toggles JSON list has a row on /admin/experiments/, and every row a toggle | the two lists match exactly (unit test on the JSON and the built page) |
| X-E2 | each toggle off, then on, then off, in a fresh browser | on: the feature and its "Experiment" tag appear without a rebuild; off: the page is byte-for-byte the same DOM as before (snapshot of main) |
| X-E2v | an experiment with 2 or 3 variants | each variant can be picked; only one shows at a time; the choice is kept in this browser only |
| X-E3 | turning off writes nothing | the stand-in vault service records no request while toggling; localStorage holds only the toggle key |
| X-E4 | "Ask to promote" | makes one Feedback item naming the experiment, shown in his requests; nothing promoted by the page itself |
| X-SEC | vault-loaded experiment code (Security F-B1, 8cbaaab) | runs in a sandboxed frame without allow-same-origin (or another origin); `window.parent.localStorage` and any token are unreachable from it; it only gets data by postMessage; the tag says "runs apart from your vault keys" |
| X-ALL | the whole browser suite with every toggle on, and with every toggle off | both runs pass: no experiment breaks the main UI |

## R14 Code quality and NFRs as tests
Sources: Dinis's words (Site__Agent__CRM 763af0a), llm-dev's proposal (Site__Agent__LLM 04d0dc4). sgit.ai, coding.sgit.ai and nfrs.sgit.ai are still to be read; checks from them get added here.

Running now: `nfr/nfr-check.mjs` (a ratchet: fails if a measure gets worse than `nfr/baseline.json`, or a hard rule breaks). Baseline at dev d6e0660:

| Measure | Baseline | Direction | Hard rule |
|---|---|---|---|
| innerHTML writes in crm/ (not vendor, not tests) | 37 | down | |
| largest JS file (lines) | 3,203 (crm/model/crm.mjs) | down | |
| JS files over 1,000 lines | 2 | down | |
| built pages with an inline script | 0 | | yes, must stay 0 |
| built pages with inline style | 0 | down | |
| built pages without a CSP; CSP with unsafe-eval or unsafe-inline | 0; 0 | | yes, must stay 0 |
| schema files without a version suffix | 0 | down | |
| web components (customElements.define) | 0 | up | |
| JSON Schema files | 34 | up | |
| versioned site folders (/latest/, /v/) | 0 | up | |

To add as llm-dev's steps land (each its own test):
- N1 Versioned folders: every file under `/v/<x.y.z>/` has a sha256 in a manifest that matches; `/latest/` equals the newest `/v/`; a published version never changes (compare with the live copy).
- N2 Components: each web component has its HTML, JS and CSS apart; it renders with the CSP as is; it works under both designs and dark theme; no component touches `document` outside its own root.
- N3 Schema upgrades: for each schema `crm.x/N` with an `N+1`, a round trip: an `N` file upgrades to `N+1`, reads the same in the UI, and an `N+1` file read by the old reader is refused plainly, not misread. Unknown schema: a plain message, never a crash.
- N4 API first: `/api/v1/crm.mjs` and its spec page agree; every export in the spec exists and none outside it.
- N5 CSP-safe tests (G6) on every new browser test.

## Sherpa walk 01 and ux section 10: paths worth tests
From Site__Agent__Sherpa ea61144 (v0.1.306, 390 and 320 px) and ux section 10. Each is a test to write once its patch lands; today they document the gap.

| # | Path | Pass when |
|---|---|---|
| W-P0 | Contacts search and Priority filter | one made-up name found in two taps at 390 px; page height well under today's 5,661 px for 22 contacts |
| W-X1/X2 | decision with "Other" text, note after choosing | Other free text written (R4); the note can be added after choosing, without Cancel |
| W-X3 | decision changes the record | after Write, next step and stage match the chosen option |
| W-L1/L2 | log a call, set the next step | written as a call, never as email; the lead leaves Today's overdue list in one flow |
| W-I1 to I3 | invitation at 320 x 568 | name box and "Make my key" above the fold; no vault picker before a vault is open; only the three steps shown to an invitee |
