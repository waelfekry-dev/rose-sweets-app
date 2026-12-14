import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/setup-go2 is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/setup-go2.js', 'admin/setup-go2');
  if (!functions.length) throw new Error('module registers no function');
});
