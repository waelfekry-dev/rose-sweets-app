import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/shop-call is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/shop-call.js', 'shop/shop-call');
  if (!functions.length) throw new Error('module registers no function');
});
