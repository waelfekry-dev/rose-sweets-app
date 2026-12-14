import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pb-go is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pb-go.js', 'shop/pb-go');
  if (!functions.length) throw new Error('module registers no function');
});
