import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/unav-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/unav-open.js', 'admin/unav-open');
  if (!functions.length) throw new Error('module registers no function');
});
