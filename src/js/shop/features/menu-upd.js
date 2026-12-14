RoseApp.module('shop/menu-upd', function () {

async function menuUpd(){swToast('بيحدّث المنيو...');let ok=false;try{ok=await refresh()}catch(e){}swToast(ok?'المنيو اتحدّث ✅':'مفيش اتصال بالنت دلوقتي. جرّب تاني.')}
return [menuUpd];
});
