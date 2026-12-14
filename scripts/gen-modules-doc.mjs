#!/usr/bin/env node
/**
 * Regenerate docs/MODULES.md: every button/action on every page, the file that owns it,
 * and the functions inside that file. Run after adding or moving a module.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = [];
out.push('# خريطة الأزرار والوظائف\n');
out.push('كل زر أو دالة في التطبيق لها ملف واحد واسم واحد. عدّل الملف ده بس، والباقي مايتأثرش.\n');

for (const page of ['shop', 'admin']) {
  const dir = path.join(ROOT, `src/js/${page}`);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  out.push(`\n## صفحة ${page === 'shop' ? 'المتجر (العميل)' : 'الأدمن (صاحب المحل)'}\n`);
  out.push('| الموديول | الملف | الدوال |');
  out.push('| --- | --- | --- |');
  for (const f of manifest.scripts) {
    if (f === '00-registry.js') continue;
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    const id = (src.match(/RoseApp\.module\('([^']+)'/) || [])[1] || f;
    const fns = [...src.matchAll(/^function ([A-Za-z_$][\w$]*)/gm)].map(m => m[1]);
    out.push(`| \`${id}\` | \`src/js/${page}/${f}\` | ${fns.map(x => '`' + x + '`').join(', ')} |`);
  }
}

const actionsDir = path.join(ROOT, 'src/server/actions');
out.push('\n## السيرفر (Actions)\n');
out.push('| الأكشن | الملف | الدالة |');
out.push('| --- | --- | --- |');
for (const f of fs.readdirSync(actionsDir).filter(f => f.endsWith('.js')).sort()) {
  const src = fs.readFileSync(path.join(actionsDir, f), 'utf8');
  const fn = (src.match(/function (act_[A-Za-z0-9_]+)/) || [])[1] || '';
  out.push(`| \`${f.replace(/\.js$/, '')}\` | \`src/server/actions/${f}\` | \`${fn}\` |`);
}
fs.writeFileSync(path.join(ROOT, 'docs/MODULES.md'), out.join('\n') + '\n');
console.log(`docs/MODULES.md written`);
