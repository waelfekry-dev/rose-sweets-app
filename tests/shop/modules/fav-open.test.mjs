import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/fav-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/fav-open.js', 'shop/fav-open');
  if (!functions.length) throw new Error('module registers no function');
});
