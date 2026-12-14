RoseApp.module('admin/pin-go2', function () {

async function pinGo2(){const c=$('pincode').value.trim();if(!c){$('pinerr').textContent='اكتب الكود';return}$('pinerr').style.color='#a00';$('pinerr').textContent='جاري التأكيد...';const r=await apiPost({action:'login2',code:c});if(r&&r.ok&&r.token){if(r.dt){try{LS.set('sweets_dt',r.dt)}catch(e){}}if(bioState()==='on'){await bioCall('bioOff')}TOKM=r.token;LS.set('sweets_tok',r.token);ownerPin='token';$('pincode').value='';$('pinv').value='';pinShow(false);ownRender();page('own')}else $('pinerr').textContent=!r?'مفيش اتصال بالإنترنت':r.error==='code'?'الكود غلط أو انتهى. اضغط «دخول» تاني لكود جديد':'حصل خطأ، جرّب تاني'}
return [pinGo2];
});
