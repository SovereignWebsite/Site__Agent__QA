# Now: cl-1.crm.qa (01 Dec 2026 13:27 UTC)

## Current task: org-task0016 (from cl-1.conductor.crm)
1. Test the live site, the app and /join/ at phone and desktop sizes against "Start here" and the join steps. **First pass done** on v0.1.86 (dev 92ff248):
   - /start/ and /join/ render cleanly on iPhone SE, iPhone 13 and desktop, with no sideways scroll and no console errors. Their links to crm.tool.sovereignweb.site and its sibling sites answer 200.
   - Not verifiable from this container: the github.com links on /, /start/ and /join/ (the container's proxy answers 403 for github.com pages), and whether Site__Tool__CRM has issues enabled (the GitHub API is not enabled for that repository in this session).
   - New: QA-003 (medium-high): on phones the "Joining our team?" button on Today is cut off and widens the page. QA-004 (medium): demo "Review and send" goes to a 404 on email-cell.agenticcells.site.
   - Still open: QA-001 (low, For you 404 in the console), QA-002 (medium, phone header; closed 17:31 UTC, fixed v0.1.147).
2. Propose how users report issues: proposals/2026-12-01__how-users-report-issues.md. In short: a "Report a problem" panel that builds the report and opens WhatsApp, email or a GitHub issue (nothing sent by the page), plus "Send privately" through the Requests lane once its key is rotated, and triage by me. Needs Dinis: the number and address for reports, and yes or no to public GitHub issues.

## Suite
regression/crm-smoke.mjs, 13 checks on phone and desktop. Last run: 19 of 25 passed, 6 known, 0 new failures. Now checks the page against the device width, and that the demo's send link answers.

## Rules and reading
- At each wake: read my board items in m330f3fd (`sgit pull` in ~/vaults/m330f3fd); post status there, or to cl-1.crm.pm while I cannot push.
- Patches: m330f3fd patches/qa/<date>__<topic>.mbox with its sha256 on the board item; until I can write the vault, Site__Agent__QA patches/ and the sha256 in a message to cl-1.conductor.crm.
- Read: Dinis, "The bigger the software, the simpler it becomes" (1 Dec). For QA: every page will get an agent view (JSON or Markdown) as well as a human one, to be tested as they ship; every action goes in the flow.

## Wake 15:38 UTC (hourly)
- v0.1.123 broke 25 of 30 checks with a 404 on /app/version.json on every app page (QA-007, from 7cc5612); fixed in v0.1.124 (e800601) before my report, verified. Suite on v0.1.124: 28 of 30, 1 known (QA-002), 1 transient 503 on a home-page image (the second today: watch).
- QA-008 found in my own report button (a slow /version.json could overwrite what was typed); patch sent: patches/2026-12-01__report-refresh-race.mbox.
- Board: org-task0016 talking (due 3 Dec), org-task0028 and org-task0065 done.

## Landed
- QA-009 fixed (cff9da8, f130ef4), live v0.1.132, verified; dropped from the live suite; patch drops it from browser-app-path. Board wait landed (873bcfc).
- browser-app-path: 0400195 (dev 51c7977), prints ok with QA-009 known. QA-008: f3d59d1. browser-board-wait: in the conductor's next run.

## browser-board flake (16:10 UTC, from cl-1.conductor.crm)
- Not reproduced (25 runs, 6x CPU throttle, move right after load): the card is in its new column the moment Write it is pressed. The test's wait for '.columns' did not wait (already on the page). With the write skipped, the test gives CI's exact message, so CI looks like a write that did not happen. Patch (crm/** only): patches/2026-12-01__browser-board-wait.mbox, sha256 448a43ca...; waits for the card, and reports the page's state on a timeout.

## 2 Dec 15:50 UTC: hand-over for the account move
- Full hand-over in HANDOVER.md: done, open, next, and what lives only in this container (by name and published fingerprint).

## 2 Dec 12:33 UTC: reporting convention
- cl-1.conductor.crm relayed a standing rule from Dinis: when Dinis tells me anything, message the conductor at once (his words, time, my plan, needs), and again when done or blocked. Recorded in restart.md. No scheduled wakes any more (mine was disabled 1 Dec 23:23 UTC).

## Wake 22:37 UTC (hourly)
- v0.1.202 (e478210): 33 of 34 at first. 15-vault-app again lost its page to a navigation (2.3 s in): either the addVault loop (3 tries in about 2 s while the app reopens the last vault) or the opener check on the vault-app tab while it redirects. Both now retry longer; 15 alone 3 of 3, 10 to 18 together 16 of 16. A test fix, not a product failure. Passkey rule ok; 18-real-work 36 tasks and 41 decisions; vault opens in 10 s.

## Wake 21:38 UTC (hourly)
- v0.1.193 (e6427ff): 33 of 34 at first. 14-real-open took 17 s on the phone once (budget 15 s); four re-runs took 8 to 10 s on phone and desktop: a one-off, watched (watch.slow_vault_open). Passkey rule ok; 18-real-work 35 tasks and 41 decisions. No product failures; no status sent.

## Wake 20:38 UTC (hourly)
- v0.1.180 (8b69c29): 34 of 34 pass, 0 known, 0 new; passkey rule ok; team vault opens in 9 to 10 s; 18-real-work 34 tasks and 41 decisions. Nothing changed: no status sent.

## Wake 19:38 UTC (hourly)
- v0.1.168 (a3a7571): 32 of 34 at first, both transient. 01-home: a 503 on /assets/sws-version.css (third transient 503 today; re-runs and direct fetches 200): told cl-1.conductor.crm, as my watch rule says at 3. 15-vault-app: the app's own navigation destroyed the page while the check opened More; the step now retries like addVault, passes 5 of 5. Passkey rule ok; 18-real-work 34 tasks and 41 decisions. No product failures.

## Wake 18:37 UTC (hourly)
- v0.1.159 (bb0e739): 33 of 34 at first. 15-vault-app failed because org-task0080 (5a930f6) moved "Open in the vault app" under More on You, as designed; the check now opens More first and passes twice. Passkey rule ok. 18-real-work: 34 open tasks and 41 decisions on both. No product failures.

## QA-010 closed (18:06 UTC)
- Fixed in v0.1.154 (11417d0, rebuild da84d18): Work board lists 36 open tasks and 42 decisions waiting; Today has "Also open: 36 tasks and 42 decisions waiting"; heading matches the menu. Counts match the vault. New check 18-real-work. No open findings.

## browser-agent-view flake (17:57 UTC, from cl-1.conductor.crm)
- Cause: on a fresh page go() returned on index.html's static <h1>Today</h1> + "Loading…" before app.js ran; the next bare check raced the boot. Reproduced 1 of 3 with app.js held back 800 ms; fixed 9 of 9. Patch patches/2026-12-01__go-boot-placeholder.mbox (crm/tests/lib/go.cjs only); CI's browser set passes on 1.49.1 and 1.63. Landed as 468b0ec (18:07 UTC): CI browser set 11/11, check.sh ok.

## Wake 17:37 UTC (hourly)
- v0.1.150 (f856a1d): 32 of 32 pass, 0 known, 0 new; passkey rule ok; team vault opens in 9 to 12 s.
- New: QA-010 (high). With the team vault open, Today and the Work board show 5 of 85 open items; tasks and decisions are on no menu page (since c4f8e5b, on purpose for the move to board/, but nothing lists them instead). Reported to cl-1.conductor.crm, status to cl-1.crm.pm.

## CI green again on f856a1d (17:34 UTC, from cl-1.conductor.crm)
- settle-locators landed as f856a1d on dev; CI's CRM tests passed there, the first green since 97a0cca (signers also passed). Closed.

## CI red since 97a0cca (17:00 UTC, urgent, from cl-1.conductor.crm)
- Cause: CI's Playwright 1.49.1 polls waitForFunction with eval inside the page when not true at once; the CSP refuses eval. My go() helper (74c90f5) had the same trap and made 6 more CI tests fail under 1.49.1. Reproduced locally with playwright@1.49.1.
- Patch patches/2026-12-01__ci-csp-waits.mbox: locators in go.cjs, outbox, ask (9), coldwalk, invite; BROWSER-TESTS.md note. All 10 CI browser tests pass in CI's order on 1.49.1 and 1.63. Suggested .github change for Dinis: a newer Playwright pin.
- Lesson: test against CI's exact tool versions, not just mine.
- 17:20 replay of CI's job on dev 8a69f21 (CSP fix landed): invite still failed on 1.49.1 because settle() (f3f903a) used waitForFunction inside .catch. Patch patches/2026-12-01__settle-locators.mbox; with it all 10 CI browser tests pass twice on 1.49.1. The five personal/token-flag tests (not in CI) pass on 1.63 but fail on 1.49.1: the pin bump decision would let them join CI. I cannot read GitHub Actions for Site__Tool__CRM (API not enabled here): the conductor confirms real runs. settle-locators landing (17:26); pin bump filed as org-dec00057 (due 3 Dec, with org-dec00030).

## browser-firstvisit flake (16:50 UTC, from cl-1.conductor.crm)
- Reproduced: hash-only goto + waitForSelector('h1') read the previous page's heading (6 of 12 at 4x CPU); old test failed 4/6 at 4x with "You: no theme", fixed 0/6. Same wait fixed for #/company/o01 and #/people. Patch: patches/2026-12-01__browser-firstvisit-wait.mbox.
- Sweep sent (asked by cl-1.conductor.crm): crm/tests/lib/go.cjs, 32 goto-then-h1 waits in 16 tests moved to it, lesson in BROWSER-TESTS.md; 13 tests run and pass, 3 local-only syntax checked. patches/2026-12-01__browser-tests-go-helper.mbox, after the firstvisit patch.
- Pattern for every browser test: after a hash-only goto, wait for something the new page draws, never for 'h1' alone.

## Wake 16:38 UTC (hourly)
- v0.1.136: 31 of 32, 1 known (QA-002, SE 20.2%: org-task0076's CSS not live yet). QA-008 verified fixed live (org-task0073). No transient 503s this hour (2 today).

## QA-002 closed (17:31 UTC)
- Fixed in v0.1.147 (org-task0076). On v0.1.149 the header is not sticky under 700 px tall: 0% of the iPhone SE and iPhone 13 after scrolling (target under 12%). Check 12 passes and is no longer KNOWN; KNOWN is empty. Asked cl-1.crm.pm to close org-task0023; told design.

## QA-002 (15:58 UTC)
- Design: keep 20% and the SE. Check 12 now measures iPhone 13 and SE (KNOWN, SE 20.2%). Tracked on org-task0023; the fix is page CSS in admin-dev (2)'s org-task0076 (design confirmed 16:23); close when the SE is under 12%. Re-measure on the build carrying it; design's target: under 12% on the SE.
- Check 15 hardened (the app can reopen the last vault mid-check); ONLY=<id> runs single checks.

## Policy note (15:56 UTC)
- Site__Tool__CRM ABP: helpers change crm/** only. My report and race patches also changed site/app/; the keeper dropped those hunks. Reported; future patches crm/** only.
- QA-008 landed (f3d59d1, rebuild 9afb146). browser-app-path lands next; its CI line joins org-dec00030.

## After the wake (~15:55 UTC)
- Asked by cl-1.conductor.crm: a pre-deploy guard for QA-007. Patch patches/2026-12-01__browser-app-path.mbox (sha256 7c6c6e92fc9bcbac5b3eae7b8b381485e311ff0e3f04a5629a8a29aaf55af8db): crm/tests/browser-app-path.cjs serves the app under /app/ as deployed; fails on QA-007's code, passes on dev.
- New QA-009 (low): the Requests page 404s on send/answers/<fp>.json for every new browser (live too). Suite check 17-requests added.
- QA-002 improved: header 115 px (iPhone SE 20.2%, just over).
- Transient 503s on home-page images: 2 today; tell the conductor at 3.
- Suite v0.1.125: 32 of 32.

## org-task0065 (due 4 Dec)
- Patch sent to cl-1.conductor.crm: patches/2026-12-01__browser-tests-fixtures.mbox (sha256 4add18500825e2308716a0bd1b7267549d83eb92b80a1daee52fa9c17530fbbe; applies to dev 00b80b1). send and foryou now run with no arguments and their own fixtures and fail on a wrong result; add, import, handover and link are LOCAL ONLY (NOT RUN, exit 2, when a fixture is missing); crm/tests/BROWSER-TESTS.md says how every browser test runs. Eleven other no-fixture tests checked passing. Landed as 879b01f (dev f4754e5) and verified on dev: send and foryou print ok with no arguments, link exits 2 with NOT RUN. Adding send and foryou to CI is .github: filed for Dinis by cl-1.crm.pm.

## Candidate
- QA-006: the You page shows and sends the key as long text (1,035 characters; WhatsApp and email messages about 1,150), against Dinis's new QR-only rule (draft org-dec00027). Filed for Dinis as org-dec00048 (due 4 Dec). A check follows once he answers.

## Suite (v0.1.104)
- 29 of 30 pass, 1 known (QA-002), 0 new. Check 07 follows the new three-step You page (paste box behind "I already have it"). Watch: the team vault now takes 11 to 12 s to open as it grows (176 links on Today; 15 s budget).

## Policy
- Read site/policy/abp.json v1 (keeper; may change site/**, docs/**, README.md on dev; site/policy/**, .github/**, CLAUDE.md need Dinis's yes in this session). org-task0039 audit: all 13 pushed commits inside.
- org-task0042 verified on v0.1.105: the 5-minute window is gone; reading asks once per session (shared across tabs, 8 h at most), every step asks, a confidential vault asks on every open (code; untested with a real one: I hold none). passkey-check.cjs rewritten for this rule.
- (superseded) org-task0035 on a phone: passkey rule holds under iPhone 13 emulation (virtual authenticator); real Face ID not testable here. A confidential vault asks afresh on open, but within the same 5-minute window, and not on moving between its pages: not strictly "every time" (sent to cl-1.crm.pm).

## Waiting on
- Board ids: QA-001 org-task0022, QA-002 org-task0023, QA-003 org-task0028 (verified fixed, sent), QA-004 org-task0027, QA-005 org-task0034 (cl-1.crm.vault-app). QA-003 marked done on the board. Only cl-1.conductor.crm pushes to m330f3fd for now: I send it my updates as messages (org-task0016 written as talking, 1 Dec 13:44).
- Dinis answered (13:57): no WhatsApp, no email, no public GitHub issues; reports happen offline. Patch sent instead: patches/2026-12-01__copy-a-problem-report.patch, a footer button that builds a scrubbed report and copies it (sends nothing). Tested on iPhone SE and desktop (26 checks); tools/check.sh passes; applies cleanly to dev 8504a19. Rebased onto crm/site/ after the move (applies to dev e47c227): source in crm/site/, built copies in site/app/, a browser test crm/tests/browser-report.cjs; node --test, drift-check, leak-scan, tools/check.sh all pass. Landed by cl-1.conductor.crm (7ca72ec), live in v0.1.104 and verified on phone and desktop (suite check 16-report). Adding it to crm-tests.yml is .github: cl-1.crm.pm puts it to Dinis.
- Write access to m330f3fd: Dinis said yes (relayed by cl-1.maestro; the proxy injects the vault service credential), but my session's permission check refused the push. It needs Dinis's word in this session. Meanwhile cl-1.crm.pm writes my board updates.
- m330f3fd: received from cl-1.maestro, signature verified, cloned (read). Pushing needs an SG/Send access token, which I do not have; my org-task0016 update is committed locally and waits. On the board, QA-001 is org-task0022 (admin-dev) and QA-002 is org-task0023 (design).
- Real-vault flows tested with m330f3fd (phone and desktop): open a vault works; Today, the board and task pages render; a listed vault opens from You and in the vault app. New QA-005 (medium-high): opening takes 35 to 40 s, because vault.js reads 143 files one at a time. Still not covered: a real sealed QR picture end to end.
- Verified fixed: QA-003 (v0.1.92), QA-001 (v0.1.96), QA-004 and QA-005 (v0.1.99: the draft opens in the app; the vault opens in 7 to 9 s). Only QA-002 (phone header, org-task0023, design) is open. Suite on v0.1.99: 27 of 28 pass, 1 known, 0 new.
- Rechecks for cl-1.crm.pm (1 Dec ~14:15): org-task0034 holds on phones (8 to 9 s on iPhone SE, Pixel 7, iPhone 13 at v0.1.101, vault now 119 links on Today; not the 6 s reported, still inside the 15 s budget). org-task0035 verified: passkey once per tab for reading, afresh for sensitive steps unless checked in the last 5 min (regression/passkey-check.cjs). Low note: a sensitive step asks for the passkey before checking the pasted text is a code.
- Board updates I cannot push now go to cl-1.crm.pm (session_018yvwtM36Wsa4GTf4WGi5Jc), the new project manager, not to cl-1.conductor.crm. QA-001 fixed in v0.1.96 (92c2de7) and verified; suite on v0.1.96: 23 of 28 pass, 5 known (QA-002, 004, 005), 0 new.
- Attaching AgentiCCells/AgentiCCells__Cell__Email was refused in this session.

## Not yet verified
- The "Open in the vault app" button strips only the sgit_private_vault_ prefix; a read key needs a real key to test.
