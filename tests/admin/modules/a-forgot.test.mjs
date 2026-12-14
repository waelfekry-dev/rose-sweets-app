import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-forgot is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-forgot.js', 'admin/a-forgot');
  if (!functions.length) throw new Error('module registers no function');
});
