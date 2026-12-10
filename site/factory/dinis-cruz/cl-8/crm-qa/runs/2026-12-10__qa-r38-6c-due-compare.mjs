// cl-8.crm.qa gen 1: does a due date made under days-2026-12-09 survive an earlier day (8 Dec) being added, as a materials request does not? Made-up data.
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), E = await import(`${root}/crm/model/events.mjs`);
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const G = JSON.stringify({ schema: 'crm.gathering/1', id: 'bh', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z' });
const base = { 'days/2026-12-09/people/ada-x/record.json': rec('Ada') };
const d = [E.dueFile(CRM.readVault(base), 'days-2026-12-09', 'ada-x', { due: '2026-12-20', by: 'Dinis', at: '2026-12-09T16:00:00Z' })].flat()[0];
const w = { ...base, [d.path]: d.text }, w8 = { ...w, 'days/2026-12-08/people/ada-x/record.json': rec('Ada') };
for (const [name, files] of [['9 only', w], ['8 and 9, no record', w8], ['8 and 9, record bh', { ...w8, 'crm/gatherings/bh.json': G }]]) {
  const v = CRM.readVault(files);
  for (const g of E.gatherings(v)) { const m = E.gatheringPeople(v, g.id).find((x) => x.slug === 'ada-x'); if (m) console.log(name, '|', g.id, '| due:', JSON.stringify(E.dueFor(v, g, m, 'ada-x', Date.parse('2026-12-10T12:00:00Z')))); }
  console.log(name, '| warnings:', JSON.stringify(E.gatheringWarnings(v)));
}
