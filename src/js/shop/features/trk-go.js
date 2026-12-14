RoseApp.module('shop/trk-go', function () {

async function trkGo(){var id=String(($('trk_id').value||'')).replace(/[^0-9A-Za-z]/g,'').toUpperCase(),ph=phNorm($('trk_ph').value),m=$('trk_msg'),o=$('trk_out');if(!m||!o)return;m.style.color='';o.innerHTML='';
if(!id){m.style.color='#a00';m.textContent='اكتب رقم الطلب الأول';return}
if(!ph){m.style.color='#a00';m.textContent='اكتب رقم الموبايل اللي طلبت بيه';return}
m.textContent='بندور على طلبك...';
var r=null;try{r=await apiPost({action:'trk',id:id,phone:ph})}catch(e){}
if(!r){m.style.color='#a00';m.textContent='مقدرناش نوصل للمحل. اتأكد من النت وجرّب تاني.';return}
if(!r.ok){m.style.color='#a00';m.textContent=(r.error==='nf')?'مفيش طلب بالرقم والموبايل دول. اتأكد منهم أو كلّم المحل.':(r.error==='wait'?'محاولات كتير، استنى دقيقة وجرّب تاني.':'مش قادر أطلع الطلب دلوقتي. جرّب تاني.');return}
m.textContent='';trkShow(r.order||r)}
return [trkGo];
});
