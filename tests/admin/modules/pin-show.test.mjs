import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pin-show is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pin-show.js', 'admin/pin-show');
  if (!functions.length) throw new Error('module registers no function');
});
