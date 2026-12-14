import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/acct-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/acct-open.js', 'shop/acct-open');
  if (!functions.length) throw new Error('module registers no function');
});
