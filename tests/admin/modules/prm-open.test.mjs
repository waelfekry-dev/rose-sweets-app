import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-open.js', 'admin/prm-open');
  if (!functions.length) throw new Error('module registers no function');
});
