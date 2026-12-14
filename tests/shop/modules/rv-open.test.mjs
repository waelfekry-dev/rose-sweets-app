import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rv-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rv-open.js', 'shop/rv-open');
  if (!functions.length) throw new Error('module registers no function');
});
