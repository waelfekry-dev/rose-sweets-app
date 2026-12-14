RoseApp.module('shop/rv-open', function () {

async function rvOpen(){navOpenPage('rvp');page('rvp');RVS=0;rvStars();$('rv_m').textContent='';rateUi();$('rv_a').textContent='...';$('rv_l').innerHTML='';var r=await apiPost({action:'rview'});rateUi();if(!r||!r.ok){$('rv_a').textContent='مقدرتش أحمّل التقييمات. جرّب تاني';return}
$('rv_a').innerHTML=r.n?('★ '+esc(String(r.avg))+' من 5 <small style="font-weight:400">('+r.n+' تقييم)</small>'):'لسه مفيش تقييمات. كن أول واحد يقيّم!';
$('rv_l').innerHTML=(r.list||[]).map(function(x){return '<div class="ow" style="display:block"><b style="color:#f5a400">'+'★'.repeat(x.s)+'<span style="color:#ccc">'+'★'.repeat(5-x.s)+'</span></b> <small>'+esc(x.n||'عميل')+'</small>'+(x.c?'<small style="display:block">'+esc(x.c)+'</small>':'')+'</div>'}).join('')}
return [rvOpen];
});
