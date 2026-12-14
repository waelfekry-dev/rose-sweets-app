import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/rcpt-go is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/rcpt-go.js', 'admin/rcpt-go');
  if (!functions.length) throw new Error('module registers no function');
});
