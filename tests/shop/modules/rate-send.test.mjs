import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rate-send is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rate-send.js', 'shop/rate-send');
  if (!functions.length) throw new Error('module registers no function');
});
