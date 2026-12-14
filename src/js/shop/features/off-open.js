RoseApp.module('shop/off-open', function () {


function offOpen(){navOpenPage('offp');page('offp');var L=$('offlist');if(!L)return;L.innerHTML='';
var ofs=OFFERS.filter(function(x){return x&&x.k!=='a'});
if(!ofs.length){L.innerHTML='<p class="fine" style="text-align:center;padding:28px 14px;font-size:15px">مفيش عروض دلوقتي.</p>';return}
ofs.forEach(function(x){
 var d=document.createElement('div');d.className='offc';d.setAttribute('data-nt','1');
 d.style.cssText='background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.08);margin:0 0 16px';
 if(x.img){var box=document.createElement('div');box.style.cssText='width:100%;background:#fff6f8;display:flex;justify-content:center;align-items:center';
  var im=document.createElement('img');im.src=String(x.img).replace(/sz=w\d+/,'sz=w900');im.loading='lazy';im.alt=x.t||'';
  im.style.cssText='width:100%;height:auto;max-height:340px;object-fit:contain;display:block';box.appendChild(im);d.appendChild(box)}
 var w=document.createElement('div');w.style.cssText='padding:12px 14px 14px';
 var b=document.createElement('div');b.style.cssText='font-weight:700;font-size:16px;color:#3a1220;line-height:1.45;white-space:normal;word-break:break-word';b.textContent=x.t||'';w.appendChild(b);
 var it=(x.itemId&&byId[x.itemId])?byId[x.itemId]:null;
 var p1=Number(x.p1),p2=Number(x.p2),hasDeal=(p1>0&&p2>0&&p2<p1);
 var pb=document.createElement('div');pb.style.cssText='margin-top:8px;display:flex;align-items:center;gap:8px;flex-wrap:wrap';
 if(hasDeal){
  var o1=document.createElement('span');o1.textContent=p1+' ج';o1.style.cssText='color:#9b7b86;text-decoration:line-through;font-size:14px';pb.appendChild(o1);
  var o2=document.createElement('span');o2.textContent=p2+' ج';o2.style.cssText='color:#8f1d49;font-weight:800;font-size:19px';pb.appendChild(o2);
  var ob=document.createElement('span');ob.textContent='خصم '+Math.round((1-p2/p1)*100)+'%';ob.style.cssText='background:#ffe6ee;color:#8f1d49;border-radius:8px;padding:3px 9px;font-size:12px;font-weight:800';pb.appendChild(ob);
 }else if(x.k==='a'){
  var av=document.createElement('span');av.textContent='متوفر الآن';av.style.cssText='background:#e6f7ec;color:#14663a;border-radius:8px;padding:4px 11px;font-size:13px;font-weight:800';pb.appendChild(av);
  if(it&&it.price!=null&&isFinite(it.price)&&it.price>0){var np=document.createElement('span');np.textContent=it.price+' ج';np.style.cssText='color:#3a1220;font-weight:700;font-size:16px';pb.appendChild(np)}
 }else{
  var pv=(it&&it.price!=null&&isFinite(it.price)&&it.price>0)?(it.price+' ج'):'';
  if(pv){var pp=document.createElement('span');pp.textContent=pv;pp.style.cssText='color:#8f1d49;font-weight:700;font-size:16px';pb.appendChild(pp)}
 }
 if(pb.children.length)w.appendChild(pb);
 var subTxt=String(x.sub||'').trim();
 if(subTxt&&!hasDeal&&!(pb.children.length&&pb.textContent===subTxt)){var s2=document.createElement('div');s2.style.cssText='margin-top:6px;color:#6b4a55;font-size:13px;line-height:1.6';s2.textContent=subTxt;w.appendChild(s2)}
 if(x.x){var p2=document.createElement('div');p2.style.cssText='margin-top:8px;color:#6b4a55;font-size:13px;line-height:1.6;white-space:normal';p2.textContent=x.x;w.appendChild(p2)}
 if(x.exp){var s3=document.createElement('div');s3.style.cssText='margin-top:6px;color:#9b7b86;font-size:12px';s3.textContent='ينتهي: '+new Date(x.exp).toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});w.appendChild(s3)}
 if(it&&it.available!==false){var btn=document.createElement('button');btn.type='button';btn.textContent='اطلب';btn.style.cssText='margin-top:12px;background:#B0285A;color:#fff;border:0;border-radius:10px;padding:10px 22px;font-size:15px;font-weight:700';
  btn.onclick=function(ev){if(ev){ev.stopPropagation();ev.preventDefault()}adOpen(x.itemId)};w.appendChild(btn)}
 d.appendChild(w);L.appendChild(d)})}
return [offOpen];
});
