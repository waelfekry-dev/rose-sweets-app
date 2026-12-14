import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/fbk-send is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/fbk-send.js', 'shop/fbk-send');
  if (!functions.length) throw new Error('module registers no function');
});
