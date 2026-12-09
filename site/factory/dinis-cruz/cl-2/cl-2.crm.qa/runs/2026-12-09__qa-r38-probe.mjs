// cl-2.crm.qa gen 3: R38-1 model probes, made-up data only.
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`);
const E = await import(`${root}/crm/model/events.mjs`);
const rec = (name) => JSON.stringify({ schema: 'bh.person/1', name, org: 'Example Org' });
const G = (o) => JSON.stringify({ schema: 'crm.gathering/1', id: 'bh-eu-2026', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z', ...o });
const show = (t, files) => { const v = CRM.readVault(files); const gs = E.gatherings(v);
  console.log(`\n# ${t}\n gatherings: ${JSON.stringify(gs.map((g) => [g.id, g.name, g.starts, g.ends, g.derived]))}\n warnings: ${JSON.stringify(E.gatheringWarnings(v))}`);
  for (const g of gs) console.log(` people(${g.id}): ${JSON.stringify(E.gatheringPeople(v, g.id).map((p) => [p.slug, p.days, p.error, p.record?.name]))}`); };
show('1 folders only, two days, one person on both', { 'days/2026-12-09/people/ada-x/record.json': rec('Ada X'), 'days/2026-12-10/people/ada-x/record.json': rec('Ada X day 2'), 'days/2026-12-10/people/bo-y/notes.md': 'n' });
show('2 record covers 08..10, a folder on 11 Dec', { 'crm/gatherings/bh-eu-2026.json': G({}), 'days/2026-12-09/people/ada-x/record.json': rec('Ada'), 'days/2026-12-11/people/cy-z/record.json': rec('Cy') });
show('3 broken gathering record, folders present', { 'crm/gatherings/bh-eu-2026.json': '{ broken', 'days/2026-12-09/people/ada-x/record.json': rec('Ada') });
show('4 broken record.json on day 1, good on day 2', { 'days/2026-12-09/people/ada-x/record.json': '{oops', 'days/2026-12-10/people/ada-x/record.json': rec('Ada day 2') });
show('5 impossible date folder', { 'days/2026-13-45/people/ada-x/record.json': rec('Ada') });
show('6 uppercase slug and nested path', { 'days/2026-12-09/people/Ada-X/record.json': rec('Ada'), 'days/2026-12-09/people/bo/sub/record.json': rec('Bo') });
show('7 gathering record with bad schema only', { 'crm/gatherings/x.json': G({ schema: 'crm.event/1' }), 'days/2026-12-09/people/ada-x/record.json': rec('Ada') });
show('8 two gathering records overlapping', { 'crm/gatherings/a.json': G({ id: 'a', name: 'A' }), 'crm/gatherings/b.json': G({ id: 'b', name: 'B', starts: '2026-12-09', ends: '2026-12-09' }), 'days/2026-12-09/people/ada-x/record.json': rec('Ada') });
// R38-2b: derived event for uncovered days
show('9 record with id days, folder outside it', { 'crm/gatherings/days.json': G({ id: 'days', name: 'Days Summit' }), 'days/2026-12-09/people/ada-x/record.json': rec('Ada'), 'days/2026-12-12/people/cy-z/record.json': rec('Cy') });
show('10 two uncovered days far apart, one record', { 'crm/gatherings/bh-eu-2026.json': G({}), 'days/2026-12-01/people/cy-z/record.json': rec('Cy'), 'days/2026-12-20/people/di-w/record.json': rec('Di') });
show('11 records with ids days and _days, folder outside', { 'crm/gatherings/days.json': G({ id: 'days', name: 'D1' }), 'crm/gatherings/_days.json': G({ id: '_days', name: 'D2', starts: '2026-12-01', ends: '2026-12-01' }), 'days/2026-12-12/people/cy-z/record.json': rec('Cy') });
