import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/fb-mark is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/fb-mark.js', 'admin/fb-mark');
  if (!functions.length) throw new Error('module registers no function');
});
