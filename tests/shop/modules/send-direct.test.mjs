import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/send-direct is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/send-direct.js', 'shop/send-direct');
  if (!functions.length) throw new Error('module registers no function');
});
