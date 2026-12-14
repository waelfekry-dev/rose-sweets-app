import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/unav-tog is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/unav-tog.js', 'shop/unav-tog');
  if (!functions.length) throw new Error('module registers no function');
});
