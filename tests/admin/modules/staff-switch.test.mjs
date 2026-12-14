import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/staff-switch is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/staff-switch.js', 'admin/staff-switch');
  if (!functions.length) throw new Error('module registers no function');
});
