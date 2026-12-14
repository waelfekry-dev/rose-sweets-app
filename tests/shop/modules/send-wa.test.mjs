import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/send-wa is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/send-wa.js', 'shop/send-wa');
  if (!functions.length) throw new Error('module registers no function');
});
