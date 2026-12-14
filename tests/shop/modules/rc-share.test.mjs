import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rc-share is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rc-share.js', 'shop/rc-share');
  if (!functions.length) throw new Error('module registers no function');
});
