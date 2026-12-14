import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/srch-clr is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/srch-clr.js', 'shop/srch-clr');
  if (!functions.length) throw new Error('module registers no function');
});
