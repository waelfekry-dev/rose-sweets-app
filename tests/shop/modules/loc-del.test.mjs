import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/loc-del is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/loc-del.js', 'shop/loc-del');
  if (!functions.length) throw new Error('module registers no function');
});
