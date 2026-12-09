// cl-2.crm.qa gen 3: R38-3 due-date probes, made-up data only. node r38-3-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), E = await import(`${root}/crm/model/events.mjs`);
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const G = (o = {}) => JSON.stringify({ schema: 'crm.gathering/1', id: 'bh', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z', ...o });
const due = (event, person, d, o = {}) => JSON.stringify({ v: 1, event, person, due: d, by: 'Dinis', at: '2026-12-09T15:00:00Z', ...o });
const NOW = Date.parse('2026-12-11T10:00:00Z');
const row = (files, ev, slug, now = NOW) => { const v = CRM.readVault(files); const g = E.gatherings(v).find((x) => x.id === ev); const m = g && E.gatheringPeople(v, ev).find((x) => x.slug === slug);
  const s = m && E.strands(v, m); return { due: m ? E.dueFor(v, g, m, s, now) : 'no such row', warnings: E.gatheringWarnings(v), events: E.gatherings(v).map((x) => x.id) }; };
const p = (t, x) => console.log(`\n# ${t}\n ${JSON.stringify(x)}`);
p('1 addDays working: Fri 11 Dec +2 / Sat 12 Dec +1 / Sun +0', [E.addDays('2026-12-11', 2, true), E.addDays('2026-12-12', 1, true), E.addDays('2026-12-13', 0, true)]);
const base = { 'days/2026-12-09/people/ada-x/record.json': rec('Ada') };
p('2 set due on derived event days, then Dinis adds the event record', [row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-12-10') }, 'days', 'ada-x'),
  row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-12-10'), 'crm/gatherings/bh.json': G() }, 'bh', 'ada-x')]);
p('3 due on derived days, then a record with id days arrives for other dates (derived becomes _days)', row({ 'days/2026-12-12/people/ada-x/record.json': rec('Ada'), 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-12-10'), 'crm/gatherings/days.json': G({ id: 'days' }) }, '_days', 'ada-x'));
p('4 due file whose person differs from its path', row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'bo-y', '2026-12-10') }, 'days', 'ada-x'));
p('5 impossible due 2026-02-30', row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-02-30') }, 'days', 'ada-x'));
p('6 gap malformed (due_after "2", unit "weeks")', [row({ ...base, 'manifest.json': JSON.stringify({ follow_up: { due_after: '2', unit: 'days' } }) }, 'days', 'ada-x'), row({ ...base, 'manifest.json': JSON.stringify({ follow_up: { due_after: 2, unit: 'weeks' } }) }, 'days', 'ada-x')]);
p('7 gap 2 working days, met Wed 9 Dec; now Fri 11 Dec 10:00Z', row({ ...base, 'manifest.json': JSON.stringify({ follow_up: { due_after: 2, unit: 'working days' } }) }, 'days', 'ada-x'));
p('8 UTC boundary: due 11 Dec, now 11 Dec 23:59:59Z and 12 Dec 00:00:00Z', [row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-12-11') }, 'days', 'ada-x', Date.parse('2026-12-11T23:59:59Z')).due, row({ ...base, 'crm/follow-up/days/ada-x.json': due('days', 'ada-x', '2026-12-11') }, 'days', 'ada-x', Date.parse('2026-12-12T00:00:00Z')).due]);
p('9 due file for a person not met / an event that does not exist', row({ ...base, 'crm/follow-up/nope/zed.json': due('nope', 'zed', '2026-12-10') }, 'days', 'ada-x'));
p('10 dueFile write refusals', ['days', 'nope'].map((ev) => { try { return E.dueFile(CRM.readVault(base), ev, 'ada-x', { due: '2026-02-30', by: 'Dinis', at: '2026-12-09T15:00:00Z' }); } catch (e) { return e.message; } }));
// R38-3a: derived ids from the run's first day
const d = (ev) => (f) => row(f, ev, 'ada-x');
const b2 = { 'days/2026-12-09/people/ada-x/record.json': rec('Ada'), 'crm/follow-up/days-2026-12-09/ada-x.json': due('days-2026-12-09', 'ada-x', '2026-12-10') };
p('11 due on derived days-2026-12-09; later a person is met on 8 Dec (the run now starts 8 Dec)', [row(b2, 'days-2026-12-09', 'ada-x'), row({ ...b2, 'days/2026-12-08/people/bo-y/record.json': rec('Bo') }, 'days-2026-12-08', 'ada-x')]);
p('12 due on derived days-2026-12-09, then a record covering 9 Dec is added', row({ ...b2, 'crm/gatherings/bh.json': G() }, 'bh', 'ada-x'));
