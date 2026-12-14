import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/c-inv is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/c-inv.js', 'admin/c-inv');
  if (!functions.length) throw new Error('module registers no function');
});
