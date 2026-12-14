import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/adm-edit-slide is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/adm-edit-slide.js', 'admin/adm-edit-slide');
  if (!functions.length) throw new Error('module registers no function');
});
