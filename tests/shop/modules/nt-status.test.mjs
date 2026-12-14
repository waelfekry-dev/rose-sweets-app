import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/nt-status is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/nt-status.js', 'shop/nt-status');
  if (!functions.length) throw new Error('module registers no function');
});
