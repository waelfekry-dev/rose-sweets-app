RoseApp.module('admin/fb-del', function () {

async function fbDel(i){var x=FBL[i];if(!x)return;if(!confirm('تمسح الرسالة دي؟'))return;var r=await apiPost({action:'fbset',token:tok(),op:'del',ids:[x.id]});if(r&&r.ok){FBL=Array.isArray(r.items)?r.items:FBL;fbDraw()}else{var m=$('fb_msg');if(m)m.textContent='مقدرناش نمسحها.'}}
return [fbDel];
});
