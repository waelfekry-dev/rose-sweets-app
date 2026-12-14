import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-edit is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-edit.js', 'admin/prm-edit');
  if (!functions.length) throw new Error('module registers no function');
});
