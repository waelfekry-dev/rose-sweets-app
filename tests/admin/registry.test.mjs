import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadPageModules, markupHandlers, definedFunctions, NOT_ACTIONS } from '../helpers/modules.mjs';

const page = 'admin';
const { app, files } = loadPageModules(page);

test('every module loads and registers its actions', () => {
  const features = files.filter(f => f.startsWith('features/'));
  assert.equal(Object.keys(app.modules).length, features.length + 1, 'one module per feature file plus shared');
  for (const [id, fns] of Object.entries(app.modules)) {
    assert.ok(fns.length > 0, `${id} registers nothing`);
    for (const fn of fns) assert.equal(typeof app.actions[fn], 'function', `${id}: ${fn} is not callable`);
  }
});

test('no action is registered by two modules', () => {
  const seen = new Map();
  for (const [id, fns] of Object.entries(app.modules)) {
    for (const fn of fns) {
      assert.ok(!seen.has(fn), `${fn} is registered by both ${seen.get(fn)} and ${id}`);
      seen.set(fn, id);
    }
  }
});

test('every button in the markup has code behind it', () => {
  const handlers = [...markupHandlers(page)].filter(h => !NOT_ACTIONS.has(h));
  assert.ok(handlers.length > 20, 'markup handlers were found');
  const defined = definedFunctions(page);
  const missing = handlers.filter(h => !app.actions[h] && !defined.has(h)).sort();
  assert.deepEqual(missing, [], 'buttons wired to nothing');
});

test('no handler is defined twice on the page', () => {
  const counts = new Map();
  for (const fns of Object.values(app.modules)) for (const fn of fns) counts.set(fn, (counts.get(fn) || 0) + 1);
  const dup = [...counts].filter(([, n]) => n > 1).map(([n]) => n);
  assert.deepEqual(dup, [], 'duplicated handlers');
});

test('the page markup loads the script bundle exactly once', () => {
  const html = fs.readFileSync(new URL('../../src/html/admin.html', import.meta.url), 'utf8');
  assert.equal((html.match(/<!--JS-->/g) || []).length, 1);
});
