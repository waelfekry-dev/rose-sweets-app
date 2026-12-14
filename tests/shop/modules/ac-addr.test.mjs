import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/ac-addr is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/ac-addr.js', 'shop/ac-addr');
  if (!functions.length) throw new Error('module registers no function');
});
