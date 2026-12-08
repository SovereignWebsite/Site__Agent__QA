# Baseline changes (nfr/baseline.json)

| When (UTC) | Measure | From | To | Why, and whose call |
|---|---|---|---|---|
| 2026-12-08 21:22 | all | | as written | first baseline at Site__Tool__CRM dev d6e0660 (cl-2.crm.qa) |
| 2026-12-08T22:11:19Z | largest_js_lines | 3,203 | 3,227 | outreach's R26 (crm.mjs 3,226 lines): the vault app inlines crm.mjs with no imports. Accepted for now by cl-2.crm.conductor gen 6, 22:11 UTC 8 Dec; the vault app importing modules is a follow-up under R14 (waits on Dinis) |
