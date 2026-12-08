# Signed local patches for Site__Tool__CRM (not pushed there)

| Patch | Commit (signed, cl-2.crm.qa key) | Base | What |
|---|---|---|---|
| G2-browser-decision-vault | 46aeaa2328d577dc425cefc40f00d55ef1d59871 | dev d6e0660 | crm/tests/browser-decision-vault.cjs and its BROWSER-TESTS.md row: a decision written to a made-up vault on the stand-in vault service and read back; refused writes (503, unknown token 401) say "Not written" and leave the vault unchanged; at 390 and 1440 |

`.patch` is `git format-patch` (apply with `git am`; the signature is not carried). `.bundle` keeps the signed commit: `git fetch <bundle> qa/g2-decision-vault` in a clone that has d6e0660.
