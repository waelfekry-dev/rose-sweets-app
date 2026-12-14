RoseApp.module('shop/pay-done', function () {

function payDone(){
 const ref=($('pay_ref').value||'').trim().slice(0,200);
 if(ref.replace(/\s/g,'').length<4){const m0=$('pay_msg');if(m0)m0.textContent='اكتب رقم العملية (4 حروف أو أرقام على الأقل). هتلاقيه في رسالة التحويل.';return}
 const fi=$('pay_file'),f=fi&&fi.files&&fi.files[0];
 const done=(img)=>{payProof={ref:ref,img:img||''};payClose();payShow()};
 const fail=(t)=>{const m=$('pay_msg');if(m)m.textContent=t};
 if(!f){done('');return}
 if(!/^(image\/jpeg|image\/png|image\/webp|application\/pdf)$/.test(f.type)){fail('الملف لازم يكون صورة أو PDF');return}
 if(f.size>5*1024*1024){fail('حجم الملف أكبر من 5 ميجا');return}
 fail('');
 if(f.type==='application/pdf'){const rd=new FileReader();rd.onload=()=>{try{done({name:f.name,mime:f.type,data:String(rd.result).split(',')[1]})}catch(e){fail('حصلت مشكلة في قراءة الملف')}};rd.onerror=()=>fail('حصلت مشكلة في قراءة الملف');rd.readAsDataURL(f);return}
 const rd2=new FileReader();
 rd2.onload=()=>{const img=new Image();img.onload=()=>{try{
  const mx=1600;let w=img.width,h=img.height;const sc=Math.min(1,mx/Math.max(w,h));
  const cv=document.createElement('canvas');cv.width=Math.round(w*sc);cv.height=Math.round(h*sc);
  cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);
  const du=cv.toDataURL('image/jpeg',0.85);
  done({name:f.name.replace(/\.\w+$/,'')+'.jpg',mime:'image/jpeg',data:du.split(',')[1]})
 }catch(e){fail('حصلت مشكلة في تجهيز الصورة')}};img.onerror=()=>fail('الصورة مش واضحة، جرّب صورة تانية');img.src=String(rd2.result)};
 rd2.onerror=()=>fail('حصلت مشكلة في قراءة الملف');rd2.readAsDataURL(f)}
return [payDone];
});
