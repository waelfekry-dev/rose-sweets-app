import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/shared is self-contained', () => {
  const { functions } = checkModule('src/js/admin/10-shared.js', 'admin/shared');
  if (!functions.length) throw new Error('module registers no function');
});
