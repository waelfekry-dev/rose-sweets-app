import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/fb-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/fb-open.js', 'admin/fb-open');
  if (!functions.length) throw new Error('module registers no function');
});
