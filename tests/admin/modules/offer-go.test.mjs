import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/offer-go is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/offer-go.js', 'admin/offer-go');
  if (!functions.length) throw new Error('module registers no function');
});
