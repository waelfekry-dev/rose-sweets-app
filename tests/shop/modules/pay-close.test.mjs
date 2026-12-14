import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pay-close is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pay-close.js', 'shop/pay-close');
  if (!functions.length) throw new Error('module registers no function');
});
