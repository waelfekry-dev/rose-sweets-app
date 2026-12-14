RoseApp.module('admin/off-img', function () {

async function shrinkPhoto(f,max){max=max||1200;var u=null;
try{if(window.createImageBitmap){var bmp=await createImageBitmap(f);var s=Math.min(1,max/Math.max(bmp.width,bmp.height));var c=document.createElement('canvas');c.width=Math.max(1,Math.round(bmp.width*s));c.height=Math.max(1,Math.round(bmp.height*s));c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);try{bmp.close&&bmp.close()}catch(e){};u=c.toDataURL('image/jpeg',0.85);if(u.length>1400000)u=c.toDataURL('image/jpeg',0.6);return u}}catch(e){}
var du=await new Promise(function(res,rej){var rd=new FileReader();rd.onload=function(){res(rd.result)};rd.onerror=function(){rej(new Error('read'))};rd.readAsDataURL(f)});
var im=await new Promise(function(res,rej){var g=new Image();g.onload=function(){res(g)};g.onerror=function(){rej(new Error('decode'))};g.src=du});
var s2=Math.min(1,max/Math.max(im.width,im.height)),c2=document.createElement('canvas');c2.width=Math.max(1,Math.round(im.width*s2));c2.height=Math.max(1,Math.round(im.height*s2));c2.getContext('2d').drawImage(im,0,0,c2.width,c2.height);
u=c2.toDataURL('image/jpeg',0.85);if(u.length>1400000)u=c2.toDataURL('image/jpeg',0.6);return u}

async function offImg(i,inp){var m=$('offmsg'),f=inp&&inp.files&&inp.files[0];try{if(inp)inp.value=''}catch(e){};if(!f){m.style.color='';m.textContent='';return}
m.style.color='';m.textContent='بيجهّز الصورة...';try{var dataUrl=await shrinkPhoto(f,1200);m.textContent='بيرفع الصورة...';
var up=await apiPost({action:'upload',token:tok(),name:'offer.jpg',data:dataUrl.split(',')[1]});
if(!up||!up.ok){m.style.color='#a00';m.textContent=(up&&up.error==='auth')?'انتهت صلاحية الدخول. ارجع وادخل تاني':'الصورة ماترفعتش. جرّب تاني';return}
OFFL[i].img=up.url;offDraw();m.style.color='#14451f';m.textContent='الصورة اترفعت. دوس «احفظ العروض» عشان تتثبت.'}catch(e){m.style.color='#a00';m.textContent='الصورة دي مش شغالة. جرّب صورة تانية أو استخدم الاختيار التاني.'}}
return [shrinkPhoto, offImg];
});
