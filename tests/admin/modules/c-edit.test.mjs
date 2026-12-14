import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/c-edit is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/c-edit.js', 'admin/c-edit');
  if (!functions.length) throw new Error('module registers no function');
});
