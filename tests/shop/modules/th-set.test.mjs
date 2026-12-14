import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/th-set is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/th-set.js', 'shop/th-set');
  if (!functions.length) throw new Error('module registers no function');
});
