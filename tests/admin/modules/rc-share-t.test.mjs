import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rc-share-t is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rc-share-t.js', 'admin/rc-share-t');
  if (!functions.length) throw new Error('module registers no function');
});
