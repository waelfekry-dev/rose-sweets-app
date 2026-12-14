RoseApp.module('admin/not-open-a', function () {

async function notOpenA(){page('notm');var box=$('ann_list');if(box)box.innerHTML='<p class="fine">بيحمّل...</p>';
 var t=null;try{t=SHOP.apiUrl?await apiGet():null}catch(e){}
 ANNL=[];try{var j=t&&JSON.parse(t),an=j&&j.ann;if(an&&Array.isArray(an.list))ANNL=an.list.slice();else if(an&&an.text)ANNL=[an.text]}catch(e){}
 try{annDraw()}catch(e){}}
return [notOpenA];
});
