import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ord-prep is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ord-prep.js', 'admin/ord-prep');
  if (!functions.length) throw new Error('module registers no function');
});
