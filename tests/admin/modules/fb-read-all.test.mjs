import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/fb-read-all is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/fb-read-all.js', 'admin/fb-read-all');
  if (!functions.length) throw new Error('module registers no function');
});
