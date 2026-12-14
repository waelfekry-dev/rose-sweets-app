import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-toggle is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-toggle.js', 'admin/cust-toggle');
  if (!functions.length) throw new Error('module registers no function');
});
