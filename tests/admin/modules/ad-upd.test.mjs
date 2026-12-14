import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-upd is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-upd.js', 'admin/ad-upd');
  if (!functions.length) throw new Error('module registers no function');
});
