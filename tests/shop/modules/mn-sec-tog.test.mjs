import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mn-sec-tog is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mn-sec-tog.js', 'shop/mn-sec-tog');
  if (!functions.length) throw new Error('module registers no function');
});
