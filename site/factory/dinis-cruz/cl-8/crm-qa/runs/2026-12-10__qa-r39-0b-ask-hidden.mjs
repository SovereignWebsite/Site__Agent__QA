const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), V = await import(`${root}/crm/site/debriefs-view.mjs`);
const F = 'days/2026-12-10/people/ada-x/', j = JSON.stringify;
const base = { [F + 'record.json']: j({ schema: 'bh.person/1', name: 'Ada' }), [F + 'notes.md']: 'n' };
let page = V.debriefPage(CRM.readVault({ ...base, [F + 'research/asks/20261210T150500Z.json']: j({ schema: 'bh.research-ask/1', by: 'Dinis', created: '2026-12-10T15:05:00Z', what: 'Who is‮ this​?' }) }), '2026-12-10', 'ada-x');
console.log('ask alone:', (page.match(/<li class="[^"]*ask[^"]*">.*?<\/li>/s) || [''])[0]);
page = V.debriefPage(CRM.readVault({ ...base, [F + 'added/f.json']: j({ schema: 'bh.addition/1', by: 'D', at: '2026-12-10T15:00:00Z', text: '<script>x</script> [l](javascript:1)' }), [F + 'research/5.json']: j({ schema: 'bh.finding/1', researcher: 'r', written_at: '2026-12-10T15:10:00Z', claim: '<img src=x onerror=1>', sources: [{ url: 'javascript:alert(1)', title: 'bad' }, { url: 'https://ok.example.com/"x', title: '<b>t</b>' }] }) }), '2026-12-10', 'ada-x');
console.log((page.match(/<section aria-labelledby="since-h">.*?<\/section>/s) || [''])[0]);
