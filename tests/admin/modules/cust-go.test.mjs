import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-go is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-go.js', 'admin/cust-go');
  if (!functions.length) throw new Error('module registers no function');
});
