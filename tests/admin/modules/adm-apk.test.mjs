import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/adm-apk is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/adm-apk.js', 'admin/adm-apk');
  if (!functions.length) throw new Error('module registers no function');
});
