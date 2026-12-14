import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-must-chpw is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-must-chpw.js', 'shop/lgn-must-chpw');
  if (!functions.length) throw new Error('module registers no function');
});
