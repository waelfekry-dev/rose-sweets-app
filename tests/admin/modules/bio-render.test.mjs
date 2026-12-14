import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/bio-render is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/bio-render.js', 'admin/bio-render');
  if (!functions.length) throw new Error('module registers no function');
});
