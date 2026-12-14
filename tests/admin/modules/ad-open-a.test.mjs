import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-open-a is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-open-a.js', 'admin/ad-open-a');
  if (!functions.length) throw new Error('module registers no function');
});
