RoseApp.module('admin/c-act', function () {

async function cAct(id){var inp=$('ca_'+id),row=inp?(inp.closest('.urow')||inp.parentNode):null,st=row?row.querySelector('.cst'):null;
if(!st&&row){st=document.createElement('div');st.className='cst';st.style.cssText='margin:8px 0;font-size:15px;font-weight:700;line-height:1.7';row.appendChild(st)}
function say(t,col){if(st){st.textContent=t;st.style.color=col||'#a00';try{st.scrollIntoView({block:'center'})}catch(e){}}try{swToast(t)}catch(e){}}
try{$('c_err').textContent='';var c=(inp&&inp.value||'').trim();if(!c){say('اكتب كود التفعيل الأول');return}
say('جاري التفعيل... (ممكن ياخد لحد 30 ثانية)','#555');
var r=await Promise.race([apiPost({action:'acctactivate',token:tok(),id:id,code:c}),new Promise(function(res){setTimeout(function(){res('TO')},30000)})]);
if(r==='TO'){say('السيرفر ماردش في 30 ثانية. جرّب تاني [timeout] r17');return}
if(r&&r.ok){say('اتفعّل ✅ الحساب بقى نشط','#070');setTimeout(acmOpen,1500);return}
say(aerr(r))}
catch(e){say('حصل خطأ، جرّب تاني [js: '+String(e&&e.message||e).slice(0,60)+'] r17')}}
return [cAct];
});
