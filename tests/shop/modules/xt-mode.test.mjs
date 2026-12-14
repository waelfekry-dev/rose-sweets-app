import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/xt-mode is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/xt-mode.js', 'shop/xt-mode');
  if (!functions.length) throw new Error('module registers no function');
});
