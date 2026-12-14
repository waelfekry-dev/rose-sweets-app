import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/upd-bn is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/upd-bn.js', 'shop/upd-bn');
  if (!functions.length) throw new Error('module registers no function');
});
