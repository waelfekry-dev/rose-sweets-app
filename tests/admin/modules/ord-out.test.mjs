import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-out is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-out.js', 'admin/ord-out');
  if (!functions.length) throw new Error('module registers no function');
});
