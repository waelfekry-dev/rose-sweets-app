import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/admin-enter is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/admin-enter.js', 'admin/admin-enter');
  if (!functions.length) throw new Error('module registers no function');
});
