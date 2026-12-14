import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/trk-go is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/trk-go.js', 'shop/trk-go');
  if (!functions.length) throw new Error('module registers no function');
});
