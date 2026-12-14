import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ann-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ann-open.js', 'admin/ann-open');
  if (!functions.length) throw new Error('module registers no function');
});
