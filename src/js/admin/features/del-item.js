RoseApp.module('admin/del-item', function () {

async function delItem(){if(!editing)return;const items=ITEMS.filter(x=>x.id!==editing);if(!items.length){$('e_msg').textContent='لازم يفضل صنف واحد على الأقل';return}
const err=await persist(items);if(err){$('e_msg').textContent=err;return}ownRender();page('items')}
return [delItem];
});
