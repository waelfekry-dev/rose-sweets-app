import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cod-open-a is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cod-open-a.js', 'admin/cod-open-a');
  if (!functions.length) throw new Error('module registers no function');
});
