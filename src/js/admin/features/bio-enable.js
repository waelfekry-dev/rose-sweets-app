RoseApp.module('admin/bio-enable', function () {

function bioCall(fn,a){return new Promise(res=>{if(!(window.Native&&Native[fn]))return res({e:'none'});const id='r'+(++seq);pend[id]=t=>{try{res(JSON.parse(t))}catch(e){res({e:'err'})}};if(a===undefined)Native[fn](id);else Native[fn](id,a)})}

async function bioEnable(){const m=$('biomsg');if(m)m.textContent='';const r=await bioCall('bioEnable',tok());if(r&&r.ok){LS.del('sweets_tok');bioRender()}else if(m)m.textContent=r&&r.e==='cancel'?'اتلغى':'ماقدرناش نفعّل الوش/البصمة على الموبايل ده'}
return [bioCall, bioEnable];
});
