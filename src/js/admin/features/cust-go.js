RoseApp.module('admin/cust-go', function () {

async function custGo(){try{
 var ph=custPh((document.getElementById('c_ph')||{}).value),pw=(document.getElementById('c_pw')||{}).value||'',p2=(document.getElementById('c_pw2')||{}).value||'';
 if(!/^01[0-9]{9}$/.test(ph)){custMsg('اكتب رقم موبايل مصري صحيح (11 رقم يبدأ ب 01)');return}
 if(CUST.mode==='login'){if(!pw){custMsg('اكتب كلمة السر');return}
  custMsg('بيتحقق...','#666');var r=await apiPost({action:'custlogin',phone:ph,password:pw});
  if(!r||!r.ok){custMsg(custErr(r));return}
  if(r.fp){custMsg('كلمة السر قديمة، لازم تغيّرها من التطبيق. افتح المتجر وسجّل دخول.');return}
  custDone(r.token,ph);return}
 if(pw.length<6){custMsg('كلمة السر لازم 6 خانات أو أكتر');return}
 if(pw!==p2){custMsg('كلمتا السر مش متطابقتين');return}
 custMsg('جاري إنشاء الحساب...','#666');
 var r2=await apiPost({action:'custnew',phone:ph,password:pw});
 if(!r2||!r2.ok){custMsg(custErr(r2));return}
 custDone(r2.token,ph)
}catch(e){custMsg('حصلت مشكلة، جرّب تاني')}}
return [custGo];
});
