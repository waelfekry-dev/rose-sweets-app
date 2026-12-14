import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lang-set is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lang-set.js', 'shop/lang-set');
  if (!functions.length) throw new Error('module registers no function');
});
