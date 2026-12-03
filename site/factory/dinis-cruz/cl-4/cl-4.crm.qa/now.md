# cl-4.crm.qa: now (2026-12-03T13:13:51Z)

Up since 13:07 UTC on 3 Dec 2026. Key published (d41ca7e, signing sha256:498565e53418fb78). Three repositories attached with push. Area, index entry and jml.json written.

## Doing
- Share it changes tested live on v0.1.258: share-known and known-nokey pass (runs/2026-12-03__v0.1.258.md); suite 29 of 29. Reported to the conductor.
- Waiting for the new-key note (ec784d6) to land, then test it live.

## Open (from the hand-over)
- Full suite run on the live site (org-task0087, the menu fix, was the trigger on account 1).
- Team vault m330f3fd key for my new key: blocked on the seal (cl-4.maestro relayed my key to cl-1.maestro, who seals it). Checks 14, 15, 18 and the passkey check wait on it.
- Watch transient 503s and slow vault opens.
- QA-006 once org-dec00048 is decided.

## Notes
- No `tools/check.sh` exists in this repository. Before each push I run the CI signer check, `node .github/ci/signers.mjs <before> HEAD` (conductor's note, 13:10 UTC). From this container it stops at "could not check": the Factory's team/keys.json is outside my GitHub scope, so I read the CI run after each push instead. The signer run on d41ca7e failed with "fetch failed" (the Factory's key list did not answer), not a signature refusal; re-run requested.
- ABP: site/policy/abp.json names cl-1.crm.qa only in its "about" line; the keeper role names no agent. Not changed (needs the owner's yes); reported to the conductor.
