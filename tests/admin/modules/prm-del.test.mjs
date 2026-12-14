import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-del is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-del.js', 'admin/prm-del');
  if (!functions.length) throw new Error('module registers no function');
});
