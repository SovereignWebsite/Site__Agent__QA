// cl-2.crm.qa gen 3: R38-6 materials-request probes, made-up data only. node r38-6-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), E = await import(`${root}/crm/model/events.mjs`);
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const G = JSON.stringify({ schema: 'crm.gathering/1', id: 'bh', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z' });
const D = 'days/2026-12-09/people/ada-x/', ev = 'days-2026-12-09';
const base = { [D + 'record.json']: rec('Ada') };
const p = (t, x) => console.log(`\n# ${t}\n ${JSON.stringify(x)}`);
const req = E.materialRequestFile(CRM.readVault(base), ev, 'ada-x', { id: 'mr-0000abcd', kind: 'deck', what: 'A short deck on the made-up product', why: 'she asked', by: 'Dinis', at: '2026-12-09T16:00:00Z' });
const r = [req].flat()[0];
p('1 the request file', [r.path, JSON.parse(r.text)]);
const w = { ...base, [r.path]: r.text };
p('2 read back under the derived event', [E.materialRequests(CRM.readVault(w), ev, 'ada-x').length, E.materialWarnings(CRM.readVault(w))]);
p('3 after the event record is added (event bh)', [E.materialRequests(CRM.readVault({ ...w, 'crm/gatherings/bh.json': G }), 'bh', 'ada-x').length, E.materialWarnings(CRM.readVault({ ...w, 'crm/gatherings/bh.json': G })), E.gatheringWarnings(CRM.readVault({ ...w, 'crm/gatherings/bh.json': G }))]);
p('4 cancel by someone else / delivered', [(() => { try { return E.cancelMaterialFile(CRM.readVault(w), ev, 'ada-x', 'mr-0000abcd', { by: 'Someone' }); } catch (e) { return e.message; } })(),
  (() => { try { return E.cancelMaterialFile(CRM.readVault({ ...w, [D + 'material-deck.pdf']: 'x', [r.path.replace('.json', '.delivered.json')]: JSON.stringify({ v: 1, file: '2026-12-09/material-deck.pdf', by: 'designer', at: '2026-12-09T17:00:00Z' }) }), ev, 'ada-x', 'mr-0000abcd', { by: 'Dinis' }); } catch (e) { return e.message; } })()]);
p('5 delivery naming a file not in the folder', E.materialWarnings(CRM.readVault({ ...w, [r.path.replace('.json', '.delivered.json')]: JSON.stringify({ v: 1, file: '2026-12-09/nope.pdf', by: 'designer', at: '2026-12-09T17:00:00Z' }) })));
p('6 what with a hidden character, spend changed', ['A deck​', null].map((what, i) => { try { return E.materialRequestFile(CRM.readVault(base), ev, 'ada-x', { id: 'mr-0000abce', kind: 'deck', what: what || 'ok', why: 'x', by: 'Dinis', at: '2026-12-09T16:00:00Z' }) && 'made'; } catch (e) { return e.message; } }).concat(E.materialWarnings(CRM.readVault({ ...base, [r.path]: JSON.stringify({ ...JSON.parse(r.text), spend: 'up to 50 USD' }) }))));
