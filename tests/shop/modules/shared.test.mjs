import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/shared is self-contained', () => {
  const { functions } = checkModule('src/js/shop/10-shared.js', 'shop/shared');
  if (!functions.length) throw new Error('module registers no function');
});
