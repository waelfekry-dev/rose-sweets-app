import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from '../helpers/gas.mjs';

const app = loadApp();
const CATALOG = { items: [{ id: 'cake20', name: 'Cake 20', category: 'torte', price: 200, unit: '', available: true }] };
const fresh = () => {
  app.__reset();
  app.writeCatalog_(CATALOG);
  app.setJson_('CODES', [{ c: 'SAVE10', pct: 10, exp: 0 }]);
  app.setJson_('PROMOS', [{ code: 'SAVE10', items: ['cake20'], m: 'promo text' }]);
};

test('a code is found after normalising what the customer typed', () => {
  fresh();
  assert.equal(app.codeFind_(' s a v e - 1 0 ').pct, 10);
  assert.equal(app.codeFind_('NOPE'), null);
});

test('an expired code is not found', () => {
  fresh();
  app.setJson_('CODES', [{ c: 'OLD10', pct: 10, exp: app.now_() - 1000 }]);
  assert.equal(app.codeFind_('OLD10'), null);
});

test('a promo is offered only for the items it names', () => {
  fresh();
  assert.equal(JSON.stringify(app.promoFor_([{ id: 'cake20', q: 1 }])), JSON.stringify({ c: 'SAVE10', pct: 10, m: 'promo text', exp: 0 }));
  assert.equal(app.promoFor_([{ id: 'other', q: 1 }]), null);
});

test('the order stores the discount the customer used', () => {
  fresh();
  const r = app.placeOrder_({ id: 'order_disc_000001', name: 'Test', phone: '01012345678', code: 'save10', lines: [{ id: 'cake20', q: 2 }] });
  assert.equal(r.ok, true);
  const o = app.readOrders_()[0];
  assert.equal(JSON.stringify(o.disc), JSON.stringify({ c: 'SAVE10', pct: 10 }));
  const before = o.lines.reduce((s, l) => s + l.p * l.q, 0);
  assert.equal(before, 400);
  assert.equal(Math.round(before * (1 - o.disc.pct / 100)), 360);
});

test('an unknown code fails the order instead of silently charging full price', () => {
  fresh();
  const r = app.placeOrder_({ id: 'order_disc_000002', name: 'Test', phone: '01012345678', code: 'FREEBEE', lines: [{ id: 'cake20', q: 1 }] });
  assert.equal(r.error, 'code');
  assert.equal(app.readOrders_().length, 0);
});
