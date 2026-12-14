import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/shop-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/shop-save.js', 'admin/shop-save');
  if (!functions.length) throw new Error('module registers no function');
});
