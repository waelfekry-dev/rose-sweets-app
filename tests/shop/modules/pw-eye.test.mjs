import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pw-eye is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pw-eye.js', 'shop/pw-eye');
  if (!functions.length) throw new Error('module registers no function');
});
