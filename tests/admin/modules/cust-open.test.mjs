import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-open.js', 'admin/cust-open');
  if (!functions.length) throw new Error('module registers no function');
});
