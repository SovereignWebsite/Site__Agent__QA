// R14 non-functional checks for Site__Tool__CRM, as a ratchet: each measure is compared with baseline.json and the run
// fails only if one gets worse (or a hard rule breaks). Read only: it reads a clone and its local build, writes nothing there.
//   node nfr-check.mjs <path to Site__Tool__CRM clone, built> [--write-baseline]
// By cl-2.crm.qa@dinis gen 1, 8 Dec 2026. Apache-2.0.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const root = process.argv[2]; if (!root) { console.error('usage: node nfr-check.mjs <Site__Tool__CRM clone> [--write-baseline]'); process.exit(2); }
const here = path.dirname(fileURLToPath(import.meta.url)); const basePath = path.join(here, 'baseline.json');
const walk = (d, f = []) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name);
  if (e.isDirectory()) { if (!['vendor', 'node_modules', '_build', '.git'].includes(e.name)) walk(p, f); } else f.push(p); } return f; };
const src = walk(path.join(root, 'crm')).filter((p) => !p.includes(`${path.sep}tests${path.sep}`));
const js = src.filter((p) => /\.(m?js|cjs)$/.test(p)); const read = (p) => fs.readFileSync(p, 'utf8');
const count = (re) => js.reduce((n, p) => n + (read(p).match(re) || []).length, 0);
const lines = (p) => read(p).split('\n').length;
const built = path.join(root, 'crm/_build/site'); if (!fs.existsSync(built)) { console.log('NOT RUN: build the site first (node crm/scripts/build-site.mjs)'); process.exit(2); }
const html = walk(built).filter((p) => p.endsWith('.html'));
const schemaDir = path.join(root, 'crm/model/schemas'); const schemas = fs.existsSync(schemaDir) ? fs.readdirSync(schemaDir).filter((f) => f.endsWith('.json')) : [];
const m = {
  // lower is better
  innerHTML_writes: count(/\.innerHTML\s*=/g),
  largest_js_lines: Math.max(...js.map(lines)),
  js_files_over_1000_lines: js.filter((p) => lines(p) > 1000).length,
  html_with_inline_script: html.filter((p) => /<script(?![^>]*\bsrc=)[^>]*>\s*\S/i.test(read(p))).length,
  html_with_inline_style: html.filter((p) => /<style[\s>]|\sstyle="/i.test(read(p))).length,
  html_without_csp: html.filter((p) => !/Content-Security-Policy/i.test(read(p))).length,
  csp_unsafe: html.filter((p) => /unsafe-(eval|inline)/i.test(read(p))).length,
  schema_files_without_version: schemas.filter((f) => !/-\d+\.json$/.test(f)).length,
  // higher is better
  web_components: count(/customElements\.define\(/g),
  schema_files: schemas.length,
  versioned_site_folders: ['latest', 'v'].filter((d) => fs.existsSync(path.join(built, d))).length,
};
const higher = new Set(['web_components', 'schema_files', 'versioned_site_folders']);
const hard = ['html_without_csp', 'csp_unsafe', 'html_with_inline_script'];
if (process.argv.includes('--write-baseline')) { fs.writeFileSync(basePath, JSON.stringify(m, null, 2) + '\n'); console.log('baseline written', m); process.exit(0); }
const base = JSON.parse(fs.readFileSync(basePath, 'utf8')); let bad = 0;
for (const [k, v] of Object.entries(m)) {
  const b = base[k]; const worse = b === undefined ? false : higher.has(k) ? v < b : v > b; const hardFail = hard.includes(k) && v > 0;
  const tag = hardFail ? 'FAIL (hard rule)' : worse ? 'FAIL (worse than baseline)' : v === b ? 'same' : 'better';
  if (hardFail || worse) bad++; console.log(`${tag.padEnd(26)} ${k}: ${v} (baseline ${b})`);
}
console.log(bad ? `${bad} NFR check(s) failed` : 'NFR checks: nothing worse than baseline'); process.exit(bad ? 1 : 0);
