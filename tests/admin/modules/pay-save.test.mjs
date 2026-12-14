import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pay-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pay-save.js', 'admin/pay-save');
  if (!functions.length) throw new Error('module registers no function');
});
