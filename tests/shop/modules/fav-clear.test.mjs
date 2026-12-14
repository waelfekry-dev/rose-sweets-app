import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/fav-clear is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/fav-clear.js', 'shop/fav-clear');
  if (!functions.length) throw new Error('module registers no function');
});
