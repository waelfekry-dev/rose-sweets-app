import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-new is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-new.js', 'admin/ad-new');
  if (!functions.length) throw new Error('module registers no function');
});
