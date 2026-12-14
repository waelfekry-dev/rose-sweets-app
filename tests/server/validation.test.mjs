import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from '../helpers/gas.mjs';

const app = loadApp();

test('normPhone_ accepts every shape of an Egyptian mobile number', () => {
  for (const v of ['01012345678', '0101 234 5678', '0101-234-5678', '+201012345678', '00201012345678', '201012345678', '٠١٠١٢٣٤٥٦٧٨']) {
    assert.equal(app.normPhone_(v), '01012345678', `input ${v}`);
  }
});

test('normPhone_ rejects landlines, wrong lengths and junk', () => {
  for (const v of ['', '123', '0223456789', '0101234567', '010123456789', '02012345678', 'abc', null, undefined]) {
    assert.equal(app.normPhone_(v), '', `input ${String(v)}`);
  }
});

test('qOk_ allows whole pieces and half-kilo steps only', () => {
  assert.equal(app.qOk_(2, ''), true);
  assert.equal(app.qOk_(1.5, 'كيلو'), true);
  assert.equal(app.qOk_(0.25, 'كيلو'), false);
  assert.equal(app.qOk_(1.5, ''), false, 'a piece cannot be sold in halves');
  assert.equal(app.qOk_(0, ''), false);
  assert.equal(app.qOk_(51, ''), false);
});

test('normEmail_ keeps a plain address and rejects header-injection shapes', () => {
  assert.equal(app.normEmail_('  Owner@Example.COM '), 'owner@example.com');
  assert.equal(app.normEmail_('no-at-sign'), '');
  assert.equal(app.normEmail_('a@b'), '');
  assert.equal(app.normEmail_('a@example.com\nBcc: b@example.com'), '');
});

test('cleanName_ strips markup characters and squeezes spaces', () => {
  const cleaned = app.cleanName_('  Ahmed   <b>Ali</b> ');
  assert.ok(!cleaned.includes('<') && !cleaned.includes('>'), 'markup characters are removed');
  assert.ok(cleaned.startsWith('Ahmed'));
  assert.equal(app.cleanName_('x'.repeat(80)).length, 40);
});

test('normCode_ folds Arabic digits and ignores separators', () => {
  assert.equal(app.normCode_('  s-a 10 '), 'SA10');
  assert.equal(app.normCode_('١٢٣'), '123');
  assert.equal(app.normCode_(''), '');
});

test('owner password policy: 12+ characters, not a known weak one, not the email', () => {
  assert.equal(app.pwPolicy_('short1234', true), 'weak');
  assert.equal(app.pwPolicy_('aaaaaaaaaaaaa', true), 'weak');
  assert.equal(app.pwPolicy_('password1', true), 'weak');
  assert.equal(app.pwPolicy_('owner@example.com', true, 'owner@example.com'), 'weak');
  assert.equal(app.pwPolicy_('a-good-passphrase-42', true), '');
});
