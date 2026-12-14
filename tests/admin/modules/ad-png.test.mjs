import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-png is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-png.js', 'admin/ad-png');
  if (!functions.length) throw new Error('module registers no function');
});
