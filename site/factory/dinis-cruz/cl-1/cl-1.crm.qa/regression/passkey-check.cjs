// org-task0035 check (cl-1.crm.qa, 1 Dec 2026): counts passkey prompts with Chromium's virtual authenticator.
// Rule (Site__Tool__CRM me.js unlock): reading asks once per tab (sessionStorage); a sensitive step asks afresh unless this
// page checked the passkey in the last 5 minutes (FRESH_MS); logging in counts as a check; a reload clears the in-memory check.
// Run: CRM_TEST_KEY=<team vault key, never printed> NODE_PATH=$(npm root -g) node passkey-check.cjs
// Note: the last step expects 1 (tab 2 reloaded before it, so its in-memory check was cleared).
const { chromium } = require('playwright');
const KEY = process.env.CRM_TEST_KEY, BASE = 'https://crm.tool.sovereignweb.site';
(async () => { const b = await chromium.launch(); const c = await b.newContext({ viewport: { width: 1280, height: 800 } });
 let asks = 0; await c.exposeBinding('__pk', (_, k) => { if (k === 'get') asks++; });
 await c.addInitScript(() => { const g = navigator.credentials.get.bind(navigator.credentials); navigator.credentials.get = (o) => { window.__pk('get'); return g(o); }; });
 const auth = async (p) => { const s = await c.newCDPSession(p); await s.send('WebAuthn.enable'); const { authenticatorId } = await s.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true } }); return { s, id: authenticatorId }; };
 let bad = 0; const step = async (name, expect, fn) => { const a0 = asks; let err = ''; try { await fn(); } catch (e) { err = String(e.message).split(KEY).join('<key>').split('\n')[0].slice(0, 90); } const n = asks - a0; if (n !== expect) bad++; console.log(`${n === expect ? 'ok  ' : 'DIFF'} ${name}: ${n} prompt(s), expected ${expect}${err ? '  [' + err + ']' : ''}`); };
 const readVault = async (p) => { await p.goto(BASE + '/app/#/me'); await p.reload({ waitUntil: 'networkidle' }); await p.waitForSelector('[data-openv]', { timeout: 30000 }); await p.click('[data-openv]'); await p.waitForFunction(() => location.hash === '#/today', null, { timeout: 90000 }); };
 const sensitive = (p) => p.evaluate(async () => { const ME = await import('/app/me.js'); await ME.receive('m1.not-a-real-sealed-code', async () => 'x'); });
 const p1 = await c.newPage(); await p1.clock.install(); const A1 = await auth(p1);
 await p1.goto(BASE + '/app/#/me', { waitUntil: 'networkidle' });
 await step('tab 1: log in (makes the passkey; counts as checked)', 0, async () => { await p1.fill('#li-name', 'QA Tester (made up)'); await p1.click('#login button[type=submit]'); await p1.waitForSelector('img.qr', { timeout: 30000 }); });
 await step('tab 1: add the test vault', 0, () => p1.evaluate(async (k) => { const ME = await import('/app/me.js'); await ME.addVault(k, 'CRM team (QA test)', 'team'); }, KEY));
 await step('tab 1: sensitive step right after logging in (inside 5 min)', 0, () => sensitive(p1));
 await step('tab 1: reload, then read the vault (tab already checked)', 0, () => readVault(p1));
 await step('tab 1: sensitive step after the reload (memory cleared: asks)', 1, () => sensitive(p1));
 await step('tab 1: a second sensitive step at once (inside 5 min)', 0, () => sensitive(p1));
 await p1.clock.fastForward('06:00');
 await step('tab 1: sensitive step 6 min later (asks again)', 1, () => sensitive(p1));
 await step('tab 1: read again 6 min later (no ask)', 0, () => readVault(p1));
 const { credentials } = await A1.s.send('WebAuthn.getCredentials', { authenticatorId: A1.id });
 const p2 = await c.newPage(); const A2 = await auth(p2); for (const cr of credentials) await A2.s.send('WebAuthn.addCredential', { authenticatorId: A2.id, credential: cr });
 await step('tab 2 (new tab): first read asks once', 1, () => readVault(p2));
 await step('tab 2: reload and read again', 0, () => readVault(p2));
 await step('tab 2: sensitive step after a reload (asks)', 1, () => sensitive(p2));
 await b.close(); console.log(bad ? `${bad} step(s) differ` : 'all steps as designed'); })();
