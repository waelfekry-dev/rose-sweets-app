import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-save.js', 'admin/prm-save');
  if (!functions.length) throw new Error('module registers no function');
});
