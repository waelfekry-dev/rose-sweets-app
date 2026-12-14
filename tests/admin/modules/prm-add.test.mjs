import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-add.js', 'admin/prm-add');
  if (!functions.length) throw new Error('module registers no function');
});
