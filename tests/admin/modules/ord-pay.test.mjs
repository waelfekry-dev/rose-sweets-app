import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-pay is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-pay.js', 'admin/ord-pay');
  if (!functions.length) throw new Error('module registers no function');
});
