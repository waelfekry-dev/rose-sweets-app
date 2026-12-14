import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/priv-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/priv-open.js', 'shop/priv-open');
  if (!functions.length) throw new Error('module registers no function');
});
