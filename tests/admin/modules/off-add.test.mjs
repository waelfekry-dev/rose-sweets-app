import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/off-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/off-add.js', 'admin/off-add');
  if (!functions.length) throw new Error('module registers no function');
});
