import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-save is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-save.js', 'admin/ad-save');
  if (!functions.length) throw new Error('module registers no function');
});
