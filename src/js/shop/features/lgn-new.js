RoseApp.module('shop/lgn-new', function () {

async function lgnNew(){const p1=($('lg_pw')||{}).value||'',p2=($('lg_pw2')||{}).value||'';var b1=p1.length<6,b2=p1!==p2;if(b1)fErr('lg_pw',p1?'كلمة السر لازم 6 خانات أو أكتر':'اكتب كلمة السر','pw6');if(b2)fErr('lg_pw2','كلمتا السر مش متطابقتين','mt',b1);if(b1||b2){lgnMsg('');return}lgnMsg('جاري إنشاء الحساب...','#666');const r=await apiPost({action:'custnew',phone:LG.ph,password:p1});if(!r||!r.ok){lgnMsg(lgnErr(r));return}lgnDone(r.token,LG.ph)}
return [lgnNew];
});
