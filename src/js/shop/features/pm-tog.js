RoseApp.module('shop/pm-tog', function () {

function pmTog(k){var ids=['vf','lk'],i,b,o,c,w;for(i=0;i<ids.length;i++){b=$('pmb_'+ids[i]);o=$('pmh_'+ids[i]);w=$('pmw_'+ids[i]);if(!b||!o)continue;c=o.querySelector('.pmc');var open=(ids[i]===k)&&b.style.display==='none';b.style.display=open?'block':'none';o.setAttribute('aria-expanded',open?'true':'false');if(c)c.textContent=open?'\u2304':'&#8250;';if(w)w.classList.toggle('on',open)}}
return [pmTog];
});
