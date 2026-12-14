RoseApp.module('admin/fb-mark', function () {

async function fbMark(i){var x=FBL[i];if(!x||x.r)return;var r=await apiPost({action:'fbset',token:tok(),op:'read',ids:[x.id]});if(r&&r.ok){FBL=Array.isArray(r.items)?r.items:FBL;fbDraw()}else{var m=$('fb_msg');if(m)m.textContent='مقدرناش نعلّمها.'}}
return [fbMark];
});
