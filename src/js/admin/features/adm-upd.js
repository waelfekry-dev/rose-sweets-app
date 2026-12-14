RoseApp.module('admin/adm-upd', function () {

async function admUpd(){const b=$('amnb'),m=$('amnm');b.disabled=true;m.textContent='بيحدّث المنيو...';let ok=false;try{ok=await refresh()}catch(e){}
b.disabled=false;m.textContent=ok?'المنيو والأصناف والأسعار محدّثة ✓':'مفيش اتصال بالنت دلوقتي. جرّب تاني.'}
return [admUpd];
});
