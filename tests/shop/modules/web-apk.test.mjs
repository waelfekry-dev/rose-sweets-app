import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/web-apk is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/web-apk.js', 'shop/web-apk');
  if (!functions.length) throw new Error('module registers no function');
});
