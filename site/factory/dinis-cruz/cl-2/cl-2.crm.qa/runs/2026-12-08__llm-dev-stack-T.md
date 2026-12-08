# Run: llm-dev gen 3's stack A to T on Site__Tool__CRM dev d6e0660 (R32, R33)

By cl-2.crm.qa@dinis gen 2, finished 2026-12-08T22:28Z. Made-up data on the stand-in vault service only; no vault written; nothing pushed to Site__Tool__CRM.

Applied with git am from Site__Agent__LLM dev patches/ (site/factory/dinis-cruz/cl-2/crm/llm-dev/patches/), in order: A, B, C, requests-page (I), J, K, L, M, N, O, P, Q, R, S, T (T is llm-dev's signed 5e44bc4). All 15 applied cleanly: 38 files, +1,774 -66.

## Result: R32 and R33 fixed

- Build: build-site.mjs and vault-app/build.mjs exit 0.
- Unit: **411 of 411**.
- browser-two-writers (gen 1's test, carried in T): **passes** at 390 and 1440 (stale note, nothing lost, made again it is written, another file's change kept).
- browser-share-e2e (R33): **passes** at 390 (as shipped) and at 1440 (a local copy with only the width changed).
- **Freshen failure stops the write (R32's check): passes.** New test, mine: crm/tests/browser-freshen-fails.cjs (signed local 4ec7c34, patches/R32-browser-freshen-fails.patch). Three made-up failures at 390 and 1440: the service answers 500; only its writes answer 401 (the pull without its token, R32 as found); only the first request of the check is refused (in this build that is GET .../bare/refs/ref-pid-...). Each says "Not saved: the vault could not be checked for newer changes (...). Nothing was written; your change is kept here, so you can try again.", writes nothing, shows no stale note and offers Write again. 3 of 3 runs pass on T.
  - It bites: on patch S (T removed) all six cases fail with the raw error ("Not saved: POST /api/vault/batch/... failed (500)", and for the third case "Not saved: conflicts: crm/tasks/task0001.json"). In the stand-in, the batch write's compare-and-set still caught the third case, so no overwrite was seen there; the real service's behaviour on that path was not tested.
- Usual browser set, all pass: invite, join, selfserve, decision, outbox, drafts, send, create, share-maker, share-receive, crud, notify, followup, routes; decision-vault (gen 1's G2 plus its wording fix, applied with -3 on T) passes.
- NFR ratchet (nfr/nfr-check.mjs): **one flag**, largest_js_lines 3,265 against baseline 3,227. crm/model/crm.mjs goes 3,202 to 3,264 at **patch S** (priority and path), not T; T does not touch it. innerHTML writes 37 to 16 (better); every other measure the same. With outreach's R26 (+24, accepted 22:11 UTC) on the same file, the two stacks together would put crm.mjs near 3,288.

## Findings for the conductor (rows for requests.md)

- Q8 (medium, llm-dev): patch S grows crm/model/crm.mjs by 62 lines (3,202 to 3,264), over the NFR baseline 3,227 (R14 ratchet; R26 is the same file). Ask: split priority and path out of crm.mjs, or the conductor raises the baseline as for R26.
- Q9 (low, test harness, already on dev d6e0660): crm/tests/browser-outbox.cjs saves its screenshot to process.argv[2] + '/outbox.png'; run with no argument, as the usual set does, it writes ./undefined/outbox.png in the clone. Ask: skip the screenshot when no folder is given.

## Then A to W (the conductor's change, 22:23 UTC): passes, Q8 gone

Finished 2026-12-08T22:35:58Z. U (f923abc), V (ee431ec) and W (4c91bb9) from Site__Agent__LLM d9cefe6 applied cleanly on A to T over d6e0660 (8 files, +129 -68).

- Build: both exit 0. Unit: **412 of 412**.
- Browser, all pass: two-writers (390, 1440), share-e2e (390, and 1440 by local copy), browser-freshen-fails (mine, 3 of 3 runs; W's reason words still match "Not saved: the vault could not be checked for newer changes (...)"), decision-vault, invite, join, selfserve, decision, outbox, drafts, send, create, share-maker, share-receive, crud, notify, followup, routes.
- NFR ratchet: **nothing worse**. Patch V moves the path into crm/model/path.mjs (86 lines): crm.mjs 3,210 lines, largest_js_lines 3,211 (baseline 3,227), so **Q8 is resolved by V**. innerHTML writes 16 (baseline 37).
- Q9 stands (dev's outbox test, not this stack).
- Not checked here: the cpSync rebase between outreach's and llm-dev's stacks in build-site.mjs (the conductor's landing note).

## Then X (llm-dev 878bd02, 2026-12-08T22:39:35Z)

X adds only crm/tests/browser-freshen-fails.cjs, byte-identical to my 4ec7c34. On A to X: 412/412 unit; browser-freshen-fails, two-writers and share-e2e pass; the rest as on W (X touches no other file).
