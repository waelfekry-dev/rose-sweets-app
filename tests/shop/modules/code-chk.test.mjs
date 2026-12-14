import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/code-chk is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/code-chk.js', 'shop/code-chk');
  if (!functions.length) throw new Error('module registers no function');
});
