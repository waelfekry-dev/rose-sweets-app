RoseApp.module('admin/aud-url', function () {

async function audUrl(){const m=$('audm'),b=$('audub'),u=($('audu').value||'').trim();if(!/^https:\/\//i.test(u)){m.textContent='الرابط لازم يبدأ بـ https:\x2f\x2f';return}
b.disabled=true;m.textContent='جاري التحميل من الرابط...';const r=await apiPost({action:'audurl',token:tok(),url:u});b.disabled=false;
if(r&&r.ok){m.textContent='اتغيّر الصوت ✅ هيوصل للعملاء مع أول تحديث للمنيو.';$('audu').value='';return}
const e=r&&r.error;m.textContent=!r?'الرفع ماوصلش. جرّب تاني':e==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':e==='type'?'الرابط ده مش ملف صوت مباشر (MP3 أو M4A أو OGG أو WAV)':e==='size'?'الملف كبير (الحد 2 ميجا) أو فاضي':e==='url'?'الرابط مش صالح':e==='fetch'?'ماقدرتش أحمّل من الرابط ده. جرّب رابط تاني':'الرفع ماوصلش. جرّب تاني'}
return [audUrl];
});
