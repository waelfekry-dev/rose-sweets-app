import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/aerr is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/aerr.js', 'admin/aerr');
  if (!functions.length) throw new Error('module registers no function');
});
