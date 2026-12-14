import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/cart-keep is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/cart-keep.js', 'shop/cart-keep');
  if (!functions.length) throw new Error('module registers no function');
});
