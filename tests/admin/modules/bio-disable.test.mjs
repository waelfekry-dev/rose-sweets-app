import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/bio-disable is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/bio-disable.js', 'admin/bio-disable');
  if (!functions.length) throw new Error('module registers no function');
});
