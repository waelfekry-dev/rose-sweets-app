import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/off-open-a is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/off-open-a.js', 'admin/off-open-a');
  if (!functions.length) throw new Error('module registers no function');
});
