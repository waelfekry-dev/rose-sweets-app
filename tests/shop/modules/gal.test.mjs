import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/gal is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/gal.js', 'shop/gal');
  if (!functions.length) throw new Error('module registers no function');
});
