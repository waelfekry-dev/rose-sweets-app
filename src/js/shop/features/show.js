RoseApp.module('shop/show', function () {

function show(c){if(c)navOpenPage('cart');else navDrop('cart');inCart=c;page(c?'cart':(navTop()||'home'));payShow();const e=Object.entries(q);
$('rows').innerHTML=e.length?e.map(([id,n])=>`<div class="row"><span class="n">${esc(byId[id].name)}<small style="display:block;color:#7a5565;font-size:12px">${esc(price(byId[id]))}</small></span>${qc(byId[id])}</div>`).join(''):'';
const priced=e.length&&e.every(([id])=>pv(byId[id]));
$('dir').style.display=(SHOP.apiUrl&&(e.length||(ced&&ced.keep.length)))?'block':'none';const sub=e.reduce((s,[id,n])=>s+byId[id].price*n,0);var _pv=function(v){return priced?rd2(v)+' ج':''};$('tot').innerHTML=e.length?('<div class="sumcard"><div class="srow"><span>عدد الأصناف</span><b>'+cnt()+'</b></div><div class="srow"><span>المجموع الفرعي</span><b>'+_pv(sub)+'</b></div><div class="srow"><span>رسوم التوصيل</span><b style="color:#8f1d49">بتتحدد حسب منطقتك</b></div><div class="srow stot"><span>الإجمالي التقريبي</span><b>'+_pv(sub)+'</b></div></div>'):'';emptyUi(e.length);upd();try{paybarUpd()}catch(e){}try{if(typeof LANG!=='undefined'&&LANG==='en'&&window.enNode)enNode($('cart'))}catch(e){}try{var _ll=$('loc_lab');if(_ll)_ll.textContent=(typeof LANG!=='undefined'&&LANG==='en')?'📍 Location':'📍 الموقع'}catch(e){}}
return [show];
});
