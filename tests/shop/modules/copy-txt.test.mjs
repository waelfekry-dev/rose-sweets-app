import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/copy-txt is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/copy-txt.js', 'shop/copy-txt');
  if (!functions.length) throw new Error('module registers no function');
});
