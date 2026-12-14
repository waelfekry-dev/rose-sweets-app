import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/lgn-new is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/lgn-new.js', 'shop/lgn-new');
  if (!functions.length) throw new Error('module registers no function');
});
