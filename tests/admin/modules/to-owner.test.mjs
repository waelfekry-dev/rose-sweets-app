import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/to-owner is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/to-owner.js', 'admin/to-owner');
  if (!functions.length) throw new Error('module registers no function');
});
