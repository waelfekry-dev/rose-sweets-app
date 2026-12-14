RoseApp.module('admin/shop-save', function () {

async function shopSave(btn){const m=$('shop_msg');btn.disabled=true;m.textContent='بيحفظ...';const r=await apiPost({action:'setshop',token:tok(),name:$('shop_name').value.trim(),whatsapp:$('shop_wa').value.trim()});btn.disabled=false;m.textContent=r&&r.ok?'اتحفظت. بتظهر في التطبيق بعد أول تحديث.':(r&&r.error==='whatsapp'?'رقم الواتساب غلط':'حصل خطأ، جرّب تاني');if(r&&r.ok){const s=shopFrom2($('shop_name').value.trim(),$('shop_wa').value.trim());SHOP.name=s.name||SHOP.name;$('t').textContent=SHOP.name}}

function shopFrom2(n,w){return{name:n,whatsapp:w}}
return [shopSave, shopFrom2];
});
