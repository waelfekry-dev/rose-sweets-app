import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/unav-all is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/unav-all.js', 'admin/unav-all');
  if (!functions.length) throw new Error('module registers no function');
});
