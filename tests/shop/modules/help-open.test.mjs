import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/help-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/help-open.js', 'shop/help-open');
  if (!functions.length) throw new Error('module registers no function');
});
