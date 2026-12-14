import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rcpt-close is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rcpt-close.js', 'shop/rcpt-close');
  if (!functions.length) throw new Error('module registers no function');
});
