RoseApp.module('admin/unav-save', function () {

async function unavSave(){var ids=unavTicked(),m=$('unavmsg'),b=$('unavsave');if(!ids.length){if(m)m.textContent='علّم على صنف الأول.';return}
if(b)b.disabled=true;if(m)m.textContent='بيتحفظ...';var items=ITEMS.map(function(i){if(ids.indexOf(i.id)>=0){var c=JSON.parse(JSON.stringify(i));c.available=true;return c}return i});
var err=await persist(items);if(b)b.disabled=false;if(err){if(m)m.textContent=err;return}ownRender();try{unavRender()}catch(e){}if(m)m.textContent='اتظبط: '+ids.length+' صنف بقى متاح للطلب ✓'}
return [unavSave];
});
