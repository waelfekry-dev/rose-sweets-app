RoseApp.module('admin/a-open', function () {

function aOpen(p){['a_err','r_err','f_err','m_err','c_err'].forEach(x=>{if($(x))$(x).textContent=''});
['a_pw','r_pw','r_code','r_vc','f_code','f_pw','m_old','m_new','m_pw2','m_ec'].forEach(x=>{if($(x))$(x).value=''});
['a_pw','r_pw','f_pw','m_old','m_new','m_pw2'].forEach(x=>{const i=$(x);if(i&&i.type==='text'&&i.nextElementSibling)pwEye(x,i.nextElementSibling,false)});
if(p==='acl'){$('a_codebox').style.display='none';$('a_err').textContent=''}if(p==='acr'){$('r_s1').style.display='block';$('r_s2').style.display='none'}
if(p==='afg'){$('f_s1').style.display='block';$('f_s2').style.display='none'}
if(p==='me')return meOpen();if(p==='acm')return acmOpen();page(p)}

async function meOpen(){const t=myTok();$('m_err').textContent='';$('m_s2').style.display='none';page('me');if(!t){$('m_who').textContent='سجّل دخول الأول';$('m_body').style.display='none';return}
const a=await apiPost({action:'auth',token:t});if(!a||!a.ok){$('m_body').style.display='none';$('m_who').textContent=!a?'مفيش اتصال بالإنترنت':'الجلسة انتهت، سجّل دخول تاني';return}
if(a.acct==='legacy'){$('m_body').style.display='none';$('m_who').textContent='ده دخول الموظفين المشترك. مفيش ليه حساب شخصي. اطلب من المدير يضيفك بإيميلك.';return}
meOwner=a.acct==='owner';$('m_body').style.display='block';$('m_who').textContent=meOwner?'حساب المدير':'حساب شخصي (الطلبات بس)';
$('m_hint').textContent=meOwner?'كلمة السر الجديدة 12 خانة أو أكتر، ومختلفة عن كلمة سر الموظفين. بعد التغيير بتخرج باقي الأجهزة والبصمة بتتفعل تاني.':'6 خانات أو أكتر فيها حروف وأرقام. بعد التغيير بتخرج باقي أجهزتك.';
$('m_em').textContent=meOwner?'الإيميل بيستخدم لاسترجاع كلمة سر المدير بس. لازم يتأكد بكود.':'الإيميل ده بيستخدم لاسترجاع كلمة السر. لتغييره لازم كلمة السر وكود على الإيميل الجديد.'}

async function acmOpen(){page('acm');$('c_err').textContent='';$('c_code').style.display='none';const r=await apiPost({action:'acctlist',token:tok()});
if(!r||!r.ok){$('c_err').textContent=aerr(r);return}
$('c_own').textContent=r.owner.email?('إيميل الاسترجاع بتاعك: '+r.owner.email+(r.owner.em?' (متأكد)':' (لسه مش متأكد)')):'لسه ماسجلتش إيميل استرجاع لحسابك. اضغط «إيميلي وكلمة سري».';
$('c_cnt').textContent='('+r.users.length+' من '+r.max+')';
$('c_list').innerHTML=(r.owner?'<div class="urow"><div class="un"><b>المدير (أنت)</b><small>'+esc(r.owner.email||'')+'</small></div><span class="fine">محمي، مفيش حذف</span></div>':'')+(r.users.map(u=>{const id=esc(u.id);return '<div class="urow"><div class="un"><b>'+esc(u.name)+'</b><small>'+esc(u.email)+' · '+(u.role==='staff'?'موظف':'عميل')+' · '+(ST[u.st]||'')+'</small></div><div class="ua"><button class="btn sec" onclick="cEdit(\''+id+'\')">تعديل</button><button class="clr" onclick="cDel(\''+id+'\')">حذف</button></div>'+(u.st==='pending'?'<div class="ued" style="display:flex"><input id="ca_'+id+'" placeholder="كود التفعيل" inputmode="latin"> <button class="btn" onclick="cAct(\''+id+'\')">تفعيل</button> <button class="btn sec" onclick="cInv(\''+id+'\')">كود جديد</button></div>':'')+'<div class="ued" id="ue_'+id+'" style="display:none"><label>الاسم<input id="en_'+id+'" maxlength="40" value="'+esc(u.name)+'"></label><label>النوع<select id="er_'+id+'" style="width:100%">'+(u.role==='staff'?'':'<option value="customer" selected>عميل (قديم)</option>')+'<option value="staff"'+(u.role==='staff'?' selected':'')+'>موظف</option></select></label><label>إيميل جديد (اختياري)<input id="ee_'+id+'" type="email" dir="ltr" value="'+esc(u.email)+'"></label><label>رقم سري جديد (6 أرقام، اختياري)<input id="ep_'+id+'" type="password" autocomplete="off"></label><div class="ua"><button class="btn" onclick="cSaveEd(\''+id+'\')">حفظ</button><button class="btn sec" onclick="cEdit(\''+id+'\')">إلغاء</button></div></div></div>'}).join('')||'<div class="empty">مفيش مستخدمين لسه</div>');window.CU=r.users;
$('c_leg').innerHTML=r.legacy?'<div class="note warn">دخول الموظفين القديم (كلمة سر مشتركة) لسه شغال. لو شلت حد كان عارفها، اقفله.</div><button class="btn sec" onclick="cLeg()">اقفل دخول الموظفين القديم</button>':'<p class="fine">دخول الموظفين القديم (كلمة السر المشتركة) مقفول.</p>'}
return [aOpen, meOpen, acmOpen];
});
