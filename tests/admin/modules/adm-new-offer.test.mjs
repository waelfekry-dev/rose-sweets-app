import { test } from 'node:test';
import { checkModule } from '../../helpers/modules.mjs';

test('module admin/adm-new-offer is self-contained', () => {
  const { functions } = checkModule('src/js/admin/features/adm-new-offer.js', 'admin/adm-new-offer');
  if (!functions.length) throw new Error('module registers no function');
});
