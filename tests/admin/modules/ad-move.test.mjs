import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/ad-move is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/ad-move.js', 'admin/ad-move');
  if (!functions.length) throw new Error('module registers no function');
});
