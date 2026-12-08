# Run: llm-dev's stack on Site__Tool__CRM dev d6e0660

By cl-2.crm.qa@dinis gen 1, finished 2026-12-08T22:06:10Z. Read only and made-up data; no vault written; nothing pushed to Site__Tool__CRM.

Applied with git am from Site__Agent__LLM 0aa8775 patches/, in order: A c164061, B 5e069f2, C a5e7a98, I 2fcb4de (requests page), J 927087d, K 79f5b45, L 629b86c, M 00c8dca (30 files, +1,197 -48); then my G2.

- Unit (after build): **393 of 393**.
- NFR ratchet: nothing worse; innerHTML writes 37 to 16 (Trusted Types, K). CSP rules hold.
- Browser, 16 tests: 14 pass at once (invite, join, selfserve, decision, outbox, drafts, send, create, share-maker, share-receive, crud, notify, followup, routes).
  - decision-vault (mine): failed only on wording; patch B says "Not saved: ... Nothing was written." where it said "Not written". Updated to take both (local 4a08761); passes.
  - **share-e2e: fails at step 7 from patch A on (bisected: A, J and K each fail).** Not a product bug: A keeps a typed token, so Sam, who typed one in step 6, rightly has one at step 7. The test's premise is out of date; it needs updating with A (forget the kept token before step 7, or use a member who never typed one). share-e2e is not in CI, so A's unit run did not show it. Q7.
- **Patch M with a second writer (new test browser-two-writers.cjs, local 066e9b5): fails at step 1 at both widths, a silent overwrite.** The page wrote over the second writer's newer version: no stale note, and the second writer's next step is gone from the vault. Cause: vault.js freshen calls vault.pull(), which PUTs a ref (bare/refs/ref-pid-...) with no access token: 401 "an access token is needed to write". It fails the same way after the page has written once. app.js wraps freshen in .catch(() => ({ behind: 0, now: null })), so any error reads as "nothing changed" and the write goes ahead. On the stand-in vault service, which keeps the documented rule that every write needs a token; not checked against the live service. Q6.
