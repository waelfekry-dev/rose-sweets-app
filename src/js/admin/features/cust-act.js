RoseApp.module('admin/cust-act', function () {

async function custAct(kind,ph){custMenuClose();var u=(window.__CL||[]).filter(function(x){return x.phone===ph})[0];if(!u)return;var r=null;
if(kind==='del'){if(!confirm('متأكد إنك عايز تحذف حساب '+ph+' نهائيًا؟'))return;r=await apiPost({action:'custdel',token:tok(),phone:ph});if(r&&r.ok){custLoad()}else alert('مش قادر أحذف دلوقتي');return}
if(kind==='block'||kind==='unblock'){r=await apiPost({action:kind==='block'?'custblock':'custunblock',token:tok(),phone:ph});if(r&&r.ok)custLoad();return}
if(kind==='susp'||kind==='resume'){r=await apiPost({action:kind==='susp'?'custsuspend':'custresume',token:tok(),phone:ph});if(r&&r.ok)custLoad();return}
if(kind==='upd'){var em=prompt('الإيميل:',u.email||'');if(em===null)return;var nm=prompt('الاسم:',u.name||'');if(nm===null)return;r=await apiPost({action:'custupd',token:tok(),phone:ph,email:em,name:nm});if(r&&r.ok){custLoad()}else alert(r&&r.error==='exists'?'الإيميل ده مستخدم في حساب تاني':'الإيميل مش صحيح');return}
if(kind==='setpw'){var np=prompt('اكتب كلمة السر الجديدة لـ '+ph+' (6 خانات أو أكتر):');if(np===null)return;np=String(np).trim();if(np.length<6){alert('كلمة السر لازم تكون 6 خانات أو أكتر');return}r=await apiPost({action:'custsetpw',token:tok(),phone:ph,password:np});if(r&&r.ok){alert('اتحفظت كلمة السر الجديدة. بلّغ العميل بيها على واتساب.');custLoad()}else alert(r&&r.error==='weak'?'كلمة السر ضعيفة، اختار واحدة تانية':'مش قادر أغيّر كلمة السر دلوقتي');return}
if(kind==='pw'){if(!confirm('هتتولّد كلمة سر مؤقتة جديدة لـ '+ph+' والقديمة هتبطل. متابعة؟'))return;r=await apiPost({action:'custpw',token:tok(),phone:ph});if(r&&r.ok){prompt((r.mailed?'اتبعتت على الإيميل كمان. ':'ماتبعتتش إيميل. ')+'انسخ كلمة السر المؤقتة وابعتها للعميل واتساب:',r.pw);custLoad()}else alert('حصل خطأ');return}}
return [custAct];
});
