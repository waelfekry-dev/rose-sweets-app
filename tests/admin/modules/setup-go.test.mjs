import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/setup-go is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/setup-go.js', 'admin/setup-go');
  if (!functions.length) throw new Error('module registers no function');
});
