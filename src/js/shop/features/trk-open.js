RoseApp.module('shop/trk-open', function () {

function trkOpen(id){try{navOpenPage('trk')}catch(e){}page('trk');
var a=myGet(),mine=$('trk_mine'),hint=$('trk_hint'),i=$('trk_id'),p=$('trk_ph'),m=$('trk_msg'),o=$('trk_out');
var ph='';try{ph=LS.get('sweets_ph')||''}catch(e){}
if(m)m.textContent='';if(o)o.innerHTML='';if(p)p.value=ph;
var pick=id?String(id):(a.length?String(a[0].id):'');
if(mine){mine.innerHTML=a.length?('<div class="fine" style="margin:0 0 6px">طلباتك على الموبايل ده — اضغط على الطلب تشوف حالته:</div>'+a.map(function(x){var on=(String(x.id)===pick);return '<button class="btn'+(on?'':' sec')+'" style="margin-bottom:6px;font-size:13px;padding:9px 12px" onclick="trkPick(\''+String(x.id).replace(/[^0-9a-zA-Z]/g,'')+'\')">طلب #'+esc(ref(x.id))+' · '+new Date(x.t).toLocaleDateString('ar-EG-u-nu-latn')+'</button>'}).join('')):''}
if(hint)hint.style.display=a.length?'none':'';
if(i)i.value=pick?ref(pick):'';
if(pick&&ph){trkGo();return}
if(pick&&i)try{i.focus()}catch(e){}
}
return [trkOpen];
});
