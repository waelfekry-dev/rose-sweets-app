RoseApp.module('admin/proof-view', function () {

async function proofView(id){const r=await apiPost({action:'proof',id,token:tok()});if(!r||!r.ok){alert('الإيصال مش متاح (المعاينة للمدير بس)');return}
 const ov=document.createElement('div');ov.className='ov show';ov.style.cssText='position:fixed;inset:0;background:rgba(0,0,0,.78);z-index:99;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:16px';
 const x=document.createElement('button');x.textContent='×';x.style.cssText='position:absolute;top:10px;left:10px;font-size:30px;color:#fff;background:none;border:none;cursor:pointer';x.onclick=()=>ov.remove();ov.append(x);
 try{const bytes=Uint8Array.from(atob(r.data),c=>c.charCodeAt(0));const blob=new Blob([bytes],{type:r.mime});const url=URL.createObjectURL(blob);
 if(/^image\//.test(r.mime)){const im=document.createElement('img');im.src=url;im.style.cssText='max-width:100%;max-height:82vh;border-radius:8px;background:#fff';ov.append(im)}
 else{const a=document.createElement('a');a.href=url;a.download=r.name||'receipt.pdf';a.target='_blank';a.textContent='افتح/حمّل الإيصال (PDF)';a.style.cssText='color:#fff;font-size:17px';ov.append(a)}}catch(e){const t=document.createElement('div');t.style.color='#fff';t.textContent='حصلت مشكلة في عرض الإيصال';ov.append(t)}
 document.body.append(ov)}
return [proofView];
});
