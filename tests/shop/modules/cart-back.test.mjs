import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/cart-back is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/cart-back.js', 'shop/cart-back');
  if (!functions.length) throw new Error('module registers no function');
});
