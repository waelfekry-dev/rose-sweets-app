import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/shop-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/shop-open.js', 'admin/shop-open');
  if (!functions.length) throw new Error('module registers no function');
});
