RoseApp.module('shop/lgn-must-chpw', function () {

async function lgnMustChpw(){const p1=($('lg_pw')||{}).value||'',p2=($('lg_pw2')||{}).value||'';if(p1.length<6){lgnMsg('');fErr('lg_pw','كلمة السر لازم 6 خانات أو أكتر','pw6');return}if(p1!==p2){lgnMsg('');fErr('lg_pw2','كلمتا السر مش متطابقتين','mt');return}lgnMsg('جاري الحفظ...','#666');const r=await apiPost({action:'custchpw',phone:LG.ph,old:LG.tmp,password:p1});if(!r||!r.ok){lgnMsg(lgnErr(r));return}LG.tmp='';lgnShow('password');lgnMsg('اتحفظت كلمة السر الجديدة. سجّل دخول بيها','#14451f')}
return [lgnMustChpw];
});
