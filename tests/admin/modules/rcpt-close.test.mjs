import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rcpt-close is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rcpt-close.js', 'admin/rcpt-close');
  if (!functions.length) throw new Error('module registers no function');
});
