RoseApp.module('shop/soc-open2', function () {

function socOpen2(){try{
  var el=$('socml');
  if(el){
    el.textContent='';
    var L=window.__SOC||[],rows=[];
    if(typeof L==='string'){var re=/<a[^>]*href="([^"]+)"[^>]*>([^<]*)<\/a>/gi,m;while((m=re.exec(L)))rows.push({p:'',u:m[1],t:m[2]})}
    else if(Object.prototype.toString.call(L)==='[object Array]'){L.forEach(function(x){if(x&&typeof x.u==='string'&&x.u.indexOf('http')===0)rows.push({p:String(x.p||''),u:x.u})})}
    if(!rows.length){el.innerHTML='<p class="fine">مفيش روابط سوشيال متاحة دلوقتي.</p>'}
    rows.forEach(function(r){
      var a=document.createElement('a');a.className='mnrow';a.href=r.u;a.target='_blank';a.rel='noopener noreferrer';
      a.style.cssText='background:#fff;border:1px solid #eadbe3;color:#12204a;text-decoration:none';
      var ic=document.createElement('span');ic.className='smic';
      if(r.p&&typeof SOC_IC!=='undefined'&&SOC_IC[r.p]){ic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+SOC_IC[r.p]+'"/></svg>';ic.style.background=(typeof SOC_CO!=='undefined'&&SOC_CO[r.p])||'#8f1d49'}
      else{ic.textContent='\ud83d\udd17';ic.style.background='#8f1d49'}
      var nmEl=document.createElement('span');nmEl.className='smnm';
      var lab=r.t||((typeof SOC_LB!=='undefined'&&SOC_LB[r.p])||r.p||'رابط');nmEl.textContent=lab;
      var ar=document.createElement('i');ar.textContent='\u203a';
      a.appendChild(ic);a.appendChild(nmEl);a.appendChild(ar);
      el.appendChild(a);
    });
  }
}catch(e){}navOpenPage('socm');page('socm')}
return [socOpen2];
});
