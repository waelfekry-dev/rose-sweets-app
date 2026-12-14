import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-ready is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-ready.js', 'admin/ord-ready');
  if (!functions.length) throw new Error('module registers no function');
});
