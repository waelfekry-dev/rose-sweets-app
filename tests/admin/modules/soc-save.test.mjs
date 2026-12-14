import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/soc-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/soc-save.js', 'admin/soc-save');
  if (!functions.length) throw new Error('module registers no function');
});
