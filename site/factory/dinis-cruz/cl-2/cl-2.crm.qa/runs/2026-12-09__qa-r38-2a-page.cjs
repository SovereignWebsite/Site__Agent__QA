// cl-2.crm.qa gen 3: R38-2a page probe, made-up data only. Usage: node r38-2a-page.cjs <crm clone> (built)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const BUILD = path.join(process.argv[2], 'crm/_build/site'), PORT = 8772;
const server = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: BUILD, stdio: 'ignore' });
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const G = JSON.stringify({ schema: 'crm.gathering/1', id: 'made-up', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z' });
const SETS = {
  outside: { 'crm/gatherings/made-up.json': G, 'days/2026-12-09/people/ada-x/record.json': rec('Ada'), 'days/2026-12-11/people/cy-z/record.json': rec('Cy'), 'crm/gatherings/broken.json': '{ no' },
  none: { 'days/2026-13-45/people/ada-x/record.json': rec('Ada'), 'days/2026-12-09/people/<img src=x onerror=alert(1)>/record.json': rec('X') },
  brokenonly: { 'days/2026-12-09/people/ada-x/record.json': '{oops' },
};
(async () => {
  await new Promise((r) => setTimeout(r, 600)); const b = await chromium.launch(); let bad = 0;
  try { for (const [name, files] of Object.entries(SETS)) for (const width of [390, 1440]) {
    const ctx = await b.newContext({ viewport: { width, height: 800 } }), p = await ctx.newPage(), errs = [], writes = [];
    p.on('pageerror', (e) => errs.push(String(e))); p.on('dialog', (d) => { errs.push('dialog ' + d.message()); d.dismiss(); });
    p.on('request', (r) => { if (r.method() !== 'GET') writes.push(r.url()); });
    await p.route('**/demo/twin.json', async (route) => { const res = await route.fetch(), j = await res.json(); j.files = { ...j.files, ...files }; await route.fulfill({ response: res, body: JSON.stringify(j), headers: { ...res.headers(), 'content-type': 'application/json' } }); });
    p.setDefaultTimeout(5000); await p.goto(`http://localhost:${PORT}/#/events`); await p.waitForSelector("#main h1");
    const sum = await p.locator('.event-warnings summary').first().textContent().catch(() => null);
    await p.locator('.event-warnings summary').first().click().catch(() => {});
    const items = await p.locator('.event-warnings li').allTextContents();
    let person = '';
    if (name === 'brokenonly') { await p.goto(`http://localhost:${PORT}/#/event/days/ada-x`); await p.waitForSelector('#main h1'); person = (await p.locator('#main').textContent()).split('\n').filter((l) => /record|Syntax|read/i.test(l)).join(' | '); }
    const scroll = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    console.log(`[${name} ${width}] summary=${JSON.stringify(sum)} items=${JSON.stringify(items)} ${person ? 'person=' + JSON.stringify(person) : ''} errors=${errs.length} writes=${writes.length} sideways=${scroll}`);
    if (errs.length || writes.length || scroll || (name !== 'brokenonly' && !sum)) bad++; await ctx.close(); } }
  finally { await b.close(); server.kill(); } console.log(bad ? `${bad} problem(s)` : 'all passed'); process.exit(bad ? 1 : 0);
})();
