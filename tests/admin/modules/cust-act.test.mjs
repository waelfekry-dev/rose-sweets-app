import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cust-act is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cust-act.js', 'admin/cust-act');
  if (!functions.length) throw new Error('module registers no function');
});
