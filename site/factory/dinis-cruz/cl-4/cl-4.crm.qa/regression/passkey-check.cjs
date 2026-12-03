// Passkey rule check (cl-1.crm.qa, kept by cl-4.crm.qa; org-task0035, org-task0042), on the live site with the team vault and Chromium's
// virtual authenticator, counting every prompt. The rule (Site__Tool__CRM crm/site/me.js unlock, since v0.1.105):
// reading asks once per browser session (at most 8 hours), shared with other open tabs; a step (a sealed code, signing a
// key record, an approval, a decision's answer, opening a vault marked confidential) asks every time; logging out locks
// every tab. A confidential vault is not tested here: this agent holds none, by rule.
// Run: CRM_TEST_KEY=<team vault key, never printed> NODE_PATH=$(npm root -g) node passkey-check.cjs [base] [device]
const { chromium, devices } = require('playwright');
const KEY = process.env.CRM_TEST_KEY, BASE = (process.argv[2] || 'https://crm.tool.sovereignweb.site').replace(/\/$/, '');
(async () => { const b = await chromium.launch(); const c = await b.newContext(devices[process.argv[3] || 'Desktop Chrome']);
 let asks = 0; await c.exposeBinding('__pk', (_, k) => { if (k === 'get') asks++; });
 await c.addInitScript(() => { const g = navigator.credentials.get.bind(navigator.credentials); navigator.credentials.get = (o) => { window.__pk('get'); return g(o); }; });
 const auth = async (p) => { const s = await c.newCDPSession(p); await s.send('WebAuthn.enable'); const { authenticatorId } = await s.send('WebAuthn.addVirtualAuthenticator', { options: { protocol: 'ctap2', transport: 'internal', hasResidentKey: true, hasUserVerification: true, isUserVerified: true, automaticPresenceSimulation: true } }); return { s, id: authenticatorId }; };
 let bad = 0; const step = async (name, expect, fn) => { const a0 = asks; let err = ''; try { await fn(); } catch (e) { err = String(e.message).split(KEY).join('<key>').split('\n')[0].slice(0, 90); } const n = asks - a0; if (n !== expect) bad++; console.log(`${n === expect ? 'ok  ' : 'DIFF'} ${name}: ${n} prompt(s), expected ${expect}${err && n !== expect ? '  [' + err + ']' : ''}`); };
 const readVault = async (p) => { await p.goto(BASE + '/app/#/me'); await p.reload({ waitUntil: 'networkidle' }); await p.waitForSelector('[data-openv]', { timeout: 30000 }); await p.click('[data-openv]'); await p.waitForFunction(() => location.hash === '#/today', null, { timeout: 90000 }); };
 const stepCall = (p) => p.evaluate(async () => { const ME = await import('/app/me.js'); await ME.receive('m1.not-a-real-sealed-code', async () => 'x'); });
 const p1 = await c.newPage(); await p1.clock.install(); const A1 = await auth(p1);
 await p1.goto(BASE + '/app/#/me', { waitUntil: 'networkidle' });
 await step('tab 1: log in (makes the passkey)', 0, async () => { await p1.fill('#li-name', 'QA Tester (made up)'); await p1.click('#login button[type=submit]'); await p1.waitForSelector('img.qr', { timeout: 30000 }); });
 await step('tab 1: add the test vault', 0, () => p1.evaluate(async (k) => { const ME = await import('/app/me.js'); await ME.addVault(k, 'CRM team (QA test)', 'team'); }, KEY));
 await step('tab 1: read the vault (session already open from log in)', 0, () => readVault(p1));
 await step('tab 1: a step (sealed code) asks', 1, () => stepCall(p1));
 await step('tab 1: a second step at once asks again', 1, () => stepCall(p1));
 await p1.clock.fastForward('06:00');
 await step('tab 1: read again 6 min later and after a reload', 0, () => readVault(p1));
 const { credentials } = await A1.s.send('WebAuthn.getCredentials', { authenticatorId: A1.id });
 const p2 = await c.newPage(); const A2 = await auth(p2); for (const cr of credentials) await A2.s.send('WebAuthn.addCredential', { authenticatorId: A2.id, credential: cr });
 await step('tab 2 (new tab, tab 1 open): read without asking (session shared)', 0, () => readVault(p2));
 await step('tab 2: a step asks', 1, () => stepCall(p2));
 await step('tab 1: lock (as log out does)', 0, () => p1.evaluate(async () => { (await import('/app/me.js')).lock(); }));
 await step('tab 2: read after the lock asks once', 1, () => readVault(p2));
 await step('tab 2: read again', 0, () => readVault(p2));
 await b.close(); console.log(bad ? `${bad} step(s) differ` : 'all steps as the rule says'); process.exit(bad ? 1 : 0); })();
