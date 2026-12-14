RoseApp.module('admin/aud-up', function () {

async function audUp(){const m=$('audm'),b=$('audb'),f=$('audf').files&&$('audf').files[0];if(!f){m.textContent='اختار ملف الصوت الأول';return}if(f.size>1600000){m.textContent='الملف كبير. الحد الأقصى 1.5 ميجا';return}
b.disabled=true;m.textContent='جاري الرفع...';try{const d=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result));r.onerror=rej;r.readAsDataURL(f)});const r=await apiPost({action:'audset',token:tok(),data:d.split(',')[1]});b.disabled=false;
if(r&&r.ok){m.textContent='اتغيّر الصوت ✅ هيوصل للعملاء مع أول تحديث للمنيو.';return}
m.textContent=r&&r.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':r&&r.error==='type'?'نوع الملف مش مدعوم. استخدم MP3':r&&r.error==='size'?'الملف كبير أو فاضي':'الرفع ماوصلش. جرّب تاني'}catch(e){b.disabled=false;m.textContent='الملف ده مش شغال. جرّب غيره'}}
return [audUp];
});
