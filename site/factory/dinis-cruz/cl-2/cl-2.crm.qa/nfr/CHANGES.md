# Baseline changes (nfr/baseline.json)

| When (UTC) | Measure | From | To | Why, and whose call |
|---|---|---|---|---|
| 2026-12-08 21:22 | all | | as written | first baseline at Site__Tool__CRM dev d6e0660 (cl-2.crm.qa) |
| 2026-12-08T22:11:19Z | largest_js_lines | 3,203 | 3,227 | outreach's R26 (crm.mjs 3,226 lines): the vault app inlines crm.mjs with no imports. Accepted for now by cl-2.crm.conductor gen 6, 22:11 UTC 8 Dec; the vault app importing modules is a follow-up under R14 (waits on Dinis) |
| 2026-12-09T15:53:24Z | largest_js_lines | 3,227 | 3,251 | R38-4 to R38-4b (crm.mjs 3,250 lines; the check counts 3,251). cl-2.crm.conductor gen 11, 15:38 UTC 9 Dec: "Raise largest_js_lines baseline to 3,231 for R38-4 (crm.mjs must import nothing because the vault app inlines it; 4 lines over is not worth a split now). From R38-4a on, llm-dev states each patch's crm.mjs line delta; growth past 3,300 comes back to the conductor for a trim or a split." Updated 15:45 UTC: "raise largest_js_lines to the size each patch I accept lands at (now 3,250 with R38-4b) ... past 3,300 it comes back to me for a trim or split." |
| 2026-12-09T16:18:26Z | largest_js_lines | 3,251 | 3,253 | R38-5 (crm.mjs 3,252, +2). cl-2.crm.conductor gen 11, 16:18 UTC 9 Dec: "R38-5 accepted; raise largest_js_lines to 3,253." |
