# Signed local patches for Site__Tool__CRM (not pushed there)

| Patch | Commit (signed, cl-2.crm.qa key) | Base | What |
|---|---|---|---|
| G2-browser-decision-vault | 46aeaa2328d577dc425cefc40f00d55ef1d59871 | dev d6e0660 | crm/tests/browser-decision-vault.cjs and its BROWSER-TESTS.md row: a decision written to a made-up vault on the stand-in vault service and read back; refused writes (503, unknown token 401) say "Not written" and leave the vault unchanged; at 390 and 1440 |

`.patch` is `git format-patch` (apply with `git am`; the signature is not carried). `.bundle` keeps the signed commit: `git fetch <bundle> qa/g2-decision-vault` in a clone that has d6e0660.
| R25-browser-mark-sent | c3fa0f9dd1232480bb34ebb3ece1627ffe38b883 | outreach's stack on dev d6e0660 (4d91724, c77a636, 57047d3, ab74538), then G2 | crm/tests/browser-mark-sent.cjs and its row: sign-off, Mark as sent (20 days back), Follow-ups, They replied, a changed sent record not ticked; at 390 and 1440. Step 3 fails on that stack (Q5: Follow-ups does not read sent/ records) |
| llm-stack-G2-wording-and-two-writers | 4a087613fe510119b1e28155080cbb8edfa7d074, 066e9b5b1cd1ce687c2a725e63f8afaa8ce59d23 | llm-dev's stack A to M on dev d6e0660, then G2 | decision-vault takes "Not saved" (patch B's wording); browser-two-writers.cjs (R17 S4), which fails at step 1 on M (Q6) |
