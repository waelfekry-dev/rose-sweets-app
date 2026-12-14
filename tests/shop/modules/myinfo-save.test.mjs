import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/myinfo-save is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/myinfo-save.js', 'shop/myinfo-save');
  if (!functions.length) throw new Error('module registers no function');
});
