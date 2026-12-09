// cl-2.crm.qa gen 3: R38-4 probes (ticks, links, the follow-up draft), made-up data only. node r38-4-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), E = await import(`${root}/crm/model/events.mjs`);
const rec = (n) => JSON.stringify({ schema: 'bh.person/1', name: n, org: 'Example Org' });
const G = (o = {}) => JSON.stringify({ schema: 'crm.gathering/1', id: 'bh', name: 'Made-up Summit', starts: '2026-12-08', ends: '2026-12-10', added_by: 'qa', added_at: '2026-12-09T14:00:00Z', ...o });
const art = (url) => `---\ntitle: A made-up article\n${url}\n---\nBody text.\n`;
const D = 'days/2026-12-09/people/ada-x/';
const person = JSON.stringify({ id: 'ada-x', name: 'Ada X', org: 'org-example', emails: ['ada@example.com'], email_basis: { text: 'met at the made-up summit', by: 'Dinis', at: '2026-12-09T12:00:00Z' } });
const base = (o = {}) => Object.fromEntries(Object.entries({ [D + 'record.json']: rec('Ada'), [D + 'draft.md']: 'Subject: Good to meet you\n\nHello Ada,\n\nThanks.\n', [D + 'article-one.md']: art('url: https://example.com/one'), 'people/ada-x.json': person, 'orgs/org-example.json': JSON.stringify({ id: 'org-example', name: 'Example Org' }), ...o }).filter(([, x]) => x !== undefined));
const picks = (ev, items, o = {}) => JSON.stringify({ v: 1, event: ev, person: 'ada-x', items, by: 'Dinis', at: '2026-12-09T15:00:00Z', ...o });
const p = (t, x) => console.log(`\n# ${t}\n ${JSON.stringify(x)}`);
const ev = (files) => E.gatherings(CRM.readVault(files))[0]?.id;
const items = (files) => { const v = CRM.readVault(files), id = ev(files), m = E.gatheringPeople(v, id)[0]; return E.pickItems(v, m).map((i) => [i.file, i.choice, i.link]); };
const asm = (files) => { const v = CRM.readVault(files), a = E.assembleFollowUp(v, ev(files), 'ada-x'); return { problems: a.problems, subject: a.subject, text: a.text }; };
p('1 links: quoted, two url lines, url only in body, http, user:pass, punycode, IP, localhost, javascript', [
  'url: "https://example.com/q"', "url: 'https://example.com/q'", 'url: https://example.com/a\nurl: https://example.com/b', 'source: x', 'url: http://example.com/x', 'url: https://u:p@example.com/x', 'url: https://xn--80ak6aa92e.com/', 'url: https://10.0.0.1/x', 'url: https://localhost/x', 'url: javascript:alert(1)', 'url: https://example.com/x?a=<b>'].map((u) => [u, items(base({ [D + 'article-one.md']: art(u) }))[0][2]]));
p('2 front matter after 4 KB of padding', items(base({ [D + 'article-one.md']: '---\n' + 'x: ' + 'y'.repeat(4200) + '\nurl: https://example.com/late\n---\n' })));
const ev0 = ev(base());
p('3 ticks naming a file later removed (two articles, one removed)', [items(base({ [D + 'article-two.md']: art('url: https://example.com/two'), [`crm/follow-up/${ev0}/ada-x.picks.json`]: picks(ev0, [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }, { file: '2026-12-09/article-two.md', choice: 'skip', order: 1 }]) })),
  items(base({ [`crm/follow-up/${ev0}/ada-x.picks.json`]: picks(ev0, [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }, { file: '2026-12-09/article-two.md', choice: 'skip', order: 1 }]) })),
  E.gatheringWarnings(CRM.readVault(base({ [`crm/follow-up/${ev0}/ada-x.picks.json`]: picks(ev0, [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }, { file: '2026-12-09/article-two.md', choice: 'skip', order: 1 }]) })))]);
const ticked = { [`crm/follow-up/${ev0}/ada-x.picks.json`]: picks(ev0, [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }]) };
p('4 assembled follow-up (what the recipient would read)', asm(base(ticked)));
p('5 draft without Subject; Subject on line 2; CRLF', [asm(base({ ...ticked, [D + 'draft.md']: 'Hello Ada,\nThanks.\n' })).problems, asm(base({ ...ticked, [D + 'draft.md']: '\nSubject: Late\nHello\n' })).problems, asm(base({ ...ticked, [D + 'draft.md']: 'Subject: Hi\r\n\r\nHello\r\n' })).subject]);
p('6 ticks set on the derived event, then the event record is added', [ev0, items(base(ticked))[0][1], items(base({ ...ticked, 'crm/gatherings/bh.json': G() }))[0][1], E.gatheringWarnings(CRM.readVault(base({ ...ticked, 'crm/gatherings/bh.json': G() })))]);
p('7 picksFile refuses: unknown file, duplicate order', [[{ file: '2026-12-09/../x.md', choice: 'send', order: 0 }], [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }, { file: '2026-12-09/article-one.md', choice: 'skip', order: 0 }]].map((it) => { try { return E.picksFile(CRM.readVault(base()), ev0, 'ada-x', { items: it, by: 'Dinis', at: '2026-12-09T15:00:00Z' }).path; } catch (e) { return e.message; } }));
p('8 followUpDraftFiles: writes only a new outbox draft', (() => { try { return [E.followUpDraftFiles(CRM.readVault(base(ticked)), ev0, 'ada-x', { id: 'fu-ada-1', at: '2026-12-09T15:30:00Z', by: 'Dinis' })].flat().map((x) => x.path); } catch (e) { return e.message; } })());
p('9 person without an email: does the page say so before the write?', (() => { const f = base({ ...ticked, 'people/ada-x.json': JSON.stringify({ id: 'ada-x', name: 'Ada X', org: 'org-example' }) }); return asm(f).problems; })());
// R38-4c: the second message
const pk2 = (placement) => ({ [`crm/follow-up/${ev0}/ada-x.picks.json`]: picks(ev0, [{ file: '2026-12-09/article-one.md', choice: 'send', order: 0 }], placement ? { placement } : {}) });
const asm2 = (files, second) => { const v = CRM.readVault(files), a = E.assembleFollowUp(v, ev0, 'ada-x', { second }); return { problems: a.problems, text: a.text }; };
p('10 placement second: what the FIRST follow-up holds', asm2(base(pk2('second')), false));
p('11 only draft-second.md in the folder: the first follow-up', asm2(base({ ...pk2('first'), [D + 'draft.md']: undefined, [D + 'draft-second.md']: 'Subject: More\n\nHere are the links.\n' }), false));
p('12 second message: address lines, hidden char', [asm2(base({ ...pk2('second'), [D + 'draft-second.md']: 'Subject: More\nBcc: someone@example.com\n\nHere.\n' }), true).problems, asm2(base({ ...pk2('second'), [D + 'draft-second.md']: 'Subject: More\n\nHere‮.\n' }), true).problems]);
// R38-4d: first follow-up made and sent under the derived id, then the event record is added
{ const f0 = base({ ...pk2('second'), [D + 'draft-second.md']: 'Subject: More\n\nHere are the links.\n' });
  const out = [E.followUpDraftFiles(CRM.readVault(base(pk2('first'))), ev0, 'ada-x', { id: 'fu-00000001', at: '2026-12-09T15:30:00Z', by: 'Dinis' })].flat()[0];
  const sentFiles = { ...f0, [out.path]: out.text, 'drafts/fu-00000001.approved.json': JSON.stringify({ draft_id: 'fu-00000001', signed_at: '2026-12-09T15:45:00Z', draft_sha256: 'a'.repeat(64) }), 'sent/fu-00000001.json': JSON.stringify({ draft_id: 'fu-00000001', sent_at: '2026-12-09T16:00:00Z' }) };
  const sec = (files, id) => { const v = CRM.readVault(files), m = E.gatheringPeople(v, id).find((x) => x.slug === 'ada-x'); return { event: id, first_sent: !!E.firstSent(v, m, id), problems: E.assembleFollowUp(v, id, 'ada-x', { second: true }).problems }; };
  p('13 crm.event on the made draft; second message before and after the event record is added', [JSON.parse(out.text).crm, sec(sentFiles, ev0), sec({ ...sentFiles, 'crm/gatherings/bh.json': G() }, 'bh')]); }
