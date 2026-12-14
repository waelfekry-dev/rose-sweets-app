import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cx-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cx-open.js', 'admin/cx-open');
  if (!functions.length) throw new Error('module registers no function');
});
