import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cx-reset is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cx-reset.js', 'admin/cx-reset');
  if (!functions.length) throw new Error('module registers no function');
});
