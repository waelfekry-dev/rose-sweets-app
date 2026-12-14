import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/set-unit is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/set-unit.js', 'admin/set-unit');
  if (!functions.length) throw new Error('module registers no function');
});
