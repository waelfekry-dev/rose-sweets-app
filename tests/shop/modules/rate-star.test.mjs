import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rate-star is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rate-star.js', 'shop/rate-star');
  if (!functions.length) throw new Error('module registers no function');
});
