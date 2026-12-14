RoseApp.module('admin/fb-open', function () {

async function fbOpen(){page('fbm');var m=$('fb_msg');if(m){m.textContent='بيحمّل...';m.style.color=''};try{var r=await apiPost({action:'fblist',token:tok()});if(r&&r.ok){FBL=Array.isArray(r.items)?r.items:[];fbDraw();if(m)m.textContent=''}else if(m){m.textContent=(r&&r.error==='scope')?'الجلسة انتهت. اقفل الإدارة وادخل تاني.':'مقدرناش نجيب الرسايل.'}}catch(e){if(m)m.textContent='مفيش اتصال.'}}
return [fbOpen];
});
