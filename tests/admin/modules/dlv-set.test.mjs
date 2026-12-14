import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/dlv-set is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/dlv-set.js', 'admin/dlv-set');
  if (!functions.length) throw new Error('module registers no function');
});
