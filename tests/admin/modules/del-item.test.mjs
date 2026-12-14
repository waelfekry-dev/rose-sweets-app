import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/del-item is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/del-item.js', 'admin/del-item');
  if (!functions.length) throw new Error('module registers no function');
});
