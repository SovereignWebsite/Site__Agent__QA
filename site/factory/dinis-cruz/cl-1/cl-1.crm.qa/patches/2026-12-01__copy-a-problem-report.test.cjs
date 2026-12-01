const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch(); let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
 for (const [n, o] of [['phone', devices['iPhone SE']], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
  const c = await b.newContext({ ...o, permissions: ['clipboard-read', 'clipboard-write'] }); const p = await c.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('http://localhost:8765/app/#/me?invite=case-ab12&by=Someone&wa=447700900123&mail=x%40example.com', { waitUntil: 'networkidle' });
  ok(await p.locator('#report-open').isVisible(), `${n}: footer button visible`);
  await p.evaluate(() => { console.error('boom with sgit_private_vault_abcdefgh:m330f3fd and a@b.example and +44 7700 900123'); });
  await p.click('#report-open'); await p.fill('#rp-what', 'The button did nothing'); await p.fill('#rp-expected', 'A vault to open');
  await p.waitForTimeout(300); const t = await p.inputValue('#rp-text');
  ok(/What happened: The button did nothing/.test(t), `${n}: report has the description`);
  ok(/Page: \/app\/#\/me\n/.test(t), `${n}: route kept, invite query stripped`);
  ok(!/447700|example\.com|case-ab12|Someone/.test(t), `${n}: no number, email or invite data in the report`);
  ok(/<key>/.test(t) && /<email>/.test(t) && /<number>/.test(t) && !/sgit_private/.test(t), `${n}: console error captured and scrubbed`);
  ok(/Open: demo/.test(t), `${n}: demo mode shown`);
  ok(/Screen: \d+ x \d+/.test(t), `${n}: screen size shown`);
  await p.click('#rp-copy'); await p.waitForTimeout(300);
  const clip = await p.evaluate(() => navigator.clipboard.readText()).catch(() => '');
  ok(clip === await p.inputValue('#rp-text'), `${n}: copied text equals the report`);
  const vw = p.viewportSize().width; const box = await p.locator('#report').boundingBox();
  ok(box && box.x >= 0 && box.x + box.width <= vw + 1, `${n}: dialog within the screen (${Math.round(box.width)} of ${vw} px)`);
  ok(await p.evaluate(() => Math.max(document.documentElement.scrollWidth, innerWidth)) <= vw + 1, `${n}: page no wider than the screen`);
  await p.screenshot({ path: process.argv[2] + `/report-${n}.png` });
  await p.click('button[value=close]'); ok(!(await p.locator('#report').evaluate((d) => d.open)), `${n}: closes`);
  // In a vault, record ids are withheld from the route.
  await p.evaluate(() => { document.querySelector('#mode').textContent = 'Vault: CRM team ▾'; location.hash = '#/company/org-task0016'; });
  await p.waitForTimeout(500); await p.click('#report-open'); await p.waitForTimeout(300);
  const t2 = await p.inputValue('#rp-text');
  ok(/Page: \/app\/#\/company\/<id>/.test(t2) && /Open: a vault \(name withheld\)/.test(t2) && !/CRM team|org-task0016/.test(t2), `${n}: vault id and name withheld`);
  ok(errs.length === 0, `${n}: no page errors ${errs.join(' | ')}`);
  await c.close(); }
 await b.close(); console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0); })();
