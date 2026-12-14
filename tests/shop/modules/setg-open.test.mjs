import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/setg-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/setg-open.js', 'shop/setg-open');
  if (!functions.length) throw new Error('module registers no function');
});
