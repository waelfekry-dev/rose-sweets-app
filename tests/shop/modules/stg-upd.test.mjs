import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module shop/stg-upd is self-contained', () => {
  const { functions } = checkModule('src/js/shop/features/stg-upd.js', 'shop/stg-upd');
  if (!functions.length) throw new Error('module registers no function');
});
