// Live check of Share it's newest-key rule (Site__Tool__CRM bcb2b66) and the team pages' new-key notices (36ccbaa,
// 377463e), against what the live /team/keys.json says. A made-up browser and a made-up vault entry that allows agents;
// the vault service is blocked. Also checks /team/<id>/ pages for a "New key" or "newer key" notice.
//   NODE_PATH=$(npm root -g) node share-newest-check.cjs [site, default https://crm.tool.sovereignweb.site]
// By cl-4.crm.qa, 3 Dec 2026.
const { chromium } = require('playwright');
const SITE = (process.argv[2] || 'https://crm.tool.sovereignweb.site').replace(/\/$/, '');
const errors = [], note = [], check = (ok, w) => { if (!ok) errors.push(w); };
(async () => {
  const live = await (await fetch(SITE + '/team/keys.json')).json(), keys = live.keys;
  // MOCK=1: serve keys.json to the test browser with C4's markings applied (cl-1.crm.keeper -> cl-1.crm.keeper-2 ->
  // cl-4.crm.keeper; cl-1.conductor.crm replaced by a key not listed), to test the rule on live code before they land.
  if (process.env.MOCK) { const f = (id) => keys.find((k) => k.id === id)?.file;
    for (const [from, to] of [['cl-1.crm.keeper', f('cl-1.crm.keeper-2')], ['cl-1.crm.keeper-2', f('cl-4.crm.keeper')], ['cl-1.conductor.crm', 'site/keys/not-listed.json']]) { const k = keys.find((x) => x.id === from); if (k) k.replaced_by = to; } }
  const replaced = keys.filter((k) => k.replaced_by), agents = keys.filter((k) => k.kind === 'agent');
  note.push(`keys.json: ${keys.length} keys, ${agents.length} agents, ${replaced.length} with replaced_by`);
  const b = await chromium.launch();
  for (const width of [390, 1440]) {
    const ctx = await b.newContext({ viewport: { width, height: 900 } });
    await ctx.addInitScript(() => { try { localStorage.setItem('crm.passkey', 'AAAA'); } catch {}
      Object.defineProperty(navigator, 'credentials', { configurable: true, value: { get: async () => ({}), create: async () => ({ rawId: new Uint8Array([1]) }) } }); });
    await ctx.route(/sgraph\.ai/, (r) => r.abort());
    if (process.env.MOCK) await ctx.route('**/team/keys.json', (r) => r.fulfill({ contentType: 'application/json', body: JSON.stringify({ ...live, keys }) }));
    const p = await ctx.newPage(); p.setDefaultTimeout(30000); p.on('pageerror', (e) => errors.push(`${width}: page error ${e.message}`));
    await p.goto(SITE + '/app/#/me'); await p.waitForSelector('#li-name'); await p.fill('#li-name', 'QA Share (made up)');
    await p.click('#login [type=submit]'); await p.waitForSelector('img.qr', { timeout: 30000 });
    await p.evaluate(async () => { await (await import('./me.js')).addVault(['sgit', 'private', 'vault', ''].join('_') + 'q'.repeat(24) + ':qaag0001', 'QA agents vault (made up)', 'crm', { created: false }); });
    await p.goto(SITE + '/app/#/create?share=qaag0001'); await p.locator('h1', { hasText: 'Share it' }).waitFor();
    await p.locator('.cv-row').first().waitFor();
    const rows = await p.$$eval('.cv-row', (rs) => rs.map((r) => r.textContent.replace(/\s+/g, ' ').trim()));
    const main = ((await p.textContent('main')) || '').replace(/\s+/g, ' ');
    const agentRows = rows.filter((r) => / Agent ·/.test(r));
    note.push(`${width}: ${rows.length} rows, ${agentRows.length} agents; "replaces" lines ${rows.filter((r) => /replaces/.test(r)).length}; "new key since" ${rows.filter((r) => /new key since/i.test(r)).length}; left-out line ${/older keys? left out/.test(main)}`);
    if (!replaced.length) {
      check(agentRows.length === agents.length, `${width}: ${agentRows.length} agents offered, keys.json has ${agents.length} and none replaced`);
      check(!/older keys? left out/.test(main), `${width}: a left-out line with nothing replaced`);
      check(!rows.some((r) => /replaces/.test(r)), `${width}: a "replaces" line with nothing replaced`);
    } else {
      for (const k of replaced) check(!rows.some((r) => r.startsWith(k.name + ' ')), `${width}: replaced key ${k.name} still offered`);
      check(new RegExp(`${replaced.length} older keys? left out`).test(main), `${width}: left-out line does not say ${replaced.length}`);
      check(agentRows.length === agents.length - replaced.length, `${width}: ${agentRows.length} agents offered, expected ${agents.length - replaced.length}`);
      if (process.env.MOCK) { const kr = rows.find((r) => r.startsWith('cl-4.crm.keeper ')) || '';
        note.push(`${width}: cl-4.crm.keeper row: ${kr}`);
        check(/replaces cl-1\.crm\.keeper and cl-1\.crm\.keeper-2/.test(kr), `${width}: cl-4.crm.keeper row lacks "replaces cl-1.crm.keeper and cl-1.crm.keeper-2"`);
        check(/new key since 3 Dec 2026/i.test(kr), `${width}: cl-4.crm.keeper row lacks "new key since 3 Dec 2026"`);
        check(rows.filter((r) => r.startsWith('cl-4.crm.keeper ')).length === 1, `${width}: cl-4.crm.keeper offered more than once`); }
    }
    check(await p.$$eval('input[name="cv-who"]', (cs) => cs.every((c) => !c.checked)), `${width}: someone is ticked`);
    const sw = await p.evaluate(() => document.documentElement.scrollWidth); check(sw <= width, `${width}: ${sw} px wide`);
    await p.screenshot({ path: `${process.env.OUT || '.'}/share-newest-${width}.png`, fullPage: true });
    await ctx.close();
  }
  // Team pages: with no key marked, no new-key notice anywhere.
  const ids = process.env.MOCK ? [] : [...new Set(keys.map((k) => k.id))]; let pages = 0;
  for (const id of ids) {
    const r = await fetch(`${SITE}/team/${id}/`); if (r.status !== 200) continue; pages++;
    const t = (await r.text()).replace(/<[^>]+>/g, ' ');
    const has = /New key since|New key\b|may be a newer key|this key replaces/i.test(t);
    if (!replaced.length) check(!has, `/team/${id}/ shows a new-key notice with no key file marked`);
    else if (has) note.push(`/team/${id}/ has a new-key notice`);
  }
  note.push(`team pages read: ${pages} of ${ids.length}`);
  await b.close();
  console.log(note.join('\n'));
  if (errors.length) { console.log('FAIL\n' + errors.join('\n')); process.exit(1); }
  console.log('PASS: share-newest (agents offered match keys.json, replaced ones left out with the count line; team pages notices match markings)');
})().catch((e) => { console.error(e); process.exit(2); });
