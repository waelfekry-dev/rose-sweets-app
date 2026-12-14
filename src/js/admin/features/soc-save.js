RoseApp.module('admin/soc-save', function () {

async function socSave(btn){const m=$('soc_msg');const l=SOCL.map(function(x){return{p:x.p,u:String(x.u).trim()}}).filter(function(x){return x.u});btn.disabled=true;m.textContent='بيحفظ...';const r=await apiPost({action:'socialset',token:tok(),items:l});btn.disabled=false;if(r&&r.ok){SOCL=r.list.map(function(x){return{p:x.p,u:x.u}});socDraw2();m.textContent='اتحفظ ('+SOCL.length+'). بتظهر للعملاء بعد أول تحديث.'}else m.textContent=(r&&r.error==='url')?'في رابط مش صحيح (لازم يبدأ بـ https:\x2f\x2f).':'حصل خطأ، جرّب تاني'}
return [socSave];
});
