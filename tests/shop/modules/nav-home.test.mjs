import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/nav-home is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/nav-home.js', 'shop/nav-home');
  if (!functions.length) throw new Error('module registers no function');
});
