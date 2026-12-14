import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/c-save-ed is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/c-save-ed.js', 'admin/c-save-ed');
  if (!functions.length) throw new Error('module registers no function');
});
