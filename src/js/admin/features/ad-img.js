RoseApp.module('admin/ad-img', function () {

async function adImg(inp){var m=$('ad_imgmsg'),f=inp&&inp.files&&inp.files[0];if(!f)return;
m.style.color='';m.textContent='بيرفع الصورة...';
try{
 var url=URL.createObjectURL(f);
 var img=await new Promise(function(res,rej){var im=new Image();im.onload=function(){res(im)};im.onerror=function(){rej(new Error('decode'))};im.src=url});
 var w0=img.naturalWidth||img.width,h0=img.naturalHeight||img.height;
 if(!w0||!h0)throw new Error('decode');
 var maxDim=1400,q=0.92,out=null,bytes=0;
 for(var pass=0;pass<9;pass++){
  var sc=Math.min(1,maxDim/Math.max(w0,h0));
  var c=document.createElement('canvas');c.width=Math.max(1,Math.round(w0*sc));c.height=Math.max(1,Math.round(h0*sc));
  var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(img,0,0,c.width,c.height);
  var t=c.toDataURL('image/jpeg',q);var b64=t.split(',')[1]||'';
  bytes=Math.floor(b64.length*3/4)-((b64.match(/=+$/)||[''])[0].length);
  if(bytes<=650000){out=t;break}
  if(q>0.62){q=Math.max(0.62,q-0.12)}else{maxDim=Math.round(maxDim*0.75);q=0.82}
 }
 try{URL.revokeObjectURL(url)}catch(e){}
 if(!out){m.style.color='#a00';m.textContent='الصورة كبيرة جدًا ('+Math.round(bytes/1024)+' ك.ب). جرّب صورة أصغر.';return}
 var up=await apiPost({action:'upload',token:tok(),name:'ad.jpg',data:out.split(',')[1]});
 if(!up||!up.ok){var er=up&&up.error;m.style.color='#a00';
  m.textContent = er==='auth' ? 'انتهت صلاحية الدخول. ارجع وادخل تاني'
   : er==='size' ? 'الصورة كبيرة على السيرفر. جرّب صورة أصغر.'
   : er==='not jpeg' ? 'الصورة مش بصيغة مدعومة. جرّب JPG أو PNG.'
   : er==='photo limit' ? 'وصلت للحد الأقصى لعدد الصور على السيرفر. امسح صور قديمة الأول.'
   : er==='data' ? 'الصورة مش اتقرت صح. جرّب صورة تانية.'
   : 'الصورة ماترفعتش (خطأ: '+(er||'غير معروف')+'). جرّب تاني.';
  return}
 AD.img=up.url;AD.imgData=out;m.style.color='#0a7';m.textContent='الصورة اترفعت ('+Math.round(bytes/1024)+' ك.ب).';adUpd()
}catch(err){m.style.color='#a00';
 m.textContent = (err&&err.message==='decode') ? 'الملف ده مش صورة أو صيغته مش مدعومة. اختار JPG أو PNG.' : 'الصورة ماتقدرتش تتقرأ. جرّب صورة تانية.'}}
return [adImg];
});
