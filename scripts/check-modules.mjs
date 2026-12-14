#!/usr/bin/env node
/**
 * Module rules, enforced on every push:
 *  - each page loads: registry, shared, one file per button module, then state;
 *  - every module file declares only functions and returns exactly those functions;
 *  - no function is registered by two modules (no duplicated button logic);
 *  - the state file holds state only, never code;
 *  - every server action file is reachable from the POST router.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';
import { ROOT } from '../tests/helpers/gas.mjs';
import { checkModule } from '../tests/helpers/modules.mjs';

const problems = [];
for (const page of ['shop', 'admin']) {
  const dir = path.join(ROOT, 'src/js', page);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  const scripts = manifest.scripts;
  if (scripts[0] !== '00-registry.js') problems.push(`${page}: registry must load first`);
  if (scripts[scripts.length - 1] !== '90-state.js') problems.push(`${page}: state must load last`);
  const seen = new Map();
  for (const f of scripts) {
    if (f === '00-registry.js') continue;
    const rel = `src/js/${page}/${f}`;
    if (f === '90-state.js') {
      const ast = acorn.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'), { ecmaVersion: 2022 });
      const fns = ast.body.filter(n => n.type === 'FunctionDeclaration');
      if (fns.length) problems.push(`${rel}: functions belong in a module, not in the state file`);
      continue;
    }
    const id = f === '10-shared.js' ? `${page}/shared` : `${page}/${f.replace(/^features\//, '').replace(/\.js$/, '')}`;
    try {
      const { functions } = checkModule(rel, id);
      for (const fn of functions) {
        if (seen.has(fn)) problems.push(`${rel}: ${fn} is already registered by ${seen.get(fn)}`);
        seen.set(fn, rel);
      }
    } catch (e) { problems.push(e.message); }
  }
}
const router = fs.readFileSync(path.join(ROOT, 'src/server/75-api-post.js'), 'utf8');
const dispatched = new Set([...router.matchAll(/if \(b\.action === '([a-z0-9_]+)'\) return act_/g)].map(m => m[1]));
const files = fs.readdirSync(path.join(ROOT, 'src/server/actions')).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
for (const f of files) if (!dispatched.has(f)) problems.push(`src/server/actions/${f}.js is never dispatched`);
for (const a of dispatched) if (!files.includes(a)) problems.push(`action ${a} has no file in src/server/actions`);

if (problems.length) {
  console.error(`module rules: ${problems.length} problem(s)`);
  for (const p of problems) console.error('  - ' + p);
  process.exit(1);
}
console.log(`module rules: ok (${files.length} server actions)`);
