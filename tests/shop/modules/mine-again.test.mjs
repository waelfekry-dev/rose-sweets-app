import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mine-again is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mine-again.js', 'shop/mine-again');
  if (!functions.length) throw new Error('module registers no function');
});
