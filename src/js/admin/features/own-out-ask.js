RoseApp.module('admin/own-out-ask', function () {

async function ownOut(){if(stok()){try{await apiPost({action:'logout',token:stok()})}catch(e){}LS.del('sweets_stok')}
if(SHOP.apiUrl&&tok())await apiPost({action:'logout',token:tok()});TOKM=null;LS.del('sweets_tok');await bioCall('bioOff');try{await bioCall('pushOff')}catch(e){}ownerPin=null;LS.del('sweets_pst');page('pin')}
function ownOutAsk(b){const n=Date.now();if(n-outAsk<6000){outAsk=0;return ownOut()}outAsk=n;b.textContent='اضغط تاني للتأكيد: ده هيوقف التنبيهات على الموبايل ده';setTimeout(()=>{if(outAsk&&b)b.textContent='تسجيل خروج كامل (بيوقف التنبيهات)'},6000)}
return [ownOut, ownOutAsk];
});
