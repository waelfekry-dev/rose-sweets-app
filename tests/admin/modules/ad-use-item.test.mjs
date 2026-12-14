import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-use-item is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-use-item.js', 'admin/ad-use-item');
  if (!functions.length) throw new Error('module registers no function');
});
