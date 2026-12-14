import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-login is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-login.js', 'shop/lgn-login');
  if (!functions.length) throw new Error('module registers no function');
});
