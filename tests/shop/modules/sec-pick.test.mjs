import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/sec-pick is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/sec-pick.js', 'shop/sec-pick');
  if (!functions.length) throw new Error('module registers no function');
});
