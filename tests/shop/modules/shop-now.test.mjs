import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/shop-now is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/shop-now.js', 'shop/shop-now');
  if (!functions.length) throw new Error('module registers no function');
});
