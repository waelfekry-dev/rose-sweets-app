import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/pref-mute is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/pref-mute.js', 'shop/pref-mute');
  if (!functions.length) throw new Error('module registers no function');
});
