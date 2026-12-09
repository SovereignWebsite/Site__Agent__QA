// QA probe (cl-2.crm.qa gen 2) of patch Z1: ?feedback=open&from=&fromname= on the app. Local build on :8765, demo only.
const { chromium } = require('playwright');
const BASE = 'http://localhost:8765/';
const errors = [], notes = []; const check = (ok, what) => { if (!ok) errors.push(what); };
const cases = [
  { q: 'feedback=open&from=/admin/how/&fromname=How%20it%20works', want: /How it works/, path: '/admin/how/' },
  { q: 'feedback=open&from=/admin/how/&fromname=%3Cimg%20src%3Dx%20onerror%3D%22window.__pwned%3D1%22%3E', want: /<img src=x/, path: '/admin/how/' },
  { q: 'feedback=open&from=https://example.org/x&fromname=Elsewhere', refuse: 'https://example.org' },
  { q: 'feedback=open&from=//example.org/admin/&fromname=Elsewhere', refuse: 'example.org' },
  { q: 'feedback=open&from=/admin/../../x&fromname=Up', refuse: '/admin/../../x' },
];
(async () => {
  const b = await chromium.launch();
  for (const width of [390, 1440]) for (const c of cases) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } }); const p = await ctx.newPage();
    p.on('pageerror', (e) => errors.push(`${width} ${c.q}: page error ${e.message}`));
    p.on('dialog', (d) => { errors.push(`${width} ${c.q}: a dialog opened: ${d.message()}`); d.dismiss(); });
    await p.goto(BASE + '#/today?' + c.q); await p.locator('#fb-dialog.drawer').waitFor({ timeout: 15000 }).catch(() => {});
    const open = !!(await p.$('#fb-dialog.drawer'));
    const sent = open ? (await p.$eval('#fb-dialog', (d) => d.innerText.replace(/\s+/g, ' '))) : '';
    const line = (sent.match(/Sent with it:.{0,200}/) || [''])[0];
    const pwned = await p.evaluate(() => window.__pwned === 1 || !!document.querySelector('#fb-dialog img[src="x"]'));
    const hash = await p.evaluate(() => location.hash);
    notes.push(`${width} ${c.q.slice(0, 60)}: open ${open}; hash "${hash}"; ${line.slice(0, 140)}`);
    check(open, `${width} ${c.q}: Feedback did not open`);
    check(!pwned, `${width} ${c.q}: markup in fromname ran or rendered as an element`);
    check(!/feedback=|from=|fromname=/.test(hash), `${width} ${c.q}: the address keeps the parameters: ${hash}`);
    if (c.want) check(c.want.test(line) && line.includes(c.path), `${width} ${c.q}: "Sent with it" does not name the page: ${line}`);
    if (c.refuse) check(!line.includes(c.refuse), `${width} ${c.q}: a refused from= is named: ${line}`);
    await ctx.close();
  }
  await b.close(); console.log(notes.join('\n'));
  if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
  console.log('PASS Z1 from= probe at 390 and 1440');
})().catch((e) => { console.error(e.message.split('\n')[0]); console.log(notes.join('\n')); if (errors.length) console.log('FAIL before the error\n' + errors.join('\n')); process.exit(2); });
