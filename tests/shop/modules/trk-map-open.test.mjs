import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-map-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-map-open.js', 'shop/trk-map-open');
  if (!functions.length) throw new Error('module registers no function');
});
