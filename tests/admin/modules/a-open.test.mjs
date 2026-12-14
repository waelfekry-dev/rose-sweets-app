import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-open.js', 'admin/a-open');
  if (!functions.length) throw new Error('module registers no function');
});
