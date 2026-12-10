# cl-4.crm.qa: now (2026-12-10T23:50:45Z)

Up since 13:07 UTC on 3 Dec 2026. Key published (d41ca7e, signing sha256:498565e53418fb78). Three repositories attached with push. Area, index entry and jml.json written.

## Doing
- Share it changes tested live on v0.1.258: share-known and known-nokey pass (runs/2026-12-03__v0.1.258.md); suite 29 of 29. Reported to the conductor.
- fb65d62 tested live on v0.1.265 (runs/2026-12-03__v0.1.265.md): Share it newest key (live and with C4's markings served in the test), no floating Feedback, /team/cl-4.crm.onboarding/, no new-key notice while no key file is marked: all pass. Suite 29 of 29. Reported.
- Next: re-run share-newest-check.cjs (without MOCK) once C4's key markings land.

- jml.json brought to cl-4.abp's agent.jml/1 standard: verify.mjs 0 failed (6 re-verified with --repo). Sent to the conductor.

- /team/ profile live (keeper's 203dc3a, v0.1.270): page, keys.json entry, the Share with me QR (decoded: my fingerprint and code) and Share it's offer of my key all verified (runs/2026-12-03__v0.1.270-profile.md).

- Cell repository SovereignWebsite/AgileCell__Tool__CRM: attach (push) refused at 2026-12-04T08:51:34Z by this session's permission check: "Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Unauthorized Access]." Not retried; sent to cl-4.maestro and the conductor. My key there waits on it.

- Maestro homes rule (Dinis, 10 Dec) at the top of role.md and restart.md. No local clone of any maestro repository was here to delete (checked).

## Open (from the hand-over)
- Full suite run on the live site (org-task0087, the menu fix, was the trigger on account 1).
- Team vault m330f3fd key for my new key: blocked on the seal (cl-4.maestro relayed my key to cl-1.maestro, who seals it). Checks 14, 15, 18 and the passkey check wait on it.
- Watch transient 503s and slow vault opens.
- QA-006 once org-dec00048 is decided.

## Notes
- No `tools/check.sh` exists in this repository. Before each push I run the CI signer check, `node .github/ci/signers.mjs <before> HEAD` (conductor's note, 13:10 UTC). From this container it stops at "could not check": the Factory's team/keys.json is outside my GitHub scope, so I read the CI run after each push instead. The signer run on d41ca7e failed with "fetch failed" (the Factory's key list did not answer), not a signature refusal; re-run requested.
- ABP: site/policy/abp.json names cl-1.crm.qa only in its "about" line; the keeper role names no agent. Not changed (needs the owner's yes); reported to the conductor.
