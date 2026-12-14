import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pay-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pay-open.js', 'shop/pay-open');
  if (!functions.length) throw new Error('module registers no function');
});
