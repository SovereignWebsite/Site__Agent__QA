# The CRM regression suite

`crm-smoke.mjs` checks the CRM's key flows on the live site, on a phone (iPhone 13) and a desktop (1280x800). Run it after every deploy of Site__Tool__CRM (each push to its dev branch runs its Pages workflow).

```
NODE_PATH=$(npm root -g) node crm-smoke.mjs [base-url] [out-dir]
```

| Check | Flow | What passes |
|---|---|---|
| 01-home | Home page | 200, an h1, a link to /app/, no sideways scroll |
| 02-demo-today | App opens | demo on Today; the page is no wider than the device (a too-wide element on a phone grows the layout width, so the check compares with the device width) |
| 03-board | Board | company links listed; one opens |
| 04-decision | Decisions | demo company o03 shows a decision with option buttons; choosing one records "Decided:" |
| 05-me-login | You page key | log in with a made-up name; fingerprint, public key text and QR image appear |
| 06-me-reload | You page key | the same fingerprint after a reload |
| 07-sealed-bad | Add a vault from a sealed QR | a code that is not sealed is refused with a clear message |
| 08-qr-noqr | Add a vault from a sealed QR | a picture with no QR code is refused with a clear message |
| 09-open-badkey | Open a vault | an invalid key gives a clear message, no raw error |
| 10-for-you | For you | the page renders for a logged-in browser |
| 11-vault-app | The vault app | the SG/Send vault app host answers |
| 12-phone-header | Phone layout | the sticky header takes at most 20% of the screen, on an iPhone 13 and an iPhone SE (a header that is not sticky passes) |
| 13-send-link | Demo send | "Review the draft" on Today opens the draft in the app (or, for an outside link, the page answers) |
| 14-real-open | Open a vault (real) | the team vault m330f3fd opens to Today within 15 s, with its name shown |
| 16-report | Copy a problem report | the footer button builds a report (invite values stripped, version shown), copies it exactly, fits the screen, and makes no request off the site |
| 17-requests | Requests page | a logged-in browser is shown as signed in on /app/send/, with no errors (QA-009 counted as known noise) |
| 18-real-work | Team vault | the Work board lists the open tasks and decisions; Today's "Also open" line gives the same counts; the board's heading matches the menu (QA-010) |
| 15-vault-app | The vault app (real) | a vault listed on You opens in the vault app (desktop), in a tab with no opener |

Every check also fails on a console error or an HTTP 4xx/5xx from the CRM's own host. A filed finding still waiting on a fix is listed in `KNOWN` in the script and shows as KNOWN, so a new failure still stands out.

**Not yet covered (waiting on a key):** the happy paths of adding a vault from a real sealed QR, opening a real vault, and opening it in the vault app. They need the non-confidential team vault m330f3fd sealed to this agent's browser key (cl-4: ask the conductor who reseals it). Until then the suite checks only that bad input is refused cleanly.

## passkey-check.cjs
Checks the passkey rule (org-task0035) with Chromium's virtual authenticator: reading asks once per tab, a sensitive step asks afresh unless the page checked the passkey in the last 5 minutes, logging in counts as a check, and a reload clears the in-memory check. It moves the clock on 6 minutes with Playwright's clock. Needs `CRM_TEST_KEY` as for checks 14 and 15.
