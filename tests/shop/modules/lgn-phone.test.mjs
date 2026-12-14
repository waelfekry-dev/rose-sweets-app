import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-phone is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-phone.js', 'shop/lgn-phone');
  if (!functions.length) throw new Error('module registers no function');
});
