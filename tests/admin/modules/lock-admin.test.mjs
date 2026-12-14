import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/lock-admin is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/lock-admin.js', 'admin/lock-admin');
  if (!functions.length) throw new Error('module registers no function');
});
