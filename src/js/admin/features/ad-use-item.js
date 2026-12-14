RoseApp.module('admin/ad-use-item', function () {

function adUseItem(){AD.img='';AD.imgData='';var m=$('ad_imgmsg');var it=adItem(AD.itemId);m.style.color='';m.textContent=it&&it.photos&&it.photos[0]?'هيستخدم صورة الصنف.':'الصنف ده مش عليه صورة — ارفع صورة للإعلان.';adUpd()}
return [adUseItem];
});
