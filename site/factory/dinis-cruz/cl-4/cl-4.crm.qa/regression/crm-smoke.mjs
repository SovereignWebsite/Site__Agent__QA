// The CRM's key-flow regression run (cl-1.crm.qa; kept by cl-4.crm.qa from 3 Dec 2026). Run after every deploy of Site__Tool__CRM:
//   node crm-smoke.mjs [base-url] [out-dir]
// Defaults: https://crm.tool.sovereignweb.site and ./out. Uses the pre-installed Playwright Chromium.
// Made-up data only: a test name, the synthetic demo vault and deliberately invalid codes and keys. It never
// holds or types a real vault key. Each check runs on a phone (iPhone 13) and a desktop (1280x800).
// Exit code 0 only if every check passed. A JSON report and a screenshot per check go to out-dir.
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
// require() so the globally installed Playwright is found (NODE_PATH=$(npm root -g)), as ESM imports ignore NODE_PATH.
const { chromium, devices } = createRequire(import.meta.url)('playwright');

// Optional: CRM_TEST_KEY, the key of the NON-CONFIDENTIAL team vault (m330f3fd), from the session's own sealed copy.
// With it, checks 14 and 15 open the real vault. It is never printed: error text is scrubbed of it.
const TEST_KEY = process.env.CRM_TEST_KEY || '';
const scrub = (t) => (TEST_KEY ? String(t).split(TEST_KEY).join('<key>') : String(t)).replace(/sgit_[A-Za-z0-9_]+/g, '<key>');
const BASE = (process.argv[2] || 'https://crm.tool.sovereignweb.site').replace(/\/$/, '');
const OUT = process.argv[3] || 'out';
fs.mkdirSync(OUT, { recursive: true });
const PROFILES = {
  phone: { ...devices['iPhone 13'], defaultBrowserType: undefined },
  desktop: { viewport: { width: 1280, height: 800 } },
};
const results = [];
// Known issues, filed and waiting on a fix: a failure whose detail matches is reported as KNOWN, not FAIL, so a new
// regression still stands out. Remove an entry once its fix is live and the check passes.
// Known noise: a 404 on these URLs is a filed finding, reported on each check that hits it but not failed.
const NOISE = [
];
const KNOWN = [
  // QA-002 (phone header) removed on 1 Dec 17:31 UTC: fixed in v0.1.147 (org-task0076), not sticky under 700 px tall.
];

async function check(profile, ctx, id, title, fn) {
  // ONLY=<id prefix> runs just the matching checks (for a quick recheck).
  if (process.env.ONLY && !process.env.ONLY.split(',').some((o) => id.startsWith(o))) return;
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(scrub('pageerror: ' + e.message)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(scrub('console: ' + m.text())); });
  // The vault service answers 404 to its own probe for a ref that does not exist yet (noted under QA-005): count those,
  // so the console line each one makes is not taken for a fault of this site.
  let refProbes = 0;
  // Known noise (a filed finding): the request is counted, not failed, so the rest of the check still decides.
  let noise = 0;
  page.on('response', (r) => { if (r.status() === 404 && NOISE.some((n) => n.url.test(r.url()))) { noise++; return; }
    if (r.status() >= 400 && r.url().startsWith(BASE)) errors.push(`http ${r.status()}: ${r.url()}`);
    if (r.status() === 404 && /dev\.send\.sgraph\.ai\/api\/vault\/read\/[^/]+\/bare\/refs\//.test(r.url())) refProbes++; });
  const started = Date.now();
  let ok = true, detail = '';
  try { detail = scrub((await fn(page)) || ''); } catch (e) { ok = false; detail = scrub(e.message.split('\n')[0]); }
  const shot = path.join(OUT, `${id}-${profile}.png`);
  await page.screenshot({ path: shot, fullPage: false }).catch(() => {});
  // Console errors fail a check only when they come from this site's own scripts.
  let probes = refProbes + noise;
  const own = errors.filter((e) => !/favicon/.test(e)).filter((e) => !(/console: Failed to load resource: .* 404/.test(e) && probes-- > 0));
  if (ok && own.length) { ok = false; detail = (detail ? detail + '; ' : '') + own.slice(0, 3).join(' | '); }
  const known = ok ? null : KNOWN.find((k) => k.check === id && k.match.test(detail));
  if (noise) detail = (detail ? detail + '; ' : '') + `${NOISE.map((n) => n.id).join(', ')} seen (${noise})`;
  results.push({ id, title, profile, ok, known: known?.id || null, noise, ms: Date.now() - started, detail, errors: own, screenshot: shot });
  console.log(`${ok ? 'PASS' : known ? 'KNOWN ' + known.id : 'FAIL'} ${profile.padEnd(7)} ${id.padEnd(16)} ${title}${detail ? ' :: ' + detail : ''}`);
  await page.close();
}

const appReady = async (page, hash) => {
  await page.goto(`${BASE}/app/${hash}`, { waitUntil: 'networkidle' });
  await page.waitForSelector('main h1, #app h1, h1', { timeout: 15000 });
};

const browser = await chromium.launch();
for (const [profile, opts] of Object.entries(PROFILES)) {
  const ctx = await browser.newContext({ ...opts, locale: 'en-GB' });

  await check(profile, ctx, '01-home', 'Home page loads, links to the app', async (page) => {
    const r = await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    if (r.status() !== 200) throw new Error('status ' + r.status());
    const h1 = (await page.textContent('h1'))?.trim();
    if (!h1) throw new Error('no h1');
    if (!(await page.locator('a[href="/app/"]').count())) throw new Error('no link to /app/');
    const wide = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (wide) throw new Error('page scrolls sideways');
    return `h1 "${h1}"`;
  });

  await check(profile, ctx, '02-demo-today', 'App opens in the demo on Today', async (page) => {
    await appReady(page, '#/today');
    const body = await page.textContent('body');
    if (!/demo/i.test(body)) throw new Error('no demo marker');
    // On a phone a too-wide element grows the layout width itself (the page is zoomed out), so compare with the device width.
    const dw = page.viewportSize().width;
    const w = await page.evaluate(() => Math.max(document.documentElement.scrollWidth, window.innerWidth));
    if (w > dw + 1) {
      const culprit = await page.evaluate((dw) => { const e = [...document.querySelectorAll('main *')].find((x) => x.getBoundingClientRect().right > dw + 1 && x.getBoundingClientRect().width > 0); return e ? `${e.tagName.toLowerCase()}.${e.className} "${e.textContent.trim().slice(0, 40)}"` : '?'; }, dw);
      throw new Error(`page is wider than the screen: ${w} of ${dw} px, first: ${culprit}`);
    }
    return (await page.textContent('h1')).trim();
  });

  await check(profile, ctx, '03-board', 'Board lists demo companies, a company opens', async (page) => {
    await appReady(page, '#/board');
    const links = page.locator('a[href^="#/company/"]');
    const n = await links.count();
    if (!n) throw new Error('no company links on the board');
    await links.first().click();
    await page.waitForFunction(() => location.hash.startsWith('#/company/'));
    await page.waitForSelector('h1');
    return `${n} company links; opened ${(await page.textContent('h1')).trim()}`;
  });

  await check(profile, ctx, '04-decision', 'Demo decision (o03) shows options and records an answer', async (page) => {
    await appReady(page, '#/company/o03');
    const dec = page.locator('section.decision');
    if (!(await dec.count())) throw new Error('no decision panel on o03');
    const buttons = page.locator('#decide button[type=submit], #decide button[value]');
    const nb = await buttons.count();
    if (!nb) throw new Error('decision has no option buttons');
    page.once('dialog', (d) => d.accept('QA Tester (made up)'));
    await buttons.first().click();
    // The app asks to confirm a write; accept the in-page confirm if one shows.
    const confirm = page.locator('button:has-text("Yes"), button:has-text("Write"), button:has-text("Confirm"), button:has-text("Record")');
    if (await confirm.count()) await confirm.first().click().catch(() => {});
    await page.waitForFunction(() => /Decided:/.test(document.body.innerText), null, { timeout: 10000 });
    return `${nb} option buttons; answer recorded (Decided: shown)`;
  });

  await check(profile, ctx, '05-me-login', 'You page: log in with a made-up name, key and QR appear', async (page) => {
    await appReady(page, '#/me');
    if (await page.locator('#login').count()) {
      await page.fill('#li-name', 'QA Tester (made up)');
      await page.click('#login button[type=submit]');
    }
    await page.waitForSelector('img.qr', { timeout: 30000 });
    const fp = (await page.locator('code').first().textContent())?.trim();
    const key = await page.inputValue('#mykey').catch(() => page.textContent('#mykey'));
    if (!key || key.length < 40) throw new Error('public key text missing');
    const src = await page.getAttribute('img.qr', 'src');
    if (!/^data:image\//.test(src || '')) throw new Error('QR is not an inline image');
    return `fingerprint ${fp}`;
  });

  await check(profile, ctx, '06-me-reload', 'You page: key survives a reload (same fingerprint)', async (page) => {
    await appReady(page, '#/me');
    await page.waitForSelector('img.qr', { timeout: 30000 });
    const a = (await page.locator('code').first().textContent()).trim();
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForSelector('img.qr', { timeout: 30000 });
    const b = (await page.locator('code').first().textContent()).trim();
    if (a !== b) throw new Error(`fingerprint changed: ${a} -> ${b}`);
    return a;
  });

  await check(profile, ctx, '07-sealed-bad', 'Add a vault: a code that is not sealed is refused clearly', async (page) => {
    await appReady(page, '#/me');
    await page.waitForSelector('#rc-text', { state: 'attached', timeout: 30000 });
    // Since v0.1.104 (the three-step You page) the paste box sits behind "I already have it: paste the link or code".
    if (!(await page.locator('#rc-text').isVisible())) await page.getByText(/I already have it/).first().click();
    await page.fill('#rc-text', 'm1.not-a-real-sealed-code');
    await page.click('#receive button[type=submit]');
    await page.waitForFunction(() => /Not opened/.test(document.querySelector('#rc-status')?.textContent || ''), null, { timeout: 15000 });
    return (await page.textContent('#rc-status')).trim().slice(0, 160);
  });

  await check(profile, ctx, '08-qr-noqr', 'Add a vault: a picture with no QR code is refused clearly', async (page) => {
    await appReady(page, '#/me');
    await page.waitForSelector('#qrfile', { state: 'attached', timeout: 30000 });
    // A 1x1 white PNG: no QR code in it.
    const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==', 'base64');
    await page.setInputFiles('#qrfile', { name: 'blank.png', mimeType: 'image/png', buffer: png });
    await page.waitForFunction(() => /Not opened/.test(document.querySelector('#rc-status')?.textContent || ''), null, { timeout: 20000 });
    return (await page.textContent('#rc-status')).trim().slice(0, 160);
  });

  await check(profile, ctx, '09-open-badkey', 'Open a vault: an invalid key gives a clear error, no crash', async (page) => {
    await appReady(page, '#/open');
    await page.fill('#k-crm', 'sgit_private_vault_notarealkey');
    await page.click('form#open button[type=submit]');
    await page.waitForFunction(() => (document.querySelector('#status')?.textContent || '').length > 0 && !/^Opening/.test(document.querySelector('#status').textContent), null, { timeout: 20000 });
    const t = (await page.textContent('#status')).trim();
    if (/undefined|TypeError|\[object/.test(t)) throw new Error('raw error shown: ' + t);
    return t.slice(0, 160);
  });

  await check(profile, ctx, '10-for-you', 'For you: logged-in page renders', async (page) => {
    await appReady(page, '#/for');
    return (await page.textContent('h1')).trim() + ': ' + ((await page.textContent('main p')) || '').trim().slice(0, 100);
  });

  await check(profile, ctx, '13-send-link', 'Demo: "Review the draft" opens the draft', async (page) => {
    await appReady(page, '#/today');
    const link = page.locator('a.button', { hasText: /Review (the draft|and send)/ }).first();
    const href = await link.getAttribute('href', { timeout: 10000 });
    if (/^https?:/.test(href)) { const r = await page.request.get(href, { maxRedirects: 5 }); if (r.status() >= 400) throw new Error(`${href} answers ${r.status()}`); return `${href} answers ${r.status()}`; }
    await link.click();
    await page.waitForFunction((h) => location.hash === h, href, { timeout: 10000 });
    await page.waitForTimeout(800);
    const h1 = ((await page.textContent('h1')) || '').trim();
    if (!h1 || /not found|nothing here/i.test(h1)) throw new Error(`${href} shows "${h1}"`);
    return `${href}: "${h1.slice(0, 60)}"`;
  });

  await check(profile, ctx, '16-report', 'Copy a problem report: builds a scrubbed report, copies it, sends nothing', async (page) => {
    await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    const hosts = new Set(); page.on('request', (r) => hosts.add(new URL(r.url()).host));
    await appReady(page, '#/me?invite=case-ab12&by=Someone&wa=447700900123&mail=x%40example.com');
    hosts.clear();
    await page.evaluate(() => console.warn('qa: report check'));
    await page.click('#report-open');
    await page.fill('#rp-what', 'QA check: made-up problem');
    await page.waitForTimeout(400);
    const t = await page.inputValue('#rp-text');
    if (!/What happened: QA check: made-up problem/.test(t)) throw new Error('description missing from the report');
    if (!/Page: \/app\/#\/me\n/.test(t)) throw new Error('route not kept or query not stripped');
    if (/447700|example\.com|case-ab12|Someone/.test(t)) throw new Error('invite data in the report');
    const ver = (t.match(/Site version: (.*)/) || [])[1];
    if (!ver || /unknown/.test(ver)) throw new Error('no site version in the report');
    await page.click('#rp-copy'); await page.waitForTimeout(300);
    const clip = await page.evaluate(() => navigator.clipboard.readText()).catch(() => '');
    if (clip !== await page.inputValue('#rp-text')) throw new Error('copied text differs from the report');
    const vw = page.viewportSize().width, box = await page.locator('#report').boundingBox();
    if (!box || box.x < 0 || box.x + box.width > vw + 1) throw new Error('dialog wider than the screen');
    const off = [...hosts].filter((h) => h !== new URL(BASE).host);
    if (off.length) throw new Error('requests left the site: ' + off.join(', '));
    return `version ${ver}`;
  });

  await check(profile, ctx, '17-requests', 'Requests page: a logged-in browser sees the form, no errors', async (page) => {
    await appReady(page, '#/me');
    if (await page.locator('#login').count()) { await page.fill('#li-name', 'QA Tester (made up)'); await page.click('#login button[type=submit]'); await page.waitForSelector('img.qr', { timeout: 30000 }); }
    await page.goto(BASE + '/app/send/', { waitUntil: 'networkidle' });
    await page.waitForSelector('#who', { timeout: 15000 });
    const who = ((await page.textContent('#who')) || '').trim();
    if (!/Signed in as/.test(who)) throw new Error('not shown as signed in: ' + who.slice(0, 80));
    return who.slice(0, 70);
  });

  await check(profile, ctx, '11-vault-app', 'Vault app host answers', async (page) => {
    const r = await page.goto('https://dev.vault.sgraph.ai/en-gb/', { waitUntil: 'domcontentloaded' });
    if (!r || r.status() >= 400) throw new Error('status ' + (r && r.status()));
    return 'status ' + r.status();
  });

  if (profile === 'phone') await check(profile, ctx, '12-phone-header', 'Phone: the sticky header takes at most 20% of the screen, on an iPhone 13 and an iPhone SE', async (page) => {
    // cl-1.crm.design, 1 Dec 15:58: keep the 20% line and the SE (small phones are where invitees on older devices meet us
    // first). Design's target after org-task0076: under 12% on the SE.
    const out = [];
    for (const [name, pg] of [['iPhone 13', page], ['iPhone SE', null]]) {
      let p = pg, c = null;
      if (!p) { c = await browser.newContext({ ...devices['iPhone SE'], locale: 'en-GB' }); p = await c.newPage(); }
      await p.goto(`${BASE}/app/#/company/o03`, { waitUntil: 'networkidle' });
      const r = await p.evaluate(() => { const h = document.querySelector('header'); return { h: Math.round(h.getBoundingClientRect().height), vh: innerHeight, pos: getComputedStyle(h).position }; });
      out.push({ name, ...r, pct: Math.round(1000 * r.h / r.vh) / 10, sticky: ['sticky', 'fixed'].includes(r.pos) });
      if (c) await c.close();
    }
    const over = out.filter((o) => o.sticky && o.pct > 20);
    const text = out.map((o) => `${o.name} ${o.h} of ${o.vh} px (${o.pct}%, ${o.sticky ? 'sticky' : 'not sticky'})`).join(', ');
    if (over.length) throw new Error(`header takes too much: ${text}`);
    return text;
  });

  if (TEST_KEY) {
    await check(profile, ctx, '14-real-open', 'Open a vault: the team vault opens to Today within 15 s', async (page) => {
      // The vault service's ref probe can answer 404 while opening; only this site's own 4xx count here.
      await appReady(page, '#/open');
      await page.fill('#k-crm', TEST_KEY);
      const t0 = Date.now();
      await page.click('form#open button[type=submit]');
      await page.waitForFunction(() => location.hash === '#/today', null, { timeout: 90000 });
      const secs = Math.round((Date.now() - t0) / 1000);
      // Since v0.1.125 Today shows counts rather than a list of company links: read the open leads.
      await page.waitForTimeout(500);
      const body = await page.textContent('body');
      if (!/Vault: CRM team/.test(body)) throw new Error('opened, but the vault name is not shown');
      const leads = Number((body.match(/(\d+)\s*open leads/) || [])[1] || 0);
      if (!leads) throw new Error('the vault opened but Today shows no open leads');
      if (secs > 15) throw new Error(`took ${secs} s, over the 15 s budget (${leads} open leads)`);
      return `${secs} s, ${leads} open leads on Today`;
    });
    await check(profile, ctx, '18-real-work', 'Work board: the team vault\'s open tasks and decisions are listed, and Today counts the same', async (page) => {
      // QA-010 (org-task0083): from c4f8e5b to v0.1.154 no menu page listed the team vault's tasks or decisions.
      await appReady(page, '#/open');
      await page.fill('#k-crm', TEST_KEY);
      await page.click('form#open button[type=submit]');
      await page.waitForFunction(() => location.hash === '#/today', null, { timeout: 90000 });
      await page.locator('main', { hasText: /Also open:/ }).first().waitFor({ state: 'attached', timeout: 15000 }).catch(() => {});
      const today = (await page.textContent('main')) || '';
      const m = today.match(/Also open:\s*(\d+)\s*tasks? and (\d+)\s*decisions? waiting/);
      if (!m) throw new Error('Today has no "Also open: N tasks and M decisions waiting" line');
      await page.goto(`${BASE}/app/#/board`);
      await page.locator('main h2', { hasText: /^Tasks/ }).first().waitFor({ state: 'attached', timeout: 15000 });
      const heads = await page.$$eval('main h1, main h2', (hs) => hs.map((h) => h.textContent.replace(/\s+/g, ' ').trim()));
      const h1 = heads[0] || '';
      const tasks = Number(((heads.find((h) => /^Tasks/.test(h)) || '').match(/(\d+)/) || [])[1] || 0);
      const decs = Number(((heads.find((h) => /^Decisions waiting/.test(h)) || '').match(/(\d+)/) || [])[1] || 0);
      const menu = ((await page.textContent('nav a[href="#/board"]').catch(() => '')) || '').trim();
      if (menu && h1 !== menu) throw new Error(`the menu says "${menu}" but the page heading is "${h1}"`);
      if (!tasks) throw new Error(`the Work board lists no open tasks (headings: ${heads.join(' | ')})`);
      if (tasks !== Number(m[1]) || decs !== Number(m[2])) throw new Error(`Today says ${m[1]} tasks and ${m[2]} decisions, the board ${tasks} and ${decs}`);
      return `${tasks} open tasks and ${decs} decisions waiting, on the board and on Today`;
    });
    if (profile === 'desktop') await check(profile, ctx, '15-vault-app', 'You page: a listed vault opens in the vault app, with no opener', async (page) => {
      await appReady(page, '#/me');
      if (await page.locator('#login').count()) { await page.fill('#li-name', 'QA Tester (made up)'); await page.click('#login button[type=submit]'); }
      await page.waitForSelector('img.qr, [data-openv]', { timeout: 30000 });
      // Stands in for the sealed-QR hand-over: the app's own addVault, with the test vault.
      // The app can reopen the last vault (a navigation) while this runs, in a context that opened one before: retry.
      for (let i = 0; ; i++) {
        try { await page.waitForLoadState('networkidle'); await page.evaluate(async (k) => { const ME = await import('/app/me.js'); await ME.addVault(k, 'CRM team (QA test)', 'team'); }, TEST_KEY); break; }
        catch (e) { if (i >= 5 || !/context was destroyed|navigation/i.test(e.message)) throw e; await page.waitForTimeout(2000); }
      }
      await appReady(page, '#/me');
      await page.reload({ waitUntil: 'networkidle' });
      // Since org-task0080 (v0.1.15x) "Open in the vault app" sits under More on You: open it first.
      await page.locator('[data-vaultapp]').first().waitFor({ state: 'attached', timeout: 20000 });
      // The app can reopen the last vault (a navigation) here too: retry, as for addVault above.
      for (let i = 0; ; i++) {
        try { await page.locator('[data-vaultapp]').first().waitFor({ state: 'attached', timeout: 20000 }); await page.evaluate(() => { for (const d of document.querySelectorAll('details.you-more')) d.open = true; }); break; }
        catch (e) { if (i >= 5 || !/context was destroyed|navigation/i.test(e.message)) throw e; await page.waitForTimeout(2000); }
      }
      await page.locator('[data-vaultapp]').first().waitFor({ state: 'visible', timeout: 5000 });
      const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 20000 }), page.click('[data-vaultapp]')]);
      // The vault app's tab can still be redirecting when it opens: read window.opener once it has loaded, with retries.
      let opener = null;
      for (let i = 0; ; i++) {
        try { await pop.waitForLoadState('domcontentloaded'); opener = await pop.evaluate(() => window.opener !== null); break; }
        catch (e) { if (i >= 5 || !/context was destroyed|navigation/i.test(e.message)) throw e; await pop.waitForTimeout(1000); }
      }
      if (opener) throw new Error('the vault app tab has an opener');
      // The vault app draws the vault inside a frame: look in every frame for the vault's name.
      const t0 = Date.now(); let seen = false;
      while (!seen && Date.now() - t0 < 60000) {
        for (const f of pop.frames()) { if (/CRM team/.test(await f.evaluate(() => document.body?.innerText || '').catch(() => ''))) { seen = true; break; } }
        if (!seen) await pop.waitForTimeout(1000);
      }
      if (!seen) throw new Error('the vault app did not show the vault within 60 s');
      const host = new URL(pop.url()).host;
      await pop.close();
      return `opened on ${host}`;
    });
  }

  await ctx.close();
}
await browser.close();
const failed = results.filter((r) => !r.ok && !r.known), knownHit = results.filter((r) => r.known);
fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify({ base: BASE, at: new Date().toISOString(), passed: results.filter((r) => r.ok).length, known: knownHit.length, failed: failed.length, results }, null, 2));
const noisy = results.filter((r) => r.noise).length;
console.log(`\n${results.filter((r) => r.ok).length}/${results.length} passed, ${knownHit.length} known, ${failed.length} new failures${noisy ? `; known noise (${NOISE.map((n) => n.id).join(', ')}) on ${noisy} checks` : ''}`);
process.exit(failed.length ? 1 : 0);
