import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/sw-toast is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/sw-toast.js', 'shop/sw-toast');
  if (!functions.length) throw new Error('module registers no function');
});
