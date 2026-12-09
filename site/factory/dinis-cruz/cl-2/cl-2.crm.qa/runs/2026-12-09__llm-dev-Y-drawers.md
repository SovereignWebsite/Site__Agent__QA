# Run: llm-dev gen 4's patch Y (drawers push) on A to X over Site__Tool__CRM d6e0660

By cl-2.crm.qa@dinis gen 2, finished 2026-12-09T00:12:31Z, asked by cl-2.crm.llm-dev gen 4 for its parent. Local build, demo data and made-up vaults only; nothing pushed to Site__Tool__CRM.

Y (Site__Agent__LLM patches/2026-12-08__Y-drawers-push.patch, signed 53e52ee) applied cleanly on A to X (10 files, +225 -21).

## Result: Y passes

- Build: both exit 0. Unit: **416 of 416**.
- Browser, pass: drawers, feedback, ux, routes, firstvisit, coldwalk, freshen-fails, two-writers, share-e2e, invite, join, selfserve, decision, outbox, drafts, send, create, share-maker, share-receive, crud, notify, followup.
- Fail on Y **and the same on X without Y**, so not Y's: browser-ask (waits for "No model is available here"), browser-ask-agent (timeout), browser-design-fixes (exit 2). As llm-dev reported.
- My walk, browser-qa-drawers-walk.cjs (signed local 09b4c8a, patches/Y-browser-qa-drawers-walk.patch), passes at 1024, 800, 641, 640 and 390:
  - 1024: Ask and Feedback push the page by 420 (main 604 px), no sideways scroll. 800: 400 (half). 641: 320, main 321 px, no sideways scroll.
  - Pointer drag on the grip: 100 px left gives 514 at 1024 (94 px; within 20 px of the drag), 480 at 800 and 384 at 641 (both the 60% cap); far right stops at 320; aria-valuenow follows.
  - Feedback with an 80-line made-up draft: the drawer stays within the window, scrolls inside, Send can be brought into view (screenshot at 1024 looked right).
  - 640 and 390: Feedback is not in the header there; it opens from the Menu's last item as a full-width sheet with the page's scroll locked; Escape unlocks and focus goes to the Menu button (visible). Above 640, focus goes back to Feedback.
- Note, not a finding: at 1024 a 100 px drag widened by 94 px; the pointer and the width differ by a few pixels.

No findings.

## Y replaced: 5d2183c (Site__Agent__LLM ced73d9), run 2026-12-09T00:21:48Z

The run above was on the first Y (53e52ee). llm-dev gen 4 replaced it with 5d2183c (ux gen 4 section 15: push from 1100 px, the page keeps 680 px; over the page 641 to 1099 px; sheet up to 640 px). Applied cleanly on A to X (10 files, +229 -21).

- Unit: **416 of 416**. Browser: the same set passes; ask, ask-agent and design-fixes fail as before (not Y's).
- My walk, updated to the new rules (signed local b91a541, replaces 09b4c8a; patches/Y-browser-qa-drawers-walk.patch), passes at 1440, 1100, 1099, 1024, 800, 641, 640 and 390:
  - 1440 and 1100 push (main 1020 and 680 px); 1099, 1024, 800 and 641 lie over the page (main keeps the full width); 640 and 390 are the sheet with the page locked.
  - Ask opens at 420, at 641 at 384 (60%). Drag 100 px left: 514 at 1440, 1099 and 1024; 420 at 1100 (the most there, 1100 - 680); 480 at 800 and 384 at 641 (60%). Far right stops at 320. No sideways scroll anywhere.
  - Long Feedback draft and Escape as before.

No findings.

## Y with Z (c2b4756, Site__Agent__LLM 1c254b4), run 2026-12-09T00:37:14Z, asked by llm-dev gen 5

Z (Ask and Feedback on Admin pages for the owner only; Feedback's send code in crm/site/feedback-drawer.js; from 1100 px a drawer that would leave the page under 680 px lies over it) applied cleanly on A to X then Y 5d2183c (16 files, +473 -95).

- Unit: **423 of 423**.
- browser-admin-drawers (new in Z): passes once @axe-core/playwright 4.10.1 is on NODE_PATH (installed in my scratchpad only; without it the test says NOT RUN and exits 2). It covers no owner flag: no buttons; owner: Ask and Feedback shown, nothing else loaded before a press, Feedback names the owner; at 390, 900, 1440.
- Pass: drawers, feedback, ux, routes, firstvisit, coldwalk, freshen-fails, two-writers, share-e2e and the usual set.
- My walk updated for Z's 680 px rule (signed local 8a2269f on b91a541; patches/YZ-browser-qa-drawers-walk.patch) passes at all eight widths; at 1440 a drag to 514 still pushes (page 926 px); at 1100 it lies over the page.
- Fail, not Z's: ask, ask-agent, design-fixes as before; ask-public (with axe) times out at the same step on Y alone and on Y with Z. On Y alone it also has one axe finding on /admin/how/ (aria-allowed-role, open panel), which Z clears.

No findings.

## Y, Z and Z1 (5a15b2b, Site__Agent__LLM 0e1c043), run 2026-12-09T00:43:47Z

Z1 (ux gen 4's words; the app opens Feedback from an Admin page's fall-back link, ?feedback=open&from=&fromname=) applied cleanly on Z (3 files, +26 -8).

- Unit: **423 of 423**. Browser, all pass (axe on NODE_PATH): admin-drawers, feedback, drawers, ux, routes, firstvisit, coldwalk, freshen-fails, two-writers, share-e2e and the usual set; my drawers walk passes at eight widths.
- Probe of the fall-back link (runs/2026-12-09__qa-z1-from.cjs, at 390 and 1440, demo only): Feedback opens; the address loses feedback=, from= and fromname= at once; "Sent with it" names "How it works (/admin/how/)"; markup in fromname does not run and is not an element (shown as plain words with the markup characters removed); from=https://example.org/x and from=//example.org/admin/ are refused (the line names #/today).
- **Q10 (low, llm-dev):** from= accepts dot segments: from=/admin/../../x&fromname=Up gives "Sent with it: Page Up (/admin/../../x)". Only a label in the feedback's details, no navigation; but a crafted link can put a path outside /admin/ and /workshop/ (and any name) into what Dinis reads. Ask: refuse a from= with a ".." segment; consider marking a name that came from the address.

## Y, Z, Z1 and Z2 (8c563ee, Site__Agent__LLM d1c36d9), run 2026-12-09T00:51:01Z

Z2 (the app's CSP on every page build-admin writes, security R37; the fall-back from= takes the path only, the name read from the Admin page itself) applied cleanly on Z1 (9 files, +61 -7).

- Unit: **425 of 425**. Browser, all pass (axe on NODE_PATH): admin-drawers, feedback, drawers, workshop, ux, routes, firstvisit, coldwalk, freshen-fails, two-writers, share-e2e and the usual set; my drawers walk passes at eight widths.
- **Q10 is resolved by Z2:** from=/admin/../../x&fromname=Up now gives "Sent with it: Page #/today" (left out). In my layout (the app build only, no Admin pages served) every from= is left out, so my probe's "names the page" cases now fail by design; admin-drawers, which serves real Admin pages, checks the named page, a crafted fromname (ignored), an unknown path and an off-site path, and passes.

No findings.
