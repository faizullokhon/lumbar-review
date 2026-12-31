/* Fails the build if private medical data could reach a public place.
   Usage: node scripts/privacy-check.mjs <folder>
   Optional: PRIVATE_TERMS=/path/to/list.txt (one word per line, kept outside the repository). */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { basename, extname, join, relative } from 'node:path';
const root = process.argv[2] ?? 'dist'; const problems = [];
const skip = new Set(['node_modules', '.git', 'test-results', 'playwright-report', 'dist-ssr', ...(root === 'dist' ? [] : ['dist'])]);
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (skip.has(e.name) ? [] : walk(join(d, e.name))) : [join(d, e.name)]));
if (!existsSync(root)) { console.error(`privacy-check: ${root} does not exist`); process.exit(1); }
const terms = process.env.PRIVATE_TERMS && existsSync(process.env.PRIVATE_TERMS) ? readFileSync(process.env.PRIVATE_TERMS, 'utf8').split('\n').map((x) => x.trim().toLowerCase()).filter((x) => x.length > 3) : [];
const v1 = new Set(['source.md', 'review.md', 'data.js']); const scans = new Set(['.dcm', '.dicom', '.bmp', '.zip', '.lumbar', '.pdf', '.tif', '.tiff', '.nii']);
/* Labels that appear on real reports. This is a safety net, not a proof: read what you commit. */
const personal = [/\b(patient(?:'s)? name|date of birth|medical record (?:number|no))\s*[:=]\s*\S/i, /(?:^|\n)\s*patient\s*:\s*\S/i, /(?:^|\n)\s*(?:Ф\.?\s?И\.?\s?О\.?|Пациент(?:ка)?|Дата рождения|Год рождения)\s*:\s*\S/i];
const files = walk(root);
for (const f of files) {
  const name = basename(f), ext = extname(f).toLowerCase(), rel = relative(root, f) || f;
  if (v1.has(name)) problems.push(`${rel}: file from version 1 that must not come back`);
  if (scans.has(ext)) problems.push(`${rel}: scan, archive or document type is not allowed here`);
  if (/private|my-record|lumbar-backup/i.test(name) ) problems.push(`${rel}: file name looks like a private export`);
  if (statSync(f).size > 5_000_000 || /\.(png|woff2|ico|jpg|webp)$/i.test(name)) continue;
  const text = readFileSync(f, 'utf8');
  const rec = /format["']?\s*:\s*["'`]lumbar-record["'`]([\s\S]{0,300})/.exec(text);
  if (rec && !/demo["']?\s*:\s*(true|!0|boolean)\b/.test(rec[1])) problems.push(`${rel}: contains a medical record that is not marked as sample data`);
  if (personal.some((x) => x.test(text))) problems.push(`${rel}: looks like patient details`);
  if (/["']?format["']?\s*:\s*["'`]lumbar-(record|backup|sealed)["'`]/.test(text) && ext === '.json') problems.push(`${rel}: contains an exported record`);
  if (/\bwindow\.REVIEW\b/.test(text)) problems.push(`${rel}: contains version 1 review data`);
  if (root === 'dist') for (const m of text.matchAll(/[\w.+-]+@(gmail|mail|yandex|outlook|icloud|yahoo)\.\w+/gi)) problems.push(`${rel}: personal e-mail address ${m[0].slice(0, 2)}…`);
  const low = text.toLowerCase(); for (const t of terms) if (low.includes(t)) problems.push(`${rel}: contains a word from the private list`);
}
if (problems.length) { console.error(`privacy-check FAILED (${problems.length})\n- ${[...new Set(problems)].join('\n- ')}`); process.exit(1); }
console.log(`privacy-check passed: ${files.length} files${terms.length ? `, ${terms.length} private words checked` : ''}`);
