import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/pin-go is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/pin-go.js', 'admin/pin-go');
  if (!functions.length) throw new Error('module registers no function');
});
