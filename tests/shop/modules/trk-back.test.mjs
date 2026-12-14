import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-back is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-back.js', 'shop/trk-back');
  if (!functions.length) throw new Error('module registers no function');
});
