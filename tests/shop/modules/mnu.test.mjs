import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mnu is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mnu.js', 'shop/mnu');
  if (!functions.length) throw new Error('module registers no function');
});
