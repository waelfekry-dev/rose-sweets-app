import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/srch is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/srch.js', 'shop/srch');
  if (!functions.length) throw new Error('module registers no function');
});
