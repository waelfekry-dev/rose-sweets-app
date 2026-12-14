import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rc-share-text is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rc-share-text.js', 'shop/rc-share-text');
  if (!functions.length) throw new Error('module registers no function');
});
