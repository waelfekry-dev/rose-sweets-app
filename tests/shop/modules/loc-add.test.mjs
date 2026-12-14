import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/loc-add is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/loc-add.js', 'shop/loc-add');
  if (!functions.length) throw new Error('module registers no function');
});
