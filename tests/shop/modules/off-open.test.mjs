import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/off-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/off-open.js', 'shop/off-open');
  if (!functions.length) throw new Error('module registers no function');
});
