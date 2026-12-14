import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/staff-out is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/staff-out.js', 'admin/staff-out');
  if (!functions.length) throw new Error('module registers no function');
});
