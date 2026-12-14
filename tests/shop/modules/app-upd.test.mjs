import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/app-upd is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/app-upd.js', 'shop/app-upd');
  if (!functions.length) throw new Error('module registers no function');
});
