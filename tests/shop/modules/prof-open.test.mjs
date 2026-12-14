import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/prof-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/prof-open.js', 'shop/prof-open');
  if (!functions.length) throw new Error('module registers no function');
});
