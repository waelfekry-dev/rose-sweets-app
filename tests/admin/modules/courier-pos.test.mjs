import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/courier-pos is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/courier-pos.js', 'admin/courier-pos');
  if (!functions.length) throw new Error('module registers no function');
});
