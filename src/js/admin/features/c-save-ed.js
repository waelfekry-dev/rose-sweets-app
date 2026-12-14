RoseApp.module('admin/c-save-ed', function () {

async function cSaveEd(id){const u=(window.CU||[]).find(x=>x.id===id)||{};const nm=$('en_'+id).value.trim(),ro=$('er_'+id).value,em=$('ee_'+id).value.trim(),pw=$('ep_'+id).value;let r=await apiPost({action:'acctedit',token:tok(),id:id,name:nm,role:ro});if(!(r&&r.ok)){$('c_err').textContent=aerr(r);return}
if(pw&&!(em&&em!==u.email)){if(!confirm('هتغيّر الرقم السري ويتخرّج الموظف من أجهزته. من غير إيميل. متأكد؟')){acmOpen();return}r=await apiPost({action:'acctsetpw',token:tok(),id:id,password:pw});if(!(r&&r.ok)){$('c_err').textContent=aerr(r);return}await acmOpen();$('c_err').style.color='#070';$('c_err').textContent='اتغيّر الرقم السري لـ '+(nm||u.name||'')+' ✅ قوله الرقم الجديد.';setTimeout(function(){$('c_err').style.color=''},8000);return}
if((em&&em!==u.email)||pw){if(!confirm('تغيير الإيميل أو كلمة السر هيبعت كود تفعيل جديد ويخرّج الشخص من أجهزته. متأكد؟')){acmOpen();return}const q={action:'acctreinvite',token:tok(),id:id};if(em&&em!==u.email)q.email=em;if(pw)q.password=pw;r=await apiPost(q);if(!(r&&r.ok)){$('c_err').textContent=aerr(r);return}await acmOpen();cShow(r.pending,nm);return}
acmOpen()}
return [cSaveEd];
});
