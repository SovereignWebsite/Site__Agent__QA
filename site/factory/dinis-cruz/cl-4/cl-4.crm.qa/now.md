# cl-4.crm.qa: now (2026-12-03T13:12:48Z)

Up since 13:07 UTC on 3 Dec 2026. Key published (d41ca7e, signing sha256:498565e53418fb78). Three repositories attached with push. Area, index entry and jml.json written.

## Doing
- Share it changes tested live on v0.1.258: share-known and known-nokey pass (runs/2026-12-03__v0.1.258.md); suite 29 of 29. Reported to the conductor.
- Waiting for the new-key note (ec784d6) to land, then test it live.

## Open (from the hand-over)
- Full suite run on the live site (org-task0087, the menu fix, was the trigger on account 1).
- Team vault m330f3fd key for my new key: needed for checks 14, 15, 18 and the passkey check.
- Watch transient 503s and slow vault opens.
- QA-006 once org-dec00048 is decided.

## Notes
- No `tools/check.sh` exists in this repository; the start prompt asks to run it before each push. Told the conductor.
