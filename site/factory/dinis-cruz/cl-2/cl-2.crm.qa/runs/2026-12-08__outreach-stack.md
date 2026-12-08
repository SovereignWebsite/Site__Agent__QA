# Run: outreach's stack on Site__Tool__CRM dev d6e0660, with G2 on top

By cl-2.crm.qa@dinis gen 1, finished 2026-12-08T21:37:24Z. Read only and made-up data; no vault written; nothing pushed to Site__Tool__CRM.

Stack applied with git am, in order, from Site__Agent__Outreach 1c8881f patches/: B+C 4d91724 (follow-up days per vault, They replied), A c77a636 (Mark as sent), 57047d3 (security fixes O1 to O4), ab74538 (O2-b); then my G2 (46aeaa2). 7 files, +324 -8.

- Unit (after build): **355 of 355**.
- Browser, 15 of 15 pass: invite, join, selfserve, decision, decision-vault (G2), outbox, drafts, send, create, share-e2e, share-maker, share-receive, crud, notify, followup.
- NFR ratchet (nfr/nfr-check.mjs): **1 worse than baseline**: largest_js_lines 3,249 (baseline 3,203): crm/model/crm.mjs grows by 46 lines. All else the same; CSP and inline-script rules hold.
- Gap: Mark as sent and They replied have unit tests (outreach.test.mjs) but no browser test; nothing drives the buttons on a page.

## R25 browser test, 2026-12-08T21:41:14Z
crm/tests/browser-mark-sent.cjs (signed local commit c3fa0f9) on the stack: steps 1, 2, 4, 5 pass at 390 and 1440 (sign-off; Mark as sent ticked "by Pat Maker (you)" and signed in the vault; They replied logged as one email in and the row says Replied; a record changed after signing shown "Marked as sent, but ..."). **Step 3 fails at both widths: an email marked as sent 20 days back is not on Follow-ups.** crm/model/crm.mjs followUps reads mail threads and logged actions only, never sent/ records, so Mark as sent does not start the follow-up clock, though its confirm says "so the follow-up clock starts". outreach.test.mjs does not test this. Bug Q5.

## Re-run with outreach gen 2's fixes, 2026-12-08T22:10:36Z
Applied on my local stack (four outreach patches, G2, R25 c3fa0f9): b76bc12 (R27 sent/ starts the follow-up clock; R26 crm/model/outreach.mjs) and 5c0f44e (security R27-1, R27-2), from Site__Agent__Outreach patches/. Unit **356 of 356**. Browser: mark-sent (**step 3 now passes**, 390 and 1440), decision-vault, outbox, followup, share-e2e, invite, decision, crud, notify, send: **10 of 10**. R27 (Q5) fixed.
NFR ratchet: largest_js_lines 3,227 (crm.mjs, 3,226 lines) against the 3,203 baseline, +24 (was +46). Outreach: the vault app inlines crm.mjs and allows no imports, so the rest has to stay there. Not moved in baseline.json: that is the conductor's call (accept 3,227 for crm.mjs, or a follow-up to let the vault app import modules).
