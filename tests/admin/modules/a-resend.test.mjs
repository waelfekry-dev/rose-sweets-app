import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-resend is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-resend.js', 'admin/a-resend');
  if (!functions.length) throw new Error('module registers no function');
});
