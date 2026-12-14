import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/mine-edit is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/mine-edit.js', 'shop/mine-edit');
  if (!functions.length) throw new Error('module registers no function');
});
