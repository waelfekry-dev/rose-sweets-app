import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-pay-part is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-pay-part.js', 'admin/ord-pay-part');
  if (!functions.length) throw new Error('module registers no function');
});
