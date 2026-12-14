RoseApp.module('admin/off-push', function () {

async function offPush(i,btn){var m=$('offmsg');if(!OFFL[i]||!String(OFFL[i].t||'').trim()){m.textContent='اكتب عنوان العرض الأول.';return}var t=OFFL[i].t,x=OFFL[i].x;btn.disabled=true;if(!await offSave()){btn.disabled=false;return}var o=OFFL.find(function(z){return z.t===String(t).trim()&&z.x===String(x).trim()});if(!o){btn.disabled=false;return}m.textContent='بيبعت الإشعار...';var r=await apiPost({action:'offerpush',token:tok(),id:o.id});btn.disabled=false;if(r&&r.ok){okBtn(btn,'اتبعت');m.textContent='اتبعت الإشعار للعملاء اللي مفعّلين إشعارات العروض. إشعار واحد في اليوم.'}else if(r&&r.error==='wait'){okBtn(btn,'ماتبعتش');m.textContent='إشعار النهاردة اتبعت خلاص. مسموح إشعار واحد في اليوم — تقدر تبعت تاني بكرة.'}else{m.textContent='الإشعار ماتبعتش. اتأكد إن التنبيهات متفعلة على السيرفر وجرّب تاني.'}}
return [offPush];
});
