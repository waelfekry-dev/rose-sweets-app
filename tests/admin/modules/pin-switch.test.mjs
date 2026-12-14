import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pin-switch is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pin-switch.js', 'admin/pin-switch');
  if (!functions.length) throw new Error('module registers no function');
});
