RoseApp.module('admin/to-owner', function () {

async function toOwner(){window.__pk=1;if(stok()){try{await apiPost({action:'logout',token:stok()})}catch(e){}LS.del('sweets_stok')}try{await bioCall('pushOff')}catch(e){}LS.del('sweets_pst');pinOpen();$('pinmode').textContent='اتسجّل خروج الموظف. تنبيهات الطلبات على الموبايل ده واقفة لحد ما تدخل كالمدير بنجاح.'}
return [toOwner];
});
