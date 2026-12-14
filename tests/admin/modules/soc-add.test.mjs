import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/soc-add is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/soc-add.js', 'admin/soc-add');
  if (!functions.length) throw new Error('module registers no function');
});
