RoseApp.module('admin/fb-read-all', function () {

async function fbReadAll(){if(!FBL.length)return;var ids=FBL.filter(function(x){return !x.r}).map(function(x){return x.id});if(!ids.length)return;var r=await apiPost({action:'fbset',token:tok(),op:'read',ids:ids});if(r&&r.ok){FBL=Array.isArray(r.items)?r.items:FBL;fbDraw()}else{var m=$('fb_msg');if(m)m.textContent='مقدرناش نعلّمها.'}}
return [fbReadAll];
});
