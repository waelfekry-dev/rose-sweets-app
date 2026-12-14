RoseApp.module('admin/own-render', function () {

function unavItems(){return (ITEMS||[]).filter(function(i){return i.available===false})}

function ownRender(){try{if(sessionStorage.getItem('sw_go')==='ord'){sessionStorage.removeItem('sw_go');setTimeout(function(){ordOpen();page('ord')},60)}}catch(e){}statsLoad();custLoad();bioRender();offerBio();if(window.pushKick)pushKick();$('ownmode').className='note'+(SHOP.apiUrl?'':' warn');$('ownmode').textContent=SHOP.apiUrl?'التعديلات بتتحفظ كمسودة. اضغط «انشر النسخة للعملاء» عشان تظهر لهم.':'محلي فقط: التعديلات دي بتظهر على الموبايل ده بس ومش هتوصل للعملاء.';
try{var _u=unavItems().length,_ub=$('unavn');if(_ub)_ub.textContent=_u?('('+_u+')'):''}catch(e){}$('ownlist').innerHTML=ITEMS.map(i=>`<div class="ow"><img src="${esc(i.photos[0]||'')}" alt=""><div class="t"><b>${esc(i.name)}</b><small>${esc(i.category)} · ${pv(i)?esc(price(i)):'<span style="color:#B0285A;font-weight:700"></span>'}</small><small>${i.available?'متاح':'مخفي عن العملاء'} · ${i.photos.length} صور</small></div><button onclick="edit('${i.id}')">تعديل</button></div>`).join('')||'<div class="empty">مفيش أصناف</div>'}
return [unavItems, ownRender];
});
