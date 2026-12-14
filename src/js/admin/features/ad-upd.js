RoseApp.module('admin/ad-upd', function () {

function adUpd(){AD.t=$('ad_t')?$('ad_t').value:AD.t;AD.sub=$('ad_sub')?$('ad_sub').value:AD.sub;AD.k=$('ad_k')?$('ad_k').value:AD.k;AD.p1=($('ad_p1')&&$('ad_p1').value!=='')?Number($('ad_p1').value):null;AD.p2=($('ad_p2')&&$('ad_p2').value!=='')?Number($('ad_p2').value):null;var p=$('ad_pv');if(!p)return;var it=adItem(AD.itemId);
if(!AD.itemId&&!String(AD.t||'').trim()){p.innerHTML='<p class="fine">اختار صنف الأول عشان تشوف المعاينة.</p>';return}
var im=AD.img||(it&&it.photos&&it.photos[0])||'';
p.innerHTML='<div class="adp">'+(im?'<img src="'+esc(im)+'" alt="">':'')+'<div class="adpsh"></div><div class="adptx"><b>'+esc(AD.t||'اسم الصنف')+'</b>'+(AD.sub?'<small>'+esc(AD.sub)+'</small>':'')+'<span>اطلبها دلوقتي</span></div></div>'}
return [adUpd];
});
