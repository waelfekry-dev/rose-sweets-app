import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rv-pick is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rv-pick.js', 'shop/rv-pick');
  if (!functions.length) throw new Error('module registers no function');
});
