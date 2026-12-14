import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/show is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/show.js', 'shop/show');
  if (!functions.length) throw new Error('module registers no function');
});
