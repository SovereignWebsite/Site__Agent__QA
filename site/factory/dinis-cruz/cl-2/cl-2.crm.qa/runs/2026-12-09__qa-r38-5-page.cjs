// cl-2.crm.qa gen 3: R38-5 articles page probe, made-up data only. node r38-5-page.cjs <crm clone> (built)
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const BUILD = path.join(process.argv[2], 'crm/_build/site'), PORT = 8773;
const server = spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: BUILD, stdio: 'ignore' });
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const art = (t, u, why) => `---\ntitle: ${t}\nurl: ${u}\nwhy: ${why}\n---\nBody.\n`;
const FILES = {
  'days/2026-12-09/people/ada-x/record.json': rec('Ada X'), 'days/2026-12-09/people/ada-x/article-one.md': art('Shared piece', 'https://example.com/shared', '<img src=x onerror=alert(1)> for Ada'),
  'days/2026-12-09/people/bo-y/record.json': rec('Bo Y'), 'days/2026-12-09/people/bo-y/article-a.md': art('Shared piece', 'https://example.com/shared', 'for Bo'),
  'days/2026-12-09/people/bo-y/article-b.md': art('No link', 'http://example.com/x', 'insecure'),
};
(async () => { await new Promise((r) => setTimeout(r, 600)); const b = await chromium.launch(); let bad = 0;
  try { for (const width of [390, 1440]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } }), p = await ctx.newPage(), errs = [], writes = [];
    p.setDefaultTimeout(5000); p.on('pageerror', (e) => errs.push(String(e))); p.on('dialog', (d) => { errs.push('dialog ' + d.message()); d.dismiss(); });
    p.on('request', (r) => { if (r.method() !== 'GET') writes.push(r.url()); });
    await p.route('**/demo/twin.json', async (route) => { const res = await route.fetch(), j = await res.json(); j.files = { ...j.files, ...FILES }; await route.fulfill({ response: res, body: JSON.stringify(j), headers: { ...res.headers(), 'content-type': 'application/json' } }); });
    await p.goto(`http://localhost:${PORT}/#/event/days-2026-12-09/_articles`); await p.waitForSelector('#main h1');
    const text = (await p.locator('#main').innerText()).replace(/\s+/g, ' ');
    const imgs = await p.locator('#main img').count(), scroll = await p.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    const shared = (text.match(/Shared piece/g) || []).length;
    console.log(`[${width}] h1=${JSON.stringify(await p.locator('#main h1').textContent())} sharedMentions=${shared} imgs=${imgs} literalTag=${text.includes('<img src=x')} errors=${errs.length} writes=${writes.length} sideways=${scroll}`);
    console.log(`  text: ${text.slice(0, 700)}`);
    if (imgs || errs.length || writes.length || scroll) bad++; await ctx.close(); } }
  finally { await b.close(); server.kill(); } console.log(bad ? `${bad} problem(s)` : 'all passed'); process.exit(bad ? 1 : 0); })();
