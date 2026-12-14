import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/stats-reset is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/stats-reset.js', 'admin/stats-reset');
  if (!functions.length) throw new Error('module registers no function');
});
