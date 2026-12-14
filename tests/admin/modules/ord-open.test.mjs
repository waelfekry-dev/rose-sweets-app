import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-open is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-open.js', 'admin/ord-open');
  if (!functions.length) throw new Error('module registers no function');
});
