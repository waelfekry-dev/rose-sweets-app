import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mine-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mine-open.js', 'shop/mine-open');
  if (!functions.length) throw new Error('module registers no function');
});
