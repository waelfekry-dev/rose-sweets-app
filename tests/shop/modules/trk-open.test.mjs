import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-open.js', 'shop/trk-open');
  if (!functions.length) throw new Error('module registers no function');
});
