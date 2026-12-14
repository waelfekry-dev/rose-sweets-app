import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/prm-tog is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/prm-tog.js', 'admin/prm-tog');
  if (!functions.length) throw new Error('module registers no function');
});
