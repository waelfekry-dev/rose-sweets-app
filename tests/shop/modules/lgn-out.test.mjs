import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-out is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-out.js', 'shop/lgn-out');
  if (!functions.length) throw new Error('module registers no function');
});
