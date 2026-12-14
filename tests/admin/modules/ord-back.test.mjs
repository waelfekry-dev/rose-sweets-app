import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-back is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-back.js', 'admin/ord-back');
  if (!functions.length) throw new Error('module registers no function');
});
