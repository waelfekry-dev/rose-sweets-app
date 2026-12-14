import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cx-sub-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cx-sub-add.js', 'admin/cx-sub-add');
  if (!functions.length) throw new Error('module registers no function');
});
