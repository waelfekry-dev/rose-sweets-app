import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/chpw-save is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/chpw-save.js', 'shop/chpw-save');
  if (!functions.length) throw new Error('module registers no function');
});
