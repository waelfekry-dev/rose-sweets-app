import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/bio-login is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/bio-login.js', 'admin/bio-login');
  if (!functions.length) throw new Error('module registers no function');
});
