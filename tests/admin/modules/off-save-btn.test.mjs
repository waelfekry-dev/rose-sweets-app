import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/off-save-btn is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/off-save-btn.js', 'admin/off-save-btn');
  if (!functions.length) throw new Error('module registers no function');
});
