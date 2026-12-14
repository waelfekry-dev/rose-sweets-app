import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/cat-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/cat-open.js', 'shop/cat-open');
  if (!functions.length) throw new Error('module registers no function');
});
