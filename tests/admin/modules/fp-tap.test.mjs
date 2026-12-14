import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/fp-tap is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/fp-tap.js', 'admin/fp-tap');
  if (!functions.length) throw new Error('module registers no function');
});
