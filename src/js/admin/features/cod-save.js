RoseApp.module('admin/cod-save', function () {

async function codSave(){var m=$('codmsg'),l=[];for(var i=0;i<CODL.length;i++){var x=CODL[i],c=String(x.c||'').trim();if(!c)continue;var p=Math.round(Number(x.pct));if(!(p>=1&&p<=90)){m.textContent='نسبة الخصم لازم تكون من 1 لـ 90 (الكود '+c+').';return}l.push({c:c,pct:p,exp:Number(x.exp)||0})}m.textContent='بيحفظ...';var r=await apiPost({action:'codeset',token:tok(),items:l});if(r&&r.ok){CODL=r.list;codDraw();m.textContent='اتحفظت ('+r.list.length+' كود).'}else m.textContent=r&&r.error==='pct'?'نسبة الخصم لازم تكون من 1 لـ 90.':'حصل خطأ، جرّب تاني.'}
return [codSave];
});
