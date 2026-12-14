import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/rc-print is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/rc-print.js', 'shop/rc-print');
  if (!functions.length) throw new Error('module registers no function');
});
