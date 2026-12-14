RoseApp.module('admin/open-url', function () {

function openUrl(u){try{var w=window.open(u,'_blank','noopener');if(w)return}catch(e){}try{if(window.top&&window.top!==window){window.top.location.href=u;return}}catch(e2){}location.href=u}
return [openUrl];
});
