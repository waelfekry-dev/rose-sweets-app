import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rcpt-open is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rcpt-open.js', 'shop/rcpt-open');
  if (!functions.length) throw new Error('module registers no function');
});
