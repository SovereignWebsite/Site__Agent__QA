// cl-8.crm.qa gen 1: R39-0c ("Add a detail") model probes, made-up data and a fake verify only. node qa-r39-0c-probe.mjs <crm clone>
const root = process.argv[2];
const CRM = await import(`${root}/crm/model/crm.mjs`), D = await import(`${root}/crm/model/debriefs.mjs`), A = await import(`${root}/crm/site/debrief-add.mjs`);
const j = JSON.stringify, F = 'days/2026-12-10/people/ada-x/', REF = 'days/2026-12-10/people/ada-x';
const base = { [F + 'record.json']: j({ schema: 'bh.person/1', name: 'Ada' }), [F + 'notes.md']: 'n' };
const v = CRM.readVault(base);
const p = (t, x) => console.log(`\n# ${t}\n ${typeof x === 'string' ? x : JSON.stringify(x)}`);
const t = (f) => { try { return f(); } catch (e) { return 'THROWS: ' + e.message; } };
const MINE = 'sha256:aaaaaaaaaaaaaaaa', OTHER = 'sha256:bbbbbbbbbbbbbbbb';
const stem = A.addStem(new Date('2026-12-10T15:00:00.123Z'), () => new Uint8Array([1, 2, 3, 4]));
const ok = { date: '2026-12-10', slug: 'ada-x', text: 'More on Ada', by: 'Dinis', at: '2026-12-10T15:00:00.123Z', stem, signer: MINE };
p('1 stem and a good file', [stem, t(() => A.additionFile(v, ok).path)]);
p('2 refusals', [
  t(() => A.additionFile(v, { ...ok, slug: 'bo-b' })), t(() => A.additionFile(v, { ...ok, date: '2026-02-30' })), t(() => A.additionFile(v, { ...ok, stem: '../x' })),
  t(() => A.additionFile(v, { ...ok, stem: stem.toUpperCase() })), t(() => A.additionFile(v, { ...ok, at: '2026-12-10' })), t(() => A.additionFile(v, { ...ok, signer: '' })),
  t(() => A.additionFile(v, { ...ok, text: '  \n ' })), t(() => A.additionFile(v, { ...ok, text: 'é'.repeat(8193) })),
  t(() => A.additionFile(CRM.readVault({ ...base, [`${F}added/${stem}.json`]: '{}' }), ok))]);
p('3 NUL and CRLF in the text', [t(() => j(A.additionFile(v, { ...ok, text: 'a\u0000b' }).record.text)), t(() => j(A.additionFile(v, { ...ok, text: 'a\r\nb\rc' }).record.text))]);
const rec = (o = {}) => ({ schema: 'bh.addition/1', id: stem, debrief: REF, by: 'Dinis Cruz', at: '2026-12-10T15:00:00Z', text: 'x', signer: MINE, sig: 'SIG', ...o });
const verify = async (r, pem) => r.sig === 'SIG' && pem === (r.signer === MINE ? 'PEM-MINE' : 'PEM-OTHER');
const mine = { fp: MINE, sign: 'PEM-MINE' }, keyFor = async (fp) => (fp === OTHER ? { sign: 'PEM-OTHER', label: 'cl-8.crm.blackhat-eu' } : null);
const st = async (r, o = {}) => (await A.additionState(r, { stem, ref: REF, mine, keyFor, verify, ...o })).state;
p('4 states', {
  mine: await st(rec()), mineBadSig: await st(rec({ sig: 'X' })), otherTrusted: await st(rec({ signer: OTHER })), otherUnknown: await st(rec({ signer: 'sha256:cccccccccccccccc' })),
  idNotStem: await st(rec({ id: 'other' })), refOther: await st(rec({ debrief: 'days/2026-12-09/people/ada-x' })), unsigned: await st(rec({ sig: undefined })), sigNotString: await st(rec({ sig: 1 })),
  claimsMineButOtherPEM: await st(rec(), { mine: { fp: MINE, sign: 'PEM-OTHER' } }), verifyThrows: await st(rec(), { verify: async () => { throw new Error('x'); } }) });
const s = await A.additionState(rec({ signer: OTHER }), { stem, ref: REF, mine, keyFor, verify });
p('5 words for a trusted other key whose record says by Dinis Cruz', A.stateWords(s, 'Dinis Cruz'));
const rv = (o) => CRM.readVault({ ...base, [`${F}added/${stem}.json`]: j(rec(o)) });
p('6 reader: id not the file name; signed without signer; good', [D.debrief(rv({ id: 'zz' }), '2026-12-10', 'ada-x').since.bad.map((b) => b.why), D.debrief(rv({ signer: undefined }), '2026-12-10', 'ada-x').since.bad.map((b) => b.why), D.debrief(rv({}), '2026-12-10', 'ada-x').since.items.map((i) => [i.kind, i.signed])]);
p('7 confirm step: hidden characters said, text escaped', A.confirmHtml({ ...rec(), text: '<b>x</b>‮', at: '2026-12-10T15:00:00.123Z' }).replace(/\s+/g, ' '));
p('8 form keep text escaped', /<\/textarea><script>/.test(A.addForm({ date: '2026-12-10', slug: 'ada-x' }, '</textarea><script>x</script>')));
