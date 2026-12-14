RoseApp.module('admin/pay-save', function () {

async function paySave(btn){const m=$('pay_msg');m.style.color='#a00';const vf=$('pay_vf').value.trim().replace(/[\s\-()]/g,''),link=$('pay_link').value.trim();const pnow=$('pay_now_on').checked,pcod=$('pay_cod_on').checked;if(!pnow&&!pcod){m.textContent='فعّل خيار دفع واحد على الأقل (الدفع الآن أو الدفع عند الاستلام)';return}
if(vf&&!/^\+?\d{8,15}$/.test(vf)){m.textContent='رقم فودافون كاش مش صحيح';return}
if(link&&!/^https:\/\//i.test(link)){m.textContent='لينك الدفع لازم يبدأ بـ https';return}
btn.disabled=true;m.style.color='';m.textContent='جاري الحفظ...';
let qr=(PAYINFO&&PAYINFO.qr)||'';
const f=$('pay_qr').files&&$('pay_qr').files[0];
if(f){try{const dataUrl=await new Promise((res,rej)=>{const rd=new FileReader();rd.onload=()=>{const img=new Image();img.onload=()=>{const c=document.createElement('canvas');const s=Math.min(1,900/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*s));c.height=Math.max(1,Math.round(img.height*s));c.getContext('2d').drawImage(img,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',0.9))};img.onerror=rej;img.src=rd.result};rd.onerror=rej;rd.readAsDataURL(f)});
const up=await apiPost({action:'upload',token:tok(),name:'payqr.jpg',data:dataUrl.split(',')[1]});if(!up||!up.ok){btn.disabled=false;m.textContent=up&&up.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':'رفع صورة الـ QR ماوصلش. جرّب تاني';return}qr=up.url}catch(e){btn.disabled=false;m.textContent='الصورة دي مش شغالة. جرّب صورة تانية';return}}
const r=await apiPost({action:'setpay',token:tok(),vf,link,qr,pnow,pcod});btn.disabled=false;
if(r&&r.ok){PAYINFO={pnow:pnow,pcod:pcod};if(vf)PAYINFO.vf=vf;if(link)PAYINFO.link=link;if(qr)PAYINFO.qr=qr;$('pay_qrv').innerHTML=qr?`<img class="rqr" src="${esc(qr)}" style="width:110px;height:110px">`:'';m.style.color='#14451f';m.textContent='اتحفظت بيانات الدفع ✓';return}
m.textContent=r&&r.error==='auth'?'انتهت صلاحية الدخول. ارجع وادخل تاني':r&&r.error==='vf'?'رقم فودافون كاش مش صحيح':r&&r.error==='link'?'لينك الدفع لازم يبدأ بـ https':'الحفظ مافشلش. جرّب تاني'}
return [paySave];
});
