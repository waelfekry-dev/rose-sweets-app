RoseApp.module('admin/setup-go2', function () {

async function setupGo2(btn){var m=$('s_msg');m.style.color='#a00';var cd=$('s_code').value.trim();if(!cd){m.textContent='اكتب الكود';return}btn.disabled=true;m.style.color='';m.textContent='جاري التأكيد...';var r=null;try{r=await apiPost({action:'shopsetup2',email:$('s_em').value.trim(),code:cd})}catch(e){}btn.disabled=false;if(r&&r.ok&&r.token){TOKM=r.token;LS.set('sweets_tok',r.token);ownerPin='token';m.style.color='#14451f';m.textContent='تم تسجيل المحل.';ownRender();page('own')}else m.textContent=r&&r.error==='done'?'المحل متسجل قبل كده. سجّل دخولك من صفحة المدير.':r&&r.error==='code'?'الكود غلط أو انتهى. اضغط «سجّل المحل» تاني لكود جديد':aerr(r)}
return [setupGo2];
});
