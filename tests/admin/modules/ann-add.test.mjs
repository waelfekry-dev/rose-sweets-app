import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ann-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ann-add.js', 'admin/ann-add');
  if (!functions.length) throw new Error('module registers no function');
});
