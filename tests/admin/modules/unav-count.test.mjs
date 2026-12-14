import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/unav-count is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/unav-count.js', 'admin/unav-count');
  if (!functions.length) throw new Error('module registers no function');
});
