RoseApp.module('shop/code-chk', function () {

async function codeChk(){var c=$('o_code').value.trim(),m=$('o_cm');if(!c){codeReset();show(true);return}m.style.color='';m.textContent='بنتأكد من الكود...';var r=null;try{r=await apiPost({action:'codecheck',code:c})}catch(e){}
if(r&&r.ok&&r.pct>0){CODE={c:String(r.c||c).toUpperCase(),pct:Number(r.pct)};m.style.color='#14451f';m.textContent='تم تطبيق الكود: خصم '+CODE.pct+'%'}else{CODE=null;m.style.color='#a00';m.textContent=!r?'ماقدرناش نتأكد من الكود. تأكد من النت وجرّب تاني.':(r.error==='busy'?'محاولات كتير. جرّب بعد شوية.':'الكود مش صحيح أو منتهي.')}
show(true)}
return [codeChk];
});
