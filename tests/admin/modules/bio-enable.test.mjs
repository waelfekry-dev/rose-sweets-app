import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/bio-enable is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/bio-enable.js', 'admin/bio-enable');
  if (!functions.length) throw new Error('module registers no function');
});
