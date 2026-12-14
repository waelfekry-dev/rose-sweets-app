import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-del is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-del.js', 'admin/ord-del');
  if (!functions.length) throw new Error('module registers no function');
});
