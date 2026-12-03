// Live check of Share it's "In this vault, but their key is not here yet" list (Site__Tool__CRM ca2f1c8, known-nokey).
// Loads the live app's own create.mjs in a browser and feeds it made-up vault records (memberFile's shape: a person with
// keys[].fp and no code); renders shareScreen and checks what a user would see. No vault service, no real keys.
//   NODE_PATH=$(npm root -g) node known-nokey-check.cjs [base, default https://crm.tool.sovereignweb.site/app/]
// By cl-4.crm.qa, 3 Dec 2026.
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'https://crm.tool.sovereignweb.site/app/';
(async () => {
  const b = await chromium.launch(), p = await b.newPage();
  await p.route(/sgraph\.ai/, (r) => r.abort());
  await p.goto(BASE + '#/me');
  const out = await p.evaluate(async () => {
    const CV = await import('./create.mjs'), errs = [], ok = (c, w) => { if (!c) errs.push(w); };
    const fp = (n) => 'sha256:' + n.repeat(16).slice(0, 16);
    const code = 'k1.' + 'A'.repeat(300) + '.' + 'B'.repeat(80) + '.';
    const v = { people: [
      { id: 'm1', name: 'Mo Member', type: 'member', keys: [{ fp: fp('a') }] },
      { id: 'm2', name: '', type: 'member', keys: [{ fp: fp('b') }] },
      { id: 'm3', name: 'Coded Person', type: 'person', keys: [{ fp: fp('c') }] },
      { id: 'm4', name: 'An Agent', type: 'agent', keys: [{ fp: fp('d') }] },
      { id: 'm5', name: 'Me Myself', type: 'person', keys: [{ fp: fp('e') }] },
      { id: 'm6', name: 'Already Shared', type: 'person', keys: [{ fp: fp('f') }] },
      { id: 'm7', name: 'On Team Page', type: 'person', keys: [{ fp: fp('1') }] },
      { id: 'm8', name: '<img src=x onerror=alert(1)>', type: 'person', keys: [{ fp: fp('2') }, { fp: fp('2') }] },
      { id: 'm9', name: 'Bad Fp', type: 'person', keys: [{ fp: 'not-a-fingerprint' }] } ],
      keys: [{ person: 'm3', fp: fp('c'), code }] };
    const keyless = CV.keylessOfVault(v, 'CRM team');
    ok(!keyless.some((k) => k.fp === fp('c')), 'a member with a code in the vault is listed as keyless');
    ok(!keyless.some((k) => k.name === 'Bad Fp'), 'a malformed fingerprint is listed');
    ok(keyless.some((k) => k.name === 'New member' && k.fp === fp('b')), 'a nameless member is not called "New member"');
    const team = [{ fp: fp('1'), code, name: 'On Team Page', kind: 'person', from: ['on the team page'] }];
    const known = CV.mergeKnown(CV.keysOfVault(v, 'CRM team'), team);
    const opts = { myFp: fp('e'), shared: [{ fp: fp('f') }], peopleOnly: true };
    const w = CV.keyNotHere(keyless, known, opts), names = w.map((x) => x.name);
    ok(names.includes('Mo Member'), 'member with only a fingerprint not listed');
    ok(!names.includes('On Team Page'), 'a member whose code is on the team page is still listed as waiting');
    ok(!names.includes('An Agent'), 'an agent is listed for a people-only vault');
    ok(!names.includes('Me Myself'), 'this browser itself is listed');
    ok(!names.includes('Already Shared'), 'someone already shared with is listed');
    ok(w.filter((x) => x.fp === fp('2')).length === 1, 'a fingerprint is listed twice');
    ok(names.join('|') === [...names].sort((a, c) => a.localeCompare(c)).join('|'), 'not sorted by name');
    const wAg = CV.keyNotHere(keyless, known, { ...opts, peopleOnly: false });
    ok(wAg.some((x) => x.name === 'An Agent'), 'an agent is not listed for a vault that allows agents');
    const offered = CV.offerList(known, opts);
    ok(!offered.some((k) => w.some((x) => x.fp === k.fp)), 'someone is both offered and waiting');
    const html = CV.shareScreen({ vault: { id: 'x', name: 'CRM team', created: false }, known: offered, added: [], codes: null, shareFrom: true, waiting: w });
    const d = document.createElement('div'); d.innerHTML = html; const sec = d.querySelector('.cv-waiting');
    ok(!!sec, 'no waiting section');
    ok(sec && /In this vault, but their key is not here yet/.test(sec.textContent), 'heading missing');
    ok(sec && sec.textContent.includes(CV.KEY_NOT_HERE_LINE), 'the line asking for the key picture is missing');
    ok(sec && !sec.querySelector('input, a, img'), 'the waiting list has a tick box, link or image (the name was not escaped?)');
    ok(sec && sec.querySelectorAll('li').length === w.length, 'rows do not match');
    ok(sec && !/k1\./.test(sec.textContent), 'a code shows in the waiting list');
    // The screen for someone who cannot share yet (shareFrom false): recorded, not failed: reachable only when the crm.flag.share-from testing flag narrows to keeper.
    const ns = document.createElement('div'); ns.innerHTML = CV.shareScreen({ vault: { id: 'x', name: 'CRM team', created: false }, known: [], added: [], shareFrom: false, waiting: w });
    const noShare = { waitingShown: !!ns.querySelector('.cv-waiting'), saysNobody: /Nobody else has a key in it yet/.test(ns.textContent) };
    const none = document.createElement('div'); none.innerHTML = CV.shareScreen({ vault: { id: 'x', name: 'v', created: true }, known: [], added: [], shareFrom: true, waiting: [] });
    ok(!none.querySelector('.cv-waiting'), 'an empty waiting section is shown');
    return { errs, noShare, rows: w.map((x) => `${x.name} (${x.kind}, ${x.fp.slice(7, 15)})`) };
  });
  await b.close();
  console.log('waiting rows: ' + out.rows.join('; '));
  console.log('cannot-share screen (known empty, 3 waiting): waiting list shown ' + out.noShare.waitingShown + '; says "Nobody else has a key in it yet" ' + out.noShare.saysNobody);
  if (out.errs.length) { console.log('FAIL\n' + out.errs.join('\n')); process.exit(1); }
  console.log('PASS: known-nokey (listed, not offered; team-page code moves them to offered; agents, self, shared, duplicates and bad fingerprints left out; escaped; no empty section)');
})().catch((e) => { console.error(e); process.exit(2); });
