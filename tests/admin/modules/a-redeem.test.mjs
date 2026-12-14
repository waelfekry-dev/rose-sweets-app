import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-redeem is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-redeem.js', 'admin/a-redeem');
  if (!functions.length) throw new Error('module registers no function');
});
