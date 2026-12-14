RoseApp.module('admin/prm-save', function () {

async function prmSave(){if(!PRE)return;if(!PRE.items.length||!PRE.code){prmMsg(!PRE.code?'اختار الكود الأول.':'اختار صنف واحد على الأقل.',false);return}prmMsg('بيحفظ...');var L=PRL.map(function(x){return{items:x.items.slice(),code:x.code,m:x.m}});var e={items:PRE.items.slice(),code:PRE.code,m:PRE.m};if(PRE.idx>=0)L[PRE.idx]=e;else L.push(e);var ok=await prmPut(L);if(ok){PRE=null;prmDraw();prmMsg('✅ اتحفظ الإعلان. بيظهر في أي فاتورة جديدة.')}else prmMsg('حصل خطأ، الإعلان ماتحفظش. جرّب تاني.',false)}
return [prmSave];
});
