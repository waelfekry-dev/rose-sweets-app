import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from '../helpers/gas.mjs';

const app = loadApp();
const CATALOG = { items: [
  { id: 'cake20', name: 'Cake 20', category: 'torte', price: 250, unit: '', available: true },
  { id: 'konafa', name: 'Konafa', category: 'sharqi', price: null, unit: 'كيلو', available: true },
  { id: 'hidden', name: 'Hidden', category: 'torte', price: 10, unit: '', available: false },
]};
const fresh = () => { app.__reset(); app.writeCatalog_(CATALOG); };
let seq = 0;
const order = extra => app.placeOrder_(Object.assign({ id: `order_${(++seq).toString(36).padStart(6, '0')}_test`, name: 'Test', phone: '01012345678', lines: [{ id: 'cake20', q: 2 }] }, extra));

test('a placed order keeps the price snapshot the invoice totals', () => {
  fresh();
  assert.equal(order().ok, true);
  const list = app.readOrders_();
  assert.equal(list.length, 1);
  assert.equal(JSON.stringify(list[0].lines), JSON.stringify([{ id: 'cake20', n: 'Cake 20', q: 2, u: '', p: 250 }]));
  const total = list[0].lines.reduce((s, l) => s + (l.p || 0) * l.q, 0);
  assert.equal(total, 500);
});

test('an item without a price stays price-on-confirmation', () => {
  fresh();
  assert.equal(order({ lines: [{ id: 'konafa', q: 1.5 }] }).ok, true);
  const line = app.readOrders_()[0].lines[0];
  assert.equal(line.p, null);
  assert.equal(line.u, 'كيلو');
});

test('contact, line and quantity validation reject bad orders', () => {
  fresh();
  assert.equal(order({ phone: '12345' }).error, 'contact');
  assert.equal(order({ name: '   ' }).error, 'contact');
  assert.equal(order({ lines: [] }).error, 'lines');
  assert.equal(order({ lines: [{ id: 'hidden', q: 1 }] }).error, 'lines');
  assert.equal(order({ lines: [{ id: 'cake20', q: 0.5 }] }).error, 'lines');
  assert.equal(order({ lines: [{ id: 'nope', q: 1 }] }).error, 'lines');
  assert.equal(app.readOrders_().length, 0);
});

test('a retried order id is idempotent, a changed one conflicts', () => {
  fresh();
  const id = 'order_retry_000001';
  assert.equal(app.placeOrder_({ id, name: 'Test', phone: '01012345678', lines: [{ id: 'cake20', q: 1 }] }).ok, true);
  const again = app.placeOrder_({ id, name: 'Test', phone: '01012345678', lines: [{ id: 'cake20', q: 1 }] });
  assert.equal(again.dup, true);
  assert.equal(app.placeOrder_({ id, name: 'Other', phone: '01012345678', lines: [{ id: 'cake20', q: 1 }] }).error, 'conflict');
  assert.equal(app.readOrders_().length, 1);
});

test('one phone is rate limited to three orders an hour', () => {
  fresh();
  for (let i = 0; i < 3; i++) assert.equal(order().ok, true);
  assert.equal(order().error, 'busy');
});

test('order status follows the four steps and the cancelled state', () => {
  assert.equal(app.custStatus_({}), 'open');
  assert.equal(app.custStatus_({ pr: 1 }), 'prep');
  assert.equal(app.custStatus_({ pr: 1, rd: 1 }), 'ready');
  assert.equal(app.custStatus_({ pr: 1, rd: 1, ou: 1 }), 'out');
  assert.equal(app.custStatus_({ done: true }), 'done');
  assert.equal(app.custStatus_({ done: true, cx: 1 }), 'cx');
});

test('a finished order is swept seven days after it was marked done', () => {
  fresh();
  const now = app.now_();
  app.writeOrders_([
    { id: 'a_old', t: now - 10 * 86400000, done: true, dt: now - 8 * 86400000 },
    { id: 'b_recent', t: now - 86400000, done: true, dt: now - 6 * 86400000 },
    { id: 'c_open', t: now - 30 * 86400000, done: false },
  ], true);
  const kept = app.sweepDone_().map(o => o.id);
  assert.equal(JSON.stringify(kept), JSON.stringify(['b_recent', 'c_open']));
});
