RoseApp.module('admin/prm-open', function () {

async function prmLoad(){var r=await apiPost({action:'promolist',token:tok()});if(r&&r.ok){PRM=r.list||[];PRC=r.codes||[];return true}return false}

async function prmOpen(){page('prm');PRE=null;prmMsg('جاري التحميل...');$('prml').innerHTML='';$('prme').innerHTML='';try{var ct=SHOP.apiUrl?await apiGet():null;var cj=ct&&JSON.parse(ct);PRITEMS=(cj&&Array.isArray(cj.items)?cj.items:[]).map(function(z){return{id:z.id,name:z.name}})}catch(e){PRITEMS=[]}
var ok=await prmLoad();if(ok){PRL=PRM.map(function(x){return{items:x.items.slice(),code:x.code,m:x.m||''}});prmMsg('');prmDraw()}else{PRL=[];prmDraw();prmMsg('ماقدرناش نحمّل الإعلانات. دخول المدير الكامل مطلوب.',false)}}
return [prmLoad, prmOpen];
});
