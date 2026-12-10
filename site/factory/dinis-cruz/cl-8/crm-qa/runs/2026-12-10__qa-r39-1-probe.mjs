// cl-8.crm.qa gen 1: R39-1 (mini debriefs) probes, made-up data only. node qa-r39-1-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), D = await import(`${root}/crm/model/debriefs.mjs`), V = await import(`${root}/crm/site/debriefs-view.mjs`), E = await import(`${root}/crm/model/events.mjs`);
const rec = (o = {}) => JSON.stringify({ schema: 'bh.person/1', name: 'Ada Example', org: 'Example Org', added_by: 'day3', added_at: '2026-12-10T14:00:00Z', ...o });
const P = (d, s, f) => `days/${d}/people/${s}/${f}`;
const p = (t, x) => console.log(`\n# ${t}\n ${typeof x === 'string' ? x : JSON.stringify(x)}`);
const t = (f) => { try { return f(); } catch (e) { return 'THROWS: ' + e.message; } };
const G = JSON.stringify({ schema: 'crm.gathering/1', id: 'bh', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z' });

// 1 impossible date folder
let v = CRM.readVault({ [P('2026-13-45', 'ada-x', 'record.json')]: rec(), [P('2026-13-45', 'ada-x', 'notes.md')]: 'hello' });
p('1 impossible date 2026-13-45: days, list page, warnings', [D.debriefDays(v), V.debriefDaysPage(v), E.gatheringWarnings(v)]);
// 2 odd slug folders
v = CRM.readVault({ [P('2026-12-10', 'Ada_X', 'notes.md')]: 'upper', [P('2026-12-10', 'ada-x', 'sub/notes.md')]: 'nested', [P('2026-12-10', '-ada', 'notes.md')]: 'dash' });
p('2 odd slugs (Ada_X, nested, -ada): debriefs, warnings', [D.allDebriefs(v).map((d) => d.slug), E.gatheringWarnings(v)]);
// 3 size cap and NUL
const big = 'a'.repeat(262144), bigMB = 'é'.repeat(131072); // 262144 bytes exactly
v = CRM.readVault({ [P('2026-12-10', 'a-a', 'notes.md')]: big, [P('2026-12-10', 'b-b', 'notes.md')]: big + 'a', [P('2026-12-10', 'c-c', 'notes.md')]: bigMB + 'a', [P('2026-12-10', 'd-d', 'notes.md')]: 'x\u0000y', [P('2026-12-10', 'e-e', 'notes.md')]: '' });
p('3 cap: exactly 256 KB, one byte over, multibyte over, NUL, empty', D.allDebriefs(v).map((d) => [d.slug, d.text === null ? null : d.text.length, d.textError]));
p('3b list page words for those', V.debriefListPage(v, '2026-12-10').replace(/\s+/g, ' ').match(/<p class="small">[^<]*<\/p>/g));
// 4 records that are not bh.person/1
v = CRM.readVault({ [P('2026-12-10', 'a-a', 'record.json')]: '{ broken', [P('2026-12-10', 'b-b', 'record.json')]: '[1]', [P('2026-12-10', 'c-c', 'record.json')]: JSON.stringify({ schema: 'crm.person/1', name: '<b>x</b>' }), [P('2026-12-10', 'c-c', 'notes.md')]: 'text c', [P('2026-12-10', 'd-d', 'record.json')]: 'null' });
p('4 broken, array, wrong schema (with notes), null', D.allDebriefs(v).map((d) => [d.slug, d.error, d.name, d.text]));
p('4b page for c-c', V.debriefPage(v, '2026-12-10', 'c-c').replace(/\s+/g, ' ').slice(0, 500));
// 5 notes with no record; record with no notes
v = CRM.readVault({ [P('2026-12-10', 'a-a', 'notes.md')]: '# Heading\nfirst', [P('2026-12-10', 'b-b', 'record.json')]: rec({ name: 'Bo' }) });
p('5 notes only / record only', D.allDebriefs(v).map((d) => [d.slug, d.name, d.text, d.error]));
// 6 one person on several days, with an event record
v = CRM.readVault({ 'crm/gatherings/bh.json': G, [P('2026-12-08', 'ada-x', 'record.json')]: rec(), [P('2026-12-08', 'ada-x', 'notes.md')]: 'day one', [P('2026-12-10', 'ada-x', 'record.json')]: rec(), [P('2026-12-10', 'ada-x', 'notes.md')]: 'day three', [P('2026-12-11', 'ada-x', 'notes.md')]: 'after' });
p('6 several days: days page, also-on line', [V.debriefDaysPage(v).replace(/\s+/g, ' '), (V.debriefPage(v, '2026-12-10', 'ada-x').match(/Also on[^\n]*/) || [''])[0]]);
// 7 odd addresses
p('7 odd addresses', [['', 'ada-x'], ['2026-12-10', '../ada-x'], ['2026-12-10/../x', 'ada-x'], ['2026-12-10', 'ADA-X'], ['2026-12-10', 'ada-x/'], ['2026-12-10', 'a'.repeat(65)]].map(([d, s]) => /Not found/.test(V.debriefPage(v, d, s))));
p('7b list for an odd date', [V.debriefListPage(v, '2026-13-45').slice(0, 120), V.debriefListPage(v, '<img src=x onerror=1>').slice(0, 140)]);
// 8 markup in notes
const nasty = ['<script>alert(1)</script>', '[a](javascript:alert(1))', '[b](https://evil.example/"onmouseover="x)', '[c](http://plain.example/)', '[d](https://127.0.0.1/)', '![img](https://img.example/x.png)', '**<i>bold</i>**', '# <h1>head</h1>', '`<code>`', '<a href="https://x.example">raw</a>', '[e](https://xn--80ak6aa92e.com/)', '[f](https://user:pw@login.example/)'].join('\n\n');
v = CRM.readVault({ [P('2026-12-10', 'ada-x', 'record.json')]: rec({ name: '<img src=x onerror=1>', role: '"quoted"' }), [P('2026-12-10', 'ada-x', 'notes.md')]: nasty });
const page = V.debriefPage(v, '2026-12-10', 'ada-x');
p('8 raw tags in page (should be none but the page own)', [/<script|<img|onerror=|onmouseover=|javascript:|<i>|<h1>head|<code><code>/.test(page.replace(/<code>days\/[^<]*<\/code>/g, '')), (page.match(/<a href="[^"]*"/g) || [])]);
// 9 hidden characters
v = CRM.readVault({ [P('2026-12-10', 'ada-x', 'notes.md')]: 'one​\ntwo\nthree‮⁦' });
p('9 hidden characters', (V.debriefPage(v, '2026-12-10', 'ada-x').match(/<p class="warn">[^<]*<\/p>/) || [''])[0]);
// 10 hold lines
v = CRM.readVault({ [P('2026-12-10', 'ada-x', 'record.json')]: rec({ publish: 'Not before Dinis says so', confidential: '  ' }), [P('2026-12-10', 'ada-x', 'notes.md')]: 'interview' });
p('10 hold: publish set, confidential blank; list row still shows first line?', [/Not to be published yet/.test(V.debriefPage(v, '2026-12-10', 'ada-x')), V.debriefListPage(v, '2026-12-10').includes('interview')]);
// 11 readVault for a vault with no notes adds no day_text
p('11 no notes: day_text absent', CRM.readVault({ [P('2026-12-10', 'ada-x', 'record.json')]: rec() }).day_text === undefined);
// 12 added_at odd: sort and words
v = CRM.readVault({ [P('2026-12-10', 'a-a', 'record.json')]: rec({ name: 'Zed', added_at: 'yesterday' }), [P('2026-12-10', 'b-b', 'record.json')]: rec({ name: 'Amy', added_at: '2026-12-10T09:00:00Z' }), [P('2026-12-10', 'c-c', 'record.json')]: rec({ name: 'Bea', added_at: '2026-12-10T16:00:00Z' }) });
p('12 order newest first, bad added_at last', D.debriefsOn(v, '2026-12-10').map((d) => [d.name, d.at]));
