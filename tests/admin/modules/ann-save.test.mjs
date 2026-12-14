import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ann-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ann-save.js', 'admin/ann-save');
  if (!functions.length) throw new Error('module registers no function');
});
