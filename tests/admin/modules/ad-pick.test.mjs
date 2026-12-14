import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-pick is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-pick.js', 'admin/ad-pick');
  if (!functions.length) throw new Error('module registers no function');
});
