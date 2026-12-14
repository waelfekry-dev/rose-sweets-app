import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rv-send is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rv-send.js', 'shop/rv-send');
  if (!functions.length) throw new Error('module registers no function');
});
