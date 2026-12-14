import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/usr-tap is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/usr-tap.js', 'shop/usr-tap');
  if (!functions.length) throw new Error('module registers no function');
});
