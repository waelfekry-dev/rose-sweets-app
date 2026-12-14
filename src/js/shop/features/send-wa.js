RoseApp.module('shop/send-wa', function () {
async function sendWa(){if(ced)return;const m=$('o_msg');m.textContent='';m.style.color='';
const name=$('o_name').value.trim(),phone=phNorm($('o_phone').value);
if(ordChk())return;
if(!phone){m.textContent='اكتب رقم موبايل مصري صحيح من 11 رقم، بيبدأ بـ 010 أو 011 أو 012 أو 015';m.style.color='#a00';return}
const lines=Object.entries(q).map(([id,n])=>({id,q:n}));if(!lines.length){m.textContent='السلة فاضية';m.style.color='#a00';return}
if(!SHOP.whatsapp){m.textContent='المحل لسه ما حطش رقم واتساب. ابعت الطلب عن طريق التطبيق.';m.style.color='#a00';return}
const rows=lines.map(l=>{const it=byId[l.id]||{};const u=String(it.unit||'');return '- '+(it.name||'')+' × '+fqs(l.q,u)+(KG(u)?'':(u&&!/^\d+$/.test(u)?' '+u:''))+(pv(it)?' ('+rd2(Number(it.price)*l.q)+' ج)':'')});
const allP=lines.every(l=>{const it=byId[l.id]||{};return pv(it)});
const tot=allP?rd2(lines.reduce((sm,l)=>sm+Number(byId[l.id].price)*l.q,0)):null;
const note=noteFull();
let t='طلب جديد من '+(SHOP.name||'المحل')+'\nالاسم: '+name+'\nالتليفون: '+phone+'\n\nالأصناف:\n'+rows.join('\n');
if(tot!=null)t+='\n\nالإجمالي: '+tot+' ج';else t+='\n\nالإجمالي: مش محدد';
t+='\nطريقة الدفع: '+(PM==='now'?'الدفع الآن (هبعت إثبات الدفع)':'الدفع عند الاستلام');
if(note)t+='\nملاحظات: '+note;
if(loc&&loc.lat)t+='\nالموقع: '+mapUrl(loc);
waText=t;if(waBusy)return;waBusy=true;waMode=true;waLast=undefined;try{await sendDirect()}catch(e){}waMode=false;waBusy=false;if(waLast&&waLast.net){m.style.color='#a00';m.textContent='الطلب ماتسجلش في التطبيق (النت ضعيف)، فتحنالك الواتساب تبعته للمحل.';openUrl(waMe()+'?text='+encodeURIComponent(t+'\n(اتبعت من الواتساب بس)'))}}
return [sendWa];
});
