import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/sett-render is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/sett-render.js', 'admin/sett-render');
  if (!functions.length) throw new Error('module registers no function');
});
