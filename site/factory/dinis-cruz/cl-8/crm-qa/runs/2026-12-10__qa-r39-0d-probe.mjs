// cl-8.crm.qa gen 1: R39-0d ("Ask the researcher") probes, made-up data only. node qa-r39-0d-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), D = await import(`${root}/crm/model/debriefs.mjs`), A = await import(`${root}/crm/site/debrief-add.mjs`), V = await import(`${root}/crm/site/debriefs-view.mjs`);
const j = JSON.stringify, F = 'days/2026-12-10/people/ada-x/', REF = 'days/2026-12-10/people/ada-x';
const base = { [F + 'record.json']: j({ schema: 'bh.person/1', name: 'Ada' }), [F + 'notes.md']: 'n' };
const v = CRM.readVault(base), p = (t, x) => console.log(`\n# ${t}\n ${typeof x === 'string' ? x : JSON.stringify(x)}`);
const t = (f) => { try { return f(); } catch (e) { return 'THROWS: ' + e.message; } };
const stem = A.addStem(new Date('2026-12-10T16:00:00Z'), () => new Uint8Array([9, 8, 7, 6]));
const ok = { date: '2026-12-10', slug: 'ada-x', what: 'Who funds Ada\'s team?', by: 'Dinis', at: '2026-12-10T16:00:00.000Z', stem, signer: 'sha256:aaaaaaaaaaaaaaaa' };
const f = A.askFile(v, ok);
p('1 a good ask: path and record keys', [f.path, Object.keys(f.record)]);
p('2 refusals', [t(() => A.askFile(v, { ...ok, what: ' ' })), t(() => A.askFile(v, { ...ok, what: 'x'.repeat(1025) })), t(() => A.askFile(v, { ...ok, slug: 'zz' })), t(() => A.askFile(CRM.readVault({ ...base, [f.path]: '{}' }), ok)), t(() => j(A.askFile(v, { ...ok, what: 'a\u0000b' }).record.what))]);
const signed = { ...f.record, sig: 'SIG' };
const w = (extra) => D.debrief(CRM.readVault({ ...base, [f.path]: j(signed), ...extra }), '2026-12-10', 'ada-x').since;
p('3 read back: waiting, taken by a reply, answered by a finding naming it', [w({}).items.map((i) => [i.kind, i.state]), w({ [F + `research/asks/${stem}.reply.json`]: j({ v: 1 }) }).items.map((i) => [i.kind, i.state]),
  w({ [F + 'research/1.json']: j({ schema: 'bh.finding/1', researcher: 'r', written_at: '2026-12-10T16:30:00Z', claim: 'c', ask: stem }) }).items.map((i) => [i.kind, i.state || ''])]);
p('4 a reply listing findings but none name the ask: taken, not answered (D2)', w({ [F + `research/asks/${stem}.reply.json`]: j({ v: 1, answer_findings: ['research/9.json'] }) }).items.map((i) => [i.kind, i.state]));
p('5 signed ask with the wrong id', w({}) && D.debrief(CRM.readVault({ ...base, [f.path]: j({ ...signed, id: 'x' }) }), '2026-12-10', 'ada-x').since.bad.map((b) => b.why));
const page = V.debriefPage(CRM.readVault({ ...base, [f.path]: j({ ...signed, by: 'Dinis Cruz', signer: 'sha256:cccccccccccccccc' }) }), '2026-12-10', 'ada-x');
p('6 an ask signed by an unknown key that says by Dinis Cruz: heading as drawn before the check', (page.match(/<li class="research-ask[^"]*">.*?<\/p>/s) || [''])[0]);
p('7 confirm step words', A.askConfirmHtml({ ...f.record, what: 'x‮' }).replace(/\s+/g, ' '));
