RoseApp.module('shop/mine-edit', function () {

function mineEdit(id){const o=mineData[id],k=myGet().find(x=>x.id===id);if(!o||!k)return;
if(!window.__dirp0)window.__dirp0=$('dirp').textContent;const saved={q:Object.assign({},q),note:$('note').value,name:$('o_name').value,phone:$('o_phone').value};
for(const x in q)delete q[x];const dropped=[];
const keep=[];o.lines.forEach(l=>{if(byId[l.id]&&byId[l.id].available!==false)q[l.id]=l.q;else keep.push({id:l.id,n:l.n,q:l.q})});
ced={id,sec:k.sec,rv:o.rv,saved,keep};
$('note').value=o.note||'';$('o_name').value=o.name||'';$('o_phone').value=o.phone||'';$('locw').style.display='none';$('o_go').textContent='احفظ التعديل';$('dirh').textContent='تعديل الطلب المبعوت';$('dirp').textContent='التعديل بيتحفظ على طلبك الحالي عند المحل (مش طلب جديد)، والمحل بيتبلغ بيه. الاسم والرقم بيتحدثوا في الطلب ده بس. الأسعار والتوفر بتتأكد من المحل.';$('dirw').style.display='none';const ow0=$('o_wa');if(ow0)ow0.style.display='none';
const e=$('editbar');e.style.display='block';e.innerHTML='';const t=document.createElement('div');t.textContent='بتعدّل الطلب رقم '+ref(id)+'. غيّر الكميات أو أضف أصناف من الأقسام، وبعدين اضغط «احفظ التعديل».';e.append(t);const kl=document.createElement('div');kl.id='keepl';e.append(kl);keepRender();const b=document.createElement('button');b.className='clr';b.textContent='سيب التعديل';b.onclick=()=>{exitEdit();mineOpen()};e.append(b);
show(true);page('cart');$('o_msg').textContent=''}
return [mineEdit];
});
