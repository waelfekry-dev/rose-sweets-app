RoseApp.module('shop/lgn-login', function () {

async function lgnLogin(){const pw=($('lg_pw')||{}).value||'';if(!pw){lgnMsg('');fErr('lg_pw','اكتب كلمة السر','nz');return}lgnMsg('بيتحقق...','#666');const r=await apiPost({action:'custlogin',phone:LG.ph,password:pw});if(!r||!r.ok){lgnMsg(lgnErr(r));return}if(r.fp){LG.tmp=pw;lgnShow('mustchpw');return}lgnDone(r.token,LG.ph)}
return [lgnLogin];
});
