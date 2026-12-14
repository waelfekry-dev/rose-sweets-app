import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadApp, post, body, ROOT } from '../helpers/gas.mjs';

const app = loadApp();

test('an unknown action is refused without touching anything', () => {
  app.__reset();
  assert.deepEqual(body(post(app, { action: 'not-a-real-action' })), { ok: false, error: 'auth' });
  const { token } = app.issueToken_('');
  assert.deepEqual(body(post(app, { action: 'not-a-real-action', token })), { ok: false, error: 'action' });
});

test('public actions answer without a token', () => {
  app.__reset();
  const pub = body(post(app, { action: 'pubset' }));
  assert.equal(pub.ok, true);
  assert.equal(typeof pub.guest, 'boolean');
});

test('a write action without a token is refused', () => {
  app.__reset();
  assert.deepEqual(body(post(app, { action: 'save', items: [] })), { ok: false, error: 'auth' });
});

test('a malformed body is refused', () => {
  app.__reset();
  assert.deepEqual(body(app.doPost({ postData: { contents: '{not json', length: 8 }, parameter: {} })), { ok: false, error: 'json' });
  assert.deepEqual(body(app.doPost({ postData: { contents: '[]', length: 2 }, parameter: {} })), { ok: false, error: 'action' });
});

test('every action file is dispatched and every dispatch has a file', () => {
  const router = fs.readFileSync(path.join(ROOT, 'src/server/75-api-post.js'), 'utf8');
  const dispatched = new Set([...router.matchAll(/if \(b\.action === '([a-z0-9_]+)'\) return act_/g)].map(m => m[1]));
  const files = fs.readdirSync(path.join(ROOT, 'src/server/actions')).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
  assert.deepEqual([...files].sort(), [...dispatched].sort(), 'src/server/actions must match the router dispatch table');
});
