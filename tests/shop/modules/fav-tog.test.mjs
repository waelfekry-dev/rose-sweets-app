import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/fav-tog is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/fav-tog.js', 'shop/fav-tog');
  if (!functions.length) throw new Error('module registers no function');
});
