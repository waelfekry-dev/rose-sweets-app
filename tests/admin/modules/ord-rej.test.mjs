import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-rej is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-rej.js', 'admin/ord-rej');
  if (!functions.length) throw new Error('module registers no function');
});
