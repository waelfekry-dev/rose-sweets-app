import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-ch-pw is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-ch-pw.js', 'admin/a-ch-pw');
  if (!functions.length) throw new Error('module registers no function');
});
