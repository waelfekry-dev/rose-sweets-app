import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/sett-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/sett-save.js', 'admin/sett-save');
  if (!functions.length) throw new Error('module registers no function');
});
