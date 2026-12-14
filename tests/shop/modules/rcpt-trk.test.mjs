import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rcpt-trk is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rcpt-trk.js', 'shop/rcpt-trk');
  if (!functions.length) throw new Error('module registers no function');
});
