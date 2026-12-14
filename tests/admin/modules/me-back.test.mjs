import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/me-back is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/me-back.js', 'admin/me-back');
  if (!functions.length) throw new Error('module registers no function');
});
