import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-done is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-done.js', 'admin/ord-done');
  if (!functions.length) throw new Error('module registers no function');
});
