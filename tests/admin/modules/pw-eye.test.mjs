import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pw-eye is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pw-eye.js', 'admin/pw-eye');
  if (!functions.length) throw new Error('module registers no function');
});
