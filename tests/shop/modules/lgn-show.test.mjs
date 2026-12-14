import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-show is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-show.js', 'shop/lgn-show');
  if (!functions.length) throw new Error('module registers no function');
});
