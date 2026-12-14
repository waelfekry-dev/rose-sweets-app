import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/code-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/code-open.js', 'shop/code-open');
  if (!functions.length) throw new Error('module registers no function');
});
