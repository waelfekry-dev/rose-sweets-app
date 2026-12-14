import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rc-share-i is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rc-share-i.js', 'admin/rc-share-i');
  if (!functions.length) throw new Error('module registers no function');
});
