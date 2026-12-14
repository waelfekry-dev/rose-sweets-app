import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/ch is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/ch.js', 'shop/ch');
  if (!functions.length) throw new Error('module registers no function');
});
