import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/unav-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/unav-save.js', 'admin/unav-save');
  if (!functions.length) throw new Error('module registers no function');
});
