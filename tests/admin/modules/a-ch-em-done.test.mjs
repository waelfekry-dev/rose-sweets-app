import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/a-ch-em-done is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/a-ch-em-done.js', 'admin/a-ch-em-done');
  if (!functions.length) throw new Error('module registers no function');
});
