import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/c-del is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/c-del.js', 'admin/c-del');
  if (!functions.length) throw new Error('module registers no function');
});
