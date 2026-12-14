import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/p-add is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/p-add.js', 'shop/p-add');
  if (!functions.length) throw new Error('module registers no function');
});
