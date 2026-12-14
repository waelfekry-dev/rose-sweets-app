import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/off-push is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/off-push.js', 'admin/off-push');
  if (!functions.length) throw new Error('module registers no function');
});
