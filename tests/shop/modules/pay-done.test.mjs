import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pay-done is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pay-done.js', 'shop/pay-done');
  if (!functions.length) throw new Error('module registers no function');
});
