import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp, post, body } from '../helpers/gas.mjs';

const app = loadApp();
const A = '01000000000', B = '01012345678';

function seed() {
  app.__reset();
  app.saveCusts_([
    { id: A, st: 'active', pw: 'x', name: 'صاحب الحساب', addr: 'شارع ١' },
    { id: B, st: 'active', pw: 'x', name: 'حساب تاني', addr: 'شارع ٢' },
  ]);
  return {
    tokA: app.issueToken_('c', A).token,
    tokB: app.issueToken_('c', B).token,
    owner: app.issueToken_('').token,
    staff: app.issueToken_('o').token,
  };
}
const cust = id => app.custBy_(app.custs_(), 'id', id);

test('custprof / custget / avaset / avaget refuse a call with no token', () => {
  seed();
  for (const action of ['custprof', 'custget', 'avaset', 'avaget']) {
    assert.deepEqual(body(post(app, { action, ph: A })), { ok: false, error: 'auth' }, action);
  }
  assert.equal(cust(A).name, 'صاحب الحساب');
  assert.equal(cust(A).addr, 'شارع ١');
});

test('a person token cannot read or write another phone', () => {
  const { tokA } = seed();
  assert.deepEqual(body(post(app, { action: 'custprof', ph: B, name: 'متلاعب', addr: 'عنوان', token: tokA })), { ok: false, error: 'scope' });
  assert.equal(cust(B).name, 'حساب تاني');
  assert.equal(cust(B).addr, 'شارع ٢');
  assert.deepEqual(body(post(app, { action: 'custget', ph: B, token: tokA })), { ok: false, error: 'scope' });
  assert.deepEqual(body(post(app, { action: 'avaset', ph: B, img: 'data:image/jpeg;base64,AA', token: tokA })), { ok: false, error: 'scope' });
  assert.deepEqual(body(post(app, { action: 'avaget', ph: B, token: tokA })), { ok: false, error: 'scope' });
});

test('a person token works on its own phone', () => {
  const { tokA } = seed();
  assert.deepEqual(body(post(app, { action: 'custprof', ph: A, name: 'اسم جديد', addr: 'عنوان جديد', token: tokA })), { ok: true, name: 'اسم جديد', addr: 'عنوان جديد' });
  assert.deepEqual(body(post(app, { action: 'custget', ph: A, token: tokA })), { ok: true, name: 'اسم جديد', addr: 'عنوان جديد', ph: A });
  assert.deepEqual(body(post(app, { action: 'avaset', ph: A, img: 'data:image/jpeg;base64,AA', token: tokA })), { ok: true });
  assert.deepEqual(body(post(app, { action: 'avaget', ph: A, token: tokA })), { ok: true, img: 'data:image/jpeg;base64,AA' });
});

test('a staff token and a blocked customer token cannot touch profile data', () => {
  const { staff, tokB } = seed();
  assert.deepEqual(body(post(app, { action: 'custprof', ph: A, name: 'x', token: staff })), { ok: false, error: 'scope' });
  app.saveCusts_([{ id: B, st: 'blocked', pw: 'x', name: 'حساب تاني', addr: 'شارع ٢' }]);
  assert.deepEqual(body(post(app, { action: 'custprof', ph: B, name: 'x', token: tokB })), { ok: false, error: 'auth' });
});

test('the owner token may act for any phone', () => {
  const { owner } = seed();
  assert.deepEqual(body(post(app, { action: 'custprof', ph: B, name: 'من المالك', addr: 'عنوان', token: owner })), { ok: true, name: 'من المالك', addr: 'عنوان' });
  assert.deepEqual(body(post(app, { action: 'custget', ph: B, token: owner })), { ok: true, name: 'من المالك', addr: 'عنوان', ph: B });
});
