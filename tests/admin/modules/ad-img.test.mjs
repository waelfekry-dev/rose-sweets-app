import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-img is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-img.js', 'admin/ad-img');
  if (!functions.length) throw new Error('module registers no function');
});
