import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/adm-upd is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/adm-upd.js', 'admin/adm-upd');
  if (!functions.length) throw new Error('module registers no function');
});
