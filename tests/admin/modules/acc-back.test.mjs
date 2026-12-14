import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/acc-back is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/acc-back.js', 'admin/acc-back');
  if (!functions.length) throw new Error('module registers no function');
});
