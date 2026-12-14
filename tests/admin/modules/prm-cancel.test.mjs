import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-cancel is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-cancel.js', 'admin/prm-cancel');
  if (!functions.length) throw new Error('module registers no function');
});
