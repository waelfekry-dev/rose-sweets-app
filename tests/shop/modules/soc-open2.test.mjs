import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/soc-open2 is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/soc-open2.js', 'shop/soc-open2');
  if (!functions.length) throw new Error('module registers no function');
});
