import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/off-img is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/off-img.js', 'admin/off-img');
  if (!functions.length) throw new Error('module registers no function');
});
