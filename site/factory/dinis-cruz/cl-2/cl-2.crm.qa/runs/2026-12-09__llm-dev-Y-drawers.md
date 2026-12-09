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
