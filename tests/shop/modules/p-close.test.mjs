import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/p-close is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/p-close.js', 'shop/p-close');
  if (!functions.length) throw new Error('module registers no function');
});
