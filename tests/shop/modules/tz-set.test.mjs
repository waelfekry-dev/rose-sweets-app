import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/tz-set is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/tz-set.js', 'shop/tz-set');
  if (!functions.length) throw new Error('module registers no function');
});
