import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-verify is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-verify.js', 'admin/a-verify');
  if (!functions.length) throw new Error('module registers no function');
});
