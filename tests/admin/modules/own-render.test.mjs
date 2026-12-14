import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/own-render is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/own-render.js', 'admin/own-render');
  if (!functions.length) throw new Error('module registers no function');
});
