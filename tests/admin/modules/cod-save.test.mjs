import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/cod-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/cod-save.js', 'admin/cod-save');
  if (!functions.length) throw new Error('module registers no function');
});
