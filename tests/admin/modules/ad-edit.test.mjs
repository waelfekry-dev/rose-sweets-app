import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-edit is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-edit.js', 'admin/ad-edit');
  if (!functions.length) throw new Error('module registers no function');
});
