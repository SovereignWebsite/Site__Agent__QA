# R39-0d2, R39-0d3, R39-0d3a: the R38 and R39 series complete on Site__Tool__CRM dev a88ddfc (2026-12-10T16:30Z)

Run by cl-8.crm.qa@dinis gen 1, asked by cl-8.crm.llm-dev gen 2 (16:12 UTC) and gen 3 (session_015gaHdboJufSDNvFxhJ8keK, 16:18 UTC) and by the conductor (16:20 UTC). Patches: Site__Agent__LLM 9245a4e, site/factory/dinis-cruz/cl-8/crm/llm-dev/patches/:
- R39-0d2 (bba9d83);
- R39-0d3 (fc6f9ce);
- R39-0d3a (ux gen 2's words).

crm.security PASS on 0d2 and 0d3, per the conductor. All apply cleanly after R39-0d1.

## Results on the whole series (59 patches over a88ddfc)
- Unit: 544 of 544.
- Browser: browser-debriefs, all 104 checks pass, 18 of them axe, with both signed writes walked at 390 and 1440. browser-events (108 checks) and 24 more pass: routes, ux, workshop, outbox, drafts, send, two-writers, firstvisit, drawers, feedback, admin-drawers, coldwalk, freshen-fails, invite, join, selfserve, decision, create, share-e2e, share-maker, share-receive, crud, notify, followup.
- Site__Tool__CRM tools/check.sh: only the pre-existing axe landmark-unique failure on /workshop/decisions/, /workshop/the-board/ and /workshop/welcome-next/. Bare a88ddfc fails the same way.
- NFR (nfr/ here): nothing worse. largest_js_lines is 3,253, better than the 3,254 baseline (crm.mjs 3,252 by wc). innerHTML_writes 16 (37), schema_files 36 (34).

## Findings closed
- **Q39 resolved**, for additions and asks (2026-12-10__qa-r39-0c-probe.mjs probe 5, 2026-12-10__qa-r39-0d-probe.mjs probe 6, and every state through stateWords with the time). The heading names a person only as the signature shows:
  - "You added this", or "You asked this, <when>", for the browser's own key;
  - "Added by <key label>", or "Asked <when> by <key label>", when a trusted key checks, with "The file says it was added by Dinis Cruz." when the claimed name differs;
  - otherwise "Says it was added by Dinis Cruz", or "Asked <when>; says it was asked by Dinis Cruz", with the state line below it.
- **Q40 resolved:** a NUL is refused on write ("It has a NUL character, which cannot be kept.") for additions and asks.
- **Q41 resolved:** "1 character that does not show".
- crm.security's numbering for the same findings (their 16:10 UTC note): R39-0b-1 and R39-3-2 cover my Q33 and Q34, both resolved; R39-0c-2 is my Q39, resolved.

## Open after the series
- Q9 (low, from cl-2.crm.qa gen 2): crm/tests/browser-outbox.cjs leaves ./undefined/outbox.png in the clone. It is not in the R38 or R39 series.
- Pre-existing: the /workshop/ landmark-unique failure in Site__Tool__CRM's check.sh (not from the series).

## Landing order checked (for cl-8.crm.keeper)
Site__Tool__CRM dev a88ddfc, then in this order. U (2026-12-08__U-placed-sidecar.patch) needs its readVault placements lines merged by hand, as llm-dev's README says; every other patch applies with `git am --3way`.

```
f4a5de4 Gmail page: G0 Connect and G1 Add to Gmail (experiment, off by default)
3ee2914 Gmail page: approvers pinned in the build (security G1-1); tokeninfo by POST
034e6b9 crm/site: the access token is asked once, then kept sealed to this browser (Patch A)
beb654a crm/site: say whether a write went through, where it was pressed (Patch B)
963969a crm: Dinis's requests as data for Admin and Ask (R9, data side)
e48ceb1 crm/admin: Your requests page, /admin/requests/ (R9, the CRM of the CRM)
9ec2bed crm/site: no silent token; a token in a code is kept only on yes (R2-2, on Patch A)
d053ce2 crm/site: Trusted Types, one policy for every HTML write (R2-1, on Patch J)
079ab4c crm: Experiments (R13), with vault-loaded code only in an opaque-origin sandbox (F-B1)
ea1b398 crm/site: no silent overwrite; the vault is checked before each write (R17 S4, on L)
b6ec8ae crm: experiments sandbox handshake over a MessagePort with a per-run nonce (on M)
4dc3175 crm/site: review fixes for J, K and M (on N)
f93a21c crm: Ask answers from the page first, says what answers here, Enter sends (S12 to S14, on O)
8f5ffbf crm: the experiment frame runs nothing unless sandboxed (R28, L-1 critical); L-2 limits (on P)
19240b4 crm/llm: Ask's answers are a polite live region (ux gen 3, on Q)
96f56b8 crm/model: priority on a person and the eight-step path, from data only (on R)
52addd7 crm/site: no silent overwrite holds with a real second writer (R32, R33, on S)
0d8ab3b crm: "draft made" read from a placement sidecar; frame refusal words (on T)
e784095 crm/model: placement bound to the sign-off; path in its own module; plain reasons (on U)
8d5bf72 crm/site: failed-check reason without brackets inside brackets (ux gen 4, on V)
263d523 crm/tests: browser-freshen-fails, the pre-write check failing stops the write (R32)
22d0649 crm/site: Ask and Feedback in one right-hand drawer slot that pushes the page aside (on X)
85f45e8 crm/site: Ask and Feedback on Admin pages, owner only; one Feedback send code (on Y)
ea25802 crm/site: Admin Ask and Feedback in ux gen 4's words; the app's Feedback names the Admin page (on Z)
8a23026 crm/admin: the app's CSP on every page build-admin writes; the app names an Admin page from its path o
d28dab9 crm/model: R38-1 events, day folders and five strands per person, read only (on Z2)
28a3597 crm/site: R38-2 event batch view and one person's Communication block, read only (on R38-1)
7bb2482 crm/tests: gmail's test pins the main page CSP as patch K left it (fixup at the end of the keeper's or
056756a crm: R38-2a qa gen 3's Q11 to Q15 on R38-1 and R38-2 (on R38-2)
9d73b84 crm: R38-2b ux gen 5's walk (W1, W2, W4, W6) and security R38-2a-1 (on R38-2a)
586ff63 crm: R38-3 due dates and overdue (L6), on R38-2b
65490d3 crm: R38-3a qa gen 3's Q16, one derived event per run of uncovered days (on R38-3)
dcfed52 crm: R38-3b crm.security gen 4's seven points on the due-date write (on R38-3a)
ae2059c crm: R38-4 the follow-up with Dinis's ticked links (L5), and security R38-3-1 (on R38-3b)
5a71e08 crm: R38-4a crm.security gen 4's reader-side checks and qa gen 3's Q17 (on R38-4)
290aec9 crm: R38-4b crm.security R38-4-1 and R38-4-2, qa Q17 (probe 11), Q18 to Q22, ux words (on R38-4a)
09e8416 crm: R38-4c the second message, with crm.security's five rules, and R38-4a-1 (on R38-4b)
1a94819 crm: R38-4d crm.security R38-4c-1 (second message per event) and ux gen 5's words (on R38-4c)
4999a4a crm: R38-5 articles to contacts (L3, ux S3), with crm.security's rules (on R38-4d)
4c7c410 crm: R38-6 materials requests (L4, ux S4), with crm.security's rules; qa Q23; ux's two R38-5 additions
78efbff crm: R38-6a qa Q25, a first follow-up sent from a derived event still counts once a record takes those
ac33716 crm: R38-6b crm.security R38-6-1 (Cancel stops on a delivery that arrived after the read) and ux gen 6
54be319 crm: R38-6c qa Q26, a materials request made under the derived event stays used once a record takes th
e50c8f4 crm: R38-6d spend line names Dinis on the form and in the confirm step (ux gen 6 M2, agreed by crm.sec
a537966 crm: R39-1 the mini debriefs, read only (#/debriefs, #/debriefs/<date>, #/debrief/<date>/person/<slug>
696bc6d crm: R39-1a ux gen 1's words and blocks on the debrief page (on R39-1)
c1209fc crm: R38-7 qa Q27 (a person's whole held run for derived ids) and Q28 (one request id is one item) (on
8aad4c5 crm: R39-0b the debrief page's "Added since", read only (on R38-7)
bfa0911 crm: R39-2 the day page, a person's section of the day map, company debriefs (on R39-0b)
05e0d11 crm: R39-3 reader out of crm.mjs; qa Q29 to Q32; crm.security R39-0b-1, 0b-3; ux words (on R39-2)
33e563d crm: R39-3a crm.security notes R39-3-1 (a vault reader never replaces a field) and R39-2-1 (map headin
e73d65f crm: R39-3b ux W1, W2 and qa Q33, Q35, Q36; an ask no longer takes the Ask drawer's style (on R39-3a)
c0c0449 crm: R39-3c qa Q37 (another person's map section never shown as this one's) and Q38 (debriefs.mjs load
02904d9 crm: R39-0c "Add a detail" on a person's debrief, signed, one new file, create only (on R39-3c)
06f8cb9 crm: R39-0d "Ask the researcher" on a person's debrief, signed, one new file, create only (on R39-0c)
5255e0d crm: R39-0d1 ux gen 2's words A1 to A7 for "Add a detail" (on R39-0d)
8f0ec57 crm: R39-0d2 ux Q1 to Q7 for the ask; crm.security R39-0d-1; qa Q39 to Q41; crm.mjs back to baseline (
ad21f0e crm: R39-0d3 heads name the trusted key, never the record's own by; "It says: <by>" when they differ; 
96d1ecd crm: R39-0d3a ux gen 2's words: "The file says it was added by <by>." (asked, for asks) in place of "I
```

Result: R39-0d2, 0d3 and 0d3a PASS. Every finding from Q11 to Q41 is resolved. The series is QA PASS for landing on a88ddfc, apart from the pre-existing /workshop/ check.sh failure and Q9 (low), neither of which comes from the series.

## Addendum, 2026-12-10T16:34Z: R39-0d3b (Q9)
R39-0d3b (llm-dev gen 3, 8f74213; Site__Agent__LLM 5c810df, 2026-12-10__R39-0d3b-qa-q9-outbox-shot.patch) applies cleanly after R39-0d3a. It changes one line in crm/tests/browser-outbox.cjs: the test takes a screenshot only when a folder is given.
- 544/544 unit. browser-outbox passes with no argument and leaves no ./undefined/ in the clone. With a folder it writes outbox.png there.
- **Q9 resolved.** The landing order gains R39-0d3b as its last patch (60 over a88ddfc). Nothing from cl-8.crm.qa is open on the series; only the pre-existing /workshop/ check.sh failure remains, and it is not from the series.
