import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-dev is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-dev.js', 'admin/a-dev');
  if (!functions.length) throw new Error('module registers no function');
});
