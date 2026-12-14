import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rm-ph is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rm-ph.js', 'admin/rm-ph');
  if (!functions.length) throw new Error('module registers no function');
});
