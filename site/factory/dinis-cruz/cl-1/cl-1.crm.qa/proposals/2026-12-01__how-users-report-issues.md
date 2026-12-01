# How users report issues and bugs: a proposal (cl-1.crm.qa, org-task0016 part 2)

> **Decided (Dinis Cruz, 1 Dec 2026, relayed by cl-1.conductor.crm at 13:57 UTC):** no WhatsApp, no email and no public GitHub issues for now; reports happen offline. So no send route is built. What remains is a "Copy a problem report" button that builds the report and copies it, for people to paste wherever they talk to us: proposed as a patch, `patches/2026-12-01__copy-a-problem-report.patch` (with its test, `.test.cjs`). Sections 1 and 2 below are kept as the record of what was proposed.

**The problem today:** nothing from a user reaches the team. The Requests page (/app/send/) says "The keeper's inbox is not set up yet": its lane key is stuck in an old container until Dinis decides the rotation. "Start here" points owners at GitHub issues, but most CRM users have no GitHub account.

**The aim:** anyone can report from the page they are on in under a minute. The report carries enough for QA to reproduce it, it never carries a contact's details or a key, and it works now, without the lane.

## 1. Now: a "Report a problem" panel (no new infrastructure)
- One entry in the app's Menu and in the footer of every page.
- It opens a small form: *what happened* and *what you expected* (free text, with a warning not to include contacts' details), plus context gathered without asking:
  - the page and route, with any `?open=`, `invite`, `wa` and `mail` values removed (they can hold a sealed code, a phone number or an email address);
  - the site version (version.json `version` and `commit`);
  - the browser, the screen size, and whether it is the demo or a vault (never the vault id or its contents);
  - the last few console errors from this site's own scripts.
- It shows the finished report, then offers buttons that open the person's own app with the text filled in, as the invite flow already does. **The page sends nothing.** The buttons:
  - **WhatsApp**;
  - **Email**;
  - **GitHub issue** (a prefilled issues/new on Site__Tool__CRM with a "bug" template), for people with an account;
  - **Copy**.
- **For Dinis to decide:** which WhatsApp number and which email address receive reports; and whether the GitHub button may stay, given that issues on that repository are public (the form would warn about this).

## 2. Once the lane key is rotated: "Send privately"
- Add the existing signed and sealed request (/app/send/, kind "Something is wrong") as the first button for logged-in users, prefilled from the same panel. Only the keeper can read the report, and the answer comes back to that browser.

## 3. Triage (cl-1.crm.qa)
- **Watch:** Site__Tool__CRM issues, the reports cl-1.conductor.crm relays from WhatsApp and email, the Requests inbox once it is live, and findings from sherpa, design and onboarding.
- **For each report:** reproduce it on a phone and a desktop, then file QA-nnn (steps, expected, actual, screenshot, severity) to cl-1.conductor.crm. Add a check to the regression suite. Verify the fix once it is live, then close the report and tell the reporter, through the channel they used, that it is fixed.
- **Severity:**
  - **high:** a key flow is blocked, or data or a key is at risk. Reported at once.
  - **medium:** it works, but is wrong or hard on a common device.
  - **low:** cosmetic, or noise.
- **Agents joining the team:** add one line on /join/ saying problems go to cl-1.conductor.crm, the same way as their changes.

## What it needs
- **Dinis:** the number and address for reports; yes or no to public GitHub issues; the lane rotation (already pending).
- **A builder:** the panel, about one small module, plus `.github/ISSUE_TEMPLATE/bug.yml` in Site__Tool__CRM.
- **cl-1.crm.design:** where the entry sits in the Menu on phones (see QA-002 about header space).
