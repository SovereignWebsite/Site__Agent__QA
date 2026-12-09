// QA (cl-2.crm.qa gen 2): cl-2.crm.gmail gen 2's G0/G1 page (d1d17fb, d6c8a86) on a local build, made-up data only.
// Every request off localhost is refused and recorded; none may happen. Serve crm/_build/gmail on :8766 first.
const { chromium } = require('playwright');
const BASE = 'http://localhost:8766/';
const errors = [], notes = [], off = []; const check = (ok, what) => { if (!ok) errors.push(what); };
const txt = async (p, s) => ((await p.textContent(s).catch(() => '')) || '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch();
  for (const width of [390, 1440]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } });
    await ctx.route((u) => !/^http:\/\/localhost:8766\//.test(u.toString()), (r) => { off.push(`${width} ${r.request().method()} ${r.request().url().slice(0, 120)}`); return r.abort(); });
    const p = await ctx.newPage(); p.on('pageerror', (e) => errors.push(`${width} page error ${e.message}`));
    // 1. ?draft=d-g1 fills the id.
    await p.goto(BASE + '?draft=d-g1'); await p.waitForSelector('#d-id');
    check(await p.inputValue('#d-id') === 'd-g1', `${width} 1. draft id: "${await p.inputValue('#d-id')}"`);
    // 2. A fragment leaves the address bar at once.
    const p2 = await ctx.newPage(); await p2.goto(BASE + '?draft=d-g2#access_token=made-up-not-a-token&state=x'); await p2.waitForSelector('#d-id'); await p2.waitForTimeout(300);
    const url = p2.url(); const seen = await p2.evaluate(() => location.href); await p2.close(); notes.push(`${width} 2. address after a fragment: ${url}`);
    check(!seen.includes('#') && !seen.includes('made-up-not-a-token'), `${width} 2. fragment kept: ${url}`);
    // 3. Connect with no client id: "not set up yet", nothing to Google.
    await p.click('#g-connect'); await p.waitForTimeout(800);
    const g = await txt(p, '#g-status'); notes.push(`${width} 3. Connect: "${g}"`);
    check(/not set up yet/i.test(g), `${width} 3. Connect says "${g}"`);
    check(new URL(p.url()).host === 'localhost:8766', `${width} 3. Connect navigated away: ${p.url()}`);
    // 4. Check without a vault.
    await p.click('#d-check'); await p.waitForTimeout(500);
    const d = await txt(p, '#d-out'); notes.push(`${width} 4. Check, no vault: "${d}"`);
    check(/Open your vault first/.test(d), `${width} 4. Check says "${d}"`);
    check(!(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)), `${width} sideways scroll`);
    // 5. Framed (cross-origin parent): shows nothing.
    const f = await ctx.newPage(); f.on('pageerror', (e) => errors.push(`${width} framed page error ${e.message}`));
    await f.setContent(`<iframe id="x" src="${BASE}?draft=d-g1" width="800" height="600"></iframe>`); await f.waitForTimeout(1500);
    const fr = f.frames().find((x) => x !== f.mainFrame() && x.url().startsWith(BASE));
    const shown = fr ? await fr.evaluate(() => { const v = [...document.body.querySelectorAll('*')].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; }); return { visible: v.length, what: v.map((e) => e.tagName + '#' + e.id + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height)).slice(0, 3), text: document.body.innerText.trim().slice(0, 120) }; }) : null;
    notes.push(`${width} 5. framed: ${JSON.stringify(shown)}`);
    check(shown && shown.visible === 0 && shown.text === '', `${width} 5. framed page shows: ${JSON.stringify(shown)}`);
    await ctx.close();
  }
  await b.close();
  check(off.length === 0, `requests off localhost: ${JSON.stringify(off)}`);
  console.log(notes.join('\n'));
  if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
  console.log('PASS gmail page at 390 and 1440: draft id, fragment removed, Connect not set up and nothing off localhost, Check needs a vault, framed shows nothing');
})().catch((e) => { console.error(e.message.split('\n')[0]); console.log(notes.join('\n')); if (errors.length) console.log('FAIL before the error\n' + errors.join('\n')); process.exit(2); });
