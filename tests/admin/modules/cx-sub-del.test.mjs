import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cx-sub-del is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cx-sub-del.js', 'admin/cx-sub-del');
  if (!functions.length) throw new Error('module registers no function');
});
