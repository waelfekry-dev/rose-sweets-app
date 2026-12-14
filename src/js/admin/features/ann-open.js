RoseApp.module('admin/ann-open', function () {

async function annOpen(){socOpen();const t=SHOP.apiUrl?await apiGet():null;ANNL=[];try{const j=t&&JSON.parse(t),a=j&&j.ann;if(a&&Array.isArray(a.list))ANNL=a.list.slice();else if(a&&a.text)ANNL=[a.text]}catch(e){}annDraw()}
return [annOpen];
});
