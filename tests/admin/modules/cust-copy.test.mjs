import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-copy is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-copy.js', 'admin/cust-copy');
  if (!functions.length) throw new Error('module registers no function');
});
