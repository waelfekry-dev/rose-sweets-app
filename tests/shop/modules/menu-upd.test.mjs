import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/menu-upd is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/menu-upd.js', 'shop/menu-upd');
  if (!functions.length) throw new Error('module registers no function');
});
