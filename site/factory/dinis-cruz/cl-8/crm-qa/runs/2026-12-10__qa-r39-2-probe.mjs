// cl-8.crm.qa gen 1: R39-2 (day page, day map sections, company debriefs) probes, made-up data only. node qa-r39-2-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), D = await import(`${root}/crm/model/debriefs.mjs`), V = await import(`${root}/crm/site/debriefs-view.mjs`);
const j = JSON.stringify, rec = (n) => j({ schema: 'bh.person/1', name: n }), P = (s, f) => `days/2026-12-10/people/${s}/${f}`;
const p = (t, x) => console.log(`\n# ${t}\n ${typeof x === 'string' ? x : JSON.stringify(x)}`);
const people = { [P('ada-x', 'record.json')]: rec('Ada'), [P('ada-x', 'notes.md')]: 'a', [P('bo-b', 'record.json')]: rec('Bo'), [P('bo-b', 'notes.md')]: 'b', [P('ada', 'record.json')]: rec('Ada Two'), [P('ada', 'notes.md')]: 'c' };
let map = '# Day 3 map\n\n## bo-b\nBo; met through Ada (people/ada-x/).\n\n## ada-x\nAda own section.\n';
let v = CRM.readVault({ ...people, 'days/2026-12-10/map.md': map });
p('1 another person section names ada-x folder first: what Ada gets', D.mapSection(v, '2026-12-10', 'ada-x'));
p('2 slug ada vs ada-x: ada gets', JSON.stringify(D.mapSection(v, '2026-12-10', 'ada')));
v = CRM.readVault({ ...people, 'days/2026-12-10/map.md': '## ada-x\r\nWindows line\r\n## bo-b\r\nBo\r\n' });
p('3 CRLF map: ada-x and bo-b', [D.mapSection(v, '2026-12-10', 'ada-x'), D.mapSection(v, '2026-12-10', 'bo-b')]);
v = CRM.readVault({ ...people, 'days/2026-12-10/map.md': '## ada-x\nsecret‮esrever\n', 'days/2026-12-10/wrap.md': Array.from({ length: 30 }, (_, i) => `line ${i + 1} ​`).join('\n'), 'days/2026-12-10/ideas.md': '<script>x</script>' });
const pp = V.debriefPage(v, '2026-12-10', 'ada-x'), dp = V.debriefListPage(v, '2026-12-10');
p('4 hidden characters said in the map section on the person page; in wrap on the day page', [/characters? that do not show/.test(pp), /characters? that do not show/.test(dp), /<script>/.test(dp), /Read the whole wrap/.test(dp)]);
v = CRM.readVault({ 'days/2026-12-10/orgs/acme-co.md': '# Acme\nnotes', 'days/2026-12-10/orgs/ACME.md': 'upper', 'days/2026-13-45/orgs/acme-co.md': 'bad day' });
p('5 company debriefs: kept, odd slug and unreal day', [D.allDebriefs(v).map((d) => [d.kind, d.date, d.slug]), ['acme-co', '../acme-co', 'ACME', ''].map((s) => /Not found/.test(V.debriefPage(v, '2026-12-10', s, 'company')))]);
v = CRM.readVault({ 'days/2026-12-10/wrap.md': 'only a wrap' });
p('6 a day with only wrap.md: listed and page', [D.debriefDays(v), V.debriefListPage(v, '2026-12-10').replace(/\s+/g, ' ').slice(0, 300)]);
