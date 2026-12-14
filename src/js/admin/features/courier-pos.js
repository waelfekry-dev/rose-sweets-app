RoseApp.module('admin/courier-pos', function () {

async function courierPos(id){
 var o=document.getElementById('cpov');
 if(!o){o=document.createElement('div');o.id='cpov';o.style.cssText='position:fixed;inset:0;z-index:99999;background:#fff;display:flex;flex-direction:column';document.body.appendChild(o)}
 o.innerHTML='';
 var hd=document.createElement('div');hd.style.cssText='display:flex;justify-content:space-between;align-items:center;padding:10px 14px;background:#8f1d49;color:#fff';
 var tt=document.createElement('b');tt.textContent='مكان المندوب';hd.appendChild(tt);
 var x=document.createElement('button');x.type='button';x.textContent='X';x.style.cssText='background:none;border:0;color:#fff;font-size:22px';x.onclick=function(){o.remove()};hd.appendChild(x);o.appendChild(hd);
 var bd=document.createElement('div');bd.style.cssText='flex:1;display:flex;flex-direction:column';
 var r=null;try{r=await apiPost({action:'trkview',token:tok(),id:id})}catch(e){}
 if(!r||!r.ok){bd.style.cssText=bd.style.cssText+';padding:18px;text-align:center';bd.textContent='تعذر جلب موقع المندوب. جرّب تاني.'}
 else if(!r.on||r.la==null){bd.style.cssText=bd.style.cssText+';padding:18px;text-align:center;line-height:1.9';bd.textContent='المندوب لسه مابعتش مكانه — لازم يفتح تطبيق Rose Delivery ويضغط «حدد مكاني».'}
 else{var d=0.004;var bb=[r.ln-d,r.la-d,r.ln+d,r.la+d].join(',');var fr=document.createElement('iframe');fr.style.cssText='flex:1;border:0;width:100%';fr.setAttribute('src','https:'+String.fromCharCode(47,47)+'www.openstreetmap.org/export/embed.html?bbox='+bb+'&layer=mapnik&marker='+r.la+','+r.ln);bd.appendChild(fr);var ft=document.createElement('div');ft.style.cssText='padding:10px 14px;text-align:center';ft.textContent='آخر موقع من '+(r.age==null?'؟':r.age)+' ثانية';bd.appendChild(ft)}
 o.appendChild(bd)
}
return [courierPos];
});
