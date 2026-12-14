import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-login is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-login.js', 'admin/a-login');
  if (!functions.length) throw new Error('module registers no function');
});
