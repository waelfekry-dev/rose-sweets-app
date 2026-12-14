import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/open-url is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/open-url.js', 'admin/open-url');
  if (!functions.length) throw new Error('module registers no function');
});
