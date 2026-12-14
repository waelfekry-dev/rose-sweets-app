import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-pay-arm is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-pay-arm.js', 'admin/ord-pay-arm');
  if (!functions.length) throw new Error('module registers no function');
});
