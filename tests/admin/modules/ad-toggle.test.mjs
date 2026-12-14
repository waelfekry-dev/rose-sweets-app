import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-toggle is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-toggle.js', 'admin/ad-toggle');
  if (!functions.length) throw new Error('module registers no function');
});
