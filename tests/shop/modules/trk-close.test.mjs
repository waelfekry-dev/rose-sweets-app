import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-close is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-close.js', 'shop/trk-close');
  if (!functions.length) throw new Error('module registers no function');
});
