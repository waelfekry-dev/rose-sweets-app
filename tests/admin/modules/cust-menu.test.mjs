import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-menu is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-menu.js', 'admin/cust-menu');
  if (!functions.length) throw new Error('module registers no function');
});
