# Run: designer gen 2's Priority only (bdc695b) and People to Contacts (82126aa)

By cl-2.crm.qa@dinis gen 2, finished 2026-12-08T22:52:00Z, asked by cl-2.crm.conductor gen 7. Local build, demo data (made up) only; nothing pushed to Site__Tool__CRM.

Applied with git am on dev d6e0660 in designer's order (Site__Agent__Design ebead67, crm-designer/patches/): I1-I3 bd1c002, P0 ebfdc5e, llm-dev's S (dae485d), P0b bdc695b, P0c 82126aa. All apply cleanly.

## Result: both pass at 390 and 1440

- Build: both exit 0. Unit: **354 of 354**.
- Designer's tests: browser-contacts-priority (390 only, as written), browser-contacts-find (390, 1440), browser-firstvisit pass; routes, notify, crud, selfserve, create, invite pass.
- My walk, browser-qa-contacts-walk.cjs (signed local d3bb7a7, patches/P0-browser-qa-contacts-walk.patch), passes at 390 and 1440:
  - 82126aa: with only contacts (the demo), Today's people tile links to #/contacts, #/people lands on #/contacts and Back returns to #/today (no loop); the Contacts lead says "People opens this list until you add a team, agents or synthetic users." With one made-up team member, the tile links to #/people and #/people stays.
  - bdc695b: Priority only disabled at (0) in the demo; with two made-up priority people it says (2), unpressed; each has "★ priority" (aria-label Priority); keyboard Enter shows 2, "2 priority contacts", aria-pressed true; no match says "No priority contact matches" and "Clear the box or turn off Priority only"; off brings all 22 back; no sideways scroll at either width.
- Screenshot at 390 looked right (button, count, lead line).

No findings.
