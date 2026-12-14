import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/dlv-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/dlv-add.js', 'admin/dlv-add');
  if (!functions.length) throw new Error('module registers no function');
});
