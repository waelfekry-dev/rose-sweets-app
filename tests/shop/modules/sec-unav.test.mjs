import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/sec-unav is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/sec-unav.js', 'shop/sec-unav');
  if (!functions.length) throw new Error('module registers no function');
});
