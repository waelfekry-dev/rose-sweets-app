import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/not-open-a is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/not-open-a.js', 'admin/not-open-a');
  if (!functions.length) throw new Error('module registers no function');
});
