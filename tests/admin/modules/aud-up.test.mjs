import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/aud-up is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/aud-up.js', 'admin/aud-up');
  if (!functions.length) throw new Error('module registers no function');
});
