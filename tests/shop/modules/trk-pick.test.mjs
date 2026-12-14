import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-pick is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-pick.js', 'shop/trk-pick');
  if (!functions.length) throw new Error('module registers no function');
});
