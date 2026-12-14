RoseApp.module('shop/lgn-phone', function () {
async function lgnPhone(){const ph=phNorm(($('lg_ph')||{}).value);if(!ph){lgnMsg('');fErr('lg_ph',(($('lg_ph')||{}).value||'').trim()?'رقم غير صحيح':'اكتب رقم التليفون','ph');return}fOk($('lg_ph'));lgnMsg('بيتحقق...','#666');const r=await apiPost({action:'custcheck',phone:ph});if(!r||!r.ok){lgnMsg(lgnErr(r));return}LG.ph=ph;lgnShow(r.exists?'password':'newpw')}
return [lgnPhone];
});
