import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/ava-pick is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/ava-pick.js', 'shop/ava-pick');
  if (!functions.length) throw new Error('module registers no function');
});
