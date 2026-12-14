import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pin-go2 is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pin-go2.js', 'admin/pin-go2');
  if (!functions.length) throw new Error('module registers no function');
});
