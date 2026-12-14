import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mine-del is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mine-del.js', 'shop/mine-del');
  if (!functions.length) throw new Error('module registers no function');
});
