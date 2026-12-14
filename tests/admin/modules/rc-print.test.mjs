import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rc-print is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rc-print.js', 'admin/rc-print');
  if (!functions.length) throw new Error('module registers no function');
});
