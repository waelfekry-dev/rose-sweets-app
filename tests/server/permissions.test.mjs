import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from '../helpers/gas.mjs';

const app = loadApp();

test('an owner token has full authority', () => {
  app.__reset();
  const { token } = app.issueToken_('');
  assert.equal(app.tokenScope_(token), 'full');
  assert.equal(app.tokenOk_(token), true);
});

test('a staff token can read orders but never write', () => {
  app.__reset();
  const { token } = app.issueToken_('o');
  assert.equal(app.tokenScope_(token), 'orders');
  assert.equal(app.tokenOk_(token), false);
});

test('unknown and revoked tokens carry no scope', () => {
  app.__reset();
  const { token } = app.issueToken_('');
  assert.equal(app.tokenInfo_('x'.repeat(64)), null);
  assert.equal(app.tokenInfo_('too-short'), null);
  app.revokeAll();
  assert.equal(app.tokenInfo_(token), null);
  assert.equal(app.tokenOk_(token), false);
});

test('pwOk_ matches the stored scrypt verifier and nothing else', () => {
  app.__reset();
  const salt = 'ab'.repeat(16);
  const h = app.__run(`hex_(NobleKdf.scrypt(utf8_('correct horse battery'), unhex_('${salt}'), { N: 2, r: 1, p: 1, dkLen: 32 }))`);
  const rec = { s: salt, h, N: 2, r: 1, p: 1 };
  assert.equal(app.pwOk_('correct horse battery', rec), true);
  assert.equal(app.pwOk_('wrong horse battery', rec), false);
});

test('customer tokens die with the account', () => {
  app.__reset();
  app.saveCusts_([{ id: '01012345678', st: 'active', pw: 'x' }]);
  const { token } = app.issueToken_('c', '01012345678');
  assert.equal(app.tokenScope_(token), 'customer');
  app.saveCusts_([{ id: '01012345678', st: 'blocked', pw: 'x' }]);
  assert.equal(app.tokenInfo_(token), null);
});
