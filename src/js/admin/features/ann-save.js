RoseApp.module('admin/ann-save', function () {

async function annSave(btn){const m=$('ann_msg');const l=ANNL.map(function(x){return String(x).trim()}).filter(Boolean);if(l.length>10){m.textContent='الحد الأقصى 10 إعلانات.';return}btn.disabled=true;m.textContent='بيحفظ...';const r=await apiPost({action:'annsset',token:tok(),items:l});btn.disabled=false;if(r&&r.ok){ANNL=l;annDraw();m.textContent='اتحفظ ('+l.length+'). بيظهروا للعملاء بعد أول تحديث.'}else m.textContent=(r&&r.error==='max')?'الحد الأقصى 10 إعلانات.':'حصل خطأ، جرّب تاني'}
return [annSave];
});
