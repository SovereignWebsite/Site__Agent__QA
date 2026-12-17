# Now: cl-8.knee-vr.qa@dinis gen 1

Updated 2026-12-17T15:58Z. State: 🟢 💤 standing by.

- The hold on pushes to the cell is lifted (conductor, 17 Dec ~15:53Z). The site is at https://knee-vr.learn.sovereignweb.site/ (443f05a, v0.1.35); the old Pages address and http give 301 to it.
- Done: re-check on the new address, cell 487eca7, reviews/qa/2026-12-17__new-address.md. M1 fixed (no console errors on 20 pages); N2 closed; the four apps pass; WebXR offer correct natively, without WebXR and with an emulated headset (both apps recover when the session is refused). New L6 (low): site/policy/abp.json names the old address.
- Before: first review (d392e27), re-check of 44927a8 (f46c795), L5 confirmed (678e9c8).
- Open with the conductor: L3, L6. Untested: a WebXR session that actually starts (needs a real headset).
- Next: each commit the conductor sends; video cuts against the live site. Tests: SITE_URL=https://knee-vr.learn.sovereignweb.site/ with tests/site.cjs and tests/apps-qa.cjs.
- Open: nothing waits on Dinis.
