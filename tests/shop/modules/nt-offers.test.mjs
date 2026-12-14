import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/nt-offers is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/nt-offers.js', 'shop/nt-offers');
  if (!functions.length) throw new Error('module registers no function');
});
