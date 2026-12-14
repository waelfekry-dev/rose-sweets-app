RoseApp.module('admin/edit', function () {

function edit(id){editing=id;draft=id?JSON.parse(JSON.stringify(byId[id])):{id:'',category:cats()[0]||'',name:'',notes:'',en:'',catEn:'',price:null,unit:'',available:true,photos:[]};
$('edt').textContent=id?'تعديل صنف':'صنف جديد';$('e_name').value=draft.name;$('e_cat').value=draft.category;$('e_notes').value=draft.notes;$('e_price').value=draft.price===null?'':draft.price;$('e_unit').value=draft.unit;$('e_av').checked=draft.available;$('e_msg').textContent='';$('e_del').style.display=id?'inline':'none';
$('cats').innerHTML=[...new Set(ITEMS.map(i=>i.category))].map(c=>`<option value="${esc(c)}">`).join('');thumbs();page('ed')}
return [edit];
});
