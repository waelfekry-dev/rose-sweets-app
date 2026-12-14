import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/own-out-ask is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/own-out-ask.js', 'admin/own-out-ask');
  if (!functions.length) throw new Error('module registers no function');
});
