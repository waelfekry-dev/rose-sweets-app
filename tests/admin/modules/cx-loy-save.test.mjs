import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cx-loy-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cx-loy-save.js', 'admin/cx-loy-save');
  if (!functions.length) throw new Error('module registers no function');
});
