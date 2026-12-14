import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/dlv-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/dlv-open.js', 'admin/dlv-open');
  if (!functions.length) throw new Error('module registers no function');
});
