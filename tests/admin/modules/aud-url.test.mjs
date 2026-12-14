import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/aud-url is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/aud-url.js', 'admin/aud-url');
  if (!functions.length) throw new Error('module registers no function');
});
