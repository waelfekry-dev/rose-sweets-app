import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-fee is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-fee.js', 'admin/ord-fee');
  if (!functions.length) throw new Error('module registers no function');
});
