import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/trk-toggle is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/trk-toggle.js', 'admin/trk-toggle');
  if (!functions.length) throw new Error('module registers no function');
});
