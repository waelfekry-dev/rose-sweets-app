import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/save-item is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/save-item.js', 'admin/save-item');
  if (!functions.length) throw new Error('module registers no function');
});
