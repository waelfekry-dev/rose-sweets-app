import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/trk-stop is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/trk-stop.js', 'admin/trk-stop');
  if (!functions.length) throw new Error('module registers no function');
});
