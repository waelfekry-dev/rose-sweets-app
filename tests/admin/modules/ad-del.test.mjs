import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-del is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-del.js', 'admin/ad-del');
  if (!functions.length) throw new Error('module registers no function');
});
