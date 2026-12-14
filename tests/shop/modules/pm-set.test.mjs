import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pm-set is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pm-set.js', 'shop/pm-set');
  if (!functions.length) throw new Error('module registers no function');
});
