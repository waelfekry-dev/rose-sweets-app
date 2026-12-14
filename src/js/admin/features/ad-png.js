RoseApp.module('admin/ad-png', function () {

function adFid(u){var m=String(u||'').match(/[?&]id=([A-Za-z0-9_-]{10,})/)||String(u||'').match(/\/d\/([A-Za-z0-9_-]{10,})/);return m?m[1]:''}

function adWrap(c,t,mw){var out=[],ws=String(t).split(/\s+/),cur='';ws.forEach(function(w){var tr=cur?cur+' '+w:w;if(c.measureText(tr).width>mw&&cur){out.push(cur);cur=w}else cur=tr});if(cur)out.push(cur);return out}

async function adPng(){var m=$('ad_msg');m.style.color='';m.textContent='بجهّز الصورة...';
try{var it=adItem(AD.itemId);var src=AD.imgData||'';var url=AD.img||(it&&it.photos&&it.photos[0])||'';
if(!src&&url){var fid=adFid(url);if(fid){var r0=await apiPost({action:'imgb64',token:tok(),id:fid});if(r0&&r0.ok&&r0.b64)src='data:image/jpeg;base64,'+r0.b64}}
if(!src){m.style.color='#a00';m.textContent='محتاج صورة عشان أطلّع الصورة. ارفع صورة للإعلان الأول.';return}
var img=await new Promise(function(res,rej){var im=new Image();im.onload=function(){res(im)};im.onerror=rej;im.src=src});
var S=1080,cv=document.createElement('canvas');cv.width=S;cv.height=S;var c=cv.getContext('2d');
var ir=(img.width||1)/(img.height||1),dw,dh;if(ir>1){dh=S;dw=S*ir}else{dw=S;dh=S/ir}
c.drawImage(img,(S-dw)/2,(S-dh)/2,dw,dh);
var g=c.createLinearGradient(0,0,S,0);g.addColorStop(0,'rgba(25,10,18,.86)');g.addColorStop(0.55,'rgba(25,10,18,.45)');g.addColorStop(1,'rgba(25,10,18,.14)');c.fillStyle=g;c.fillRect(0,0,S,S);
c.direction='rtl';c.textAlign='right';c.textBaseline='top';var R=S-72,MW=S-144;
var t=String(AD.t||'').trim()||'اسم الصنف';c.font='bold 72px sans-serif';
var tl=adWrap(c,t,MW).slice(0,2);var sub=String(AD.sub||'').trim();c.font='600 42px sans-serif';var sl=sub?adWrap(c,sub,MW).slice(0,2):[];
var by=108,bt=30,bw=430,bh=96;
var yt=S-72-(bt+ (tl.length*84) + (sl.length?sl.length*54+12:0) + bh + 26);
c.font='bold 72px sans-serif';c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=18;
var yy=yt;tl.forEach(function(l){c.fillText(l,R,yy);yy+=84});
if(sl.length){c.font='600 42px sans-serif';c.fillStyle='rgba(255,255,255,.97)';yy+=6;sl.forEach(function(l){c.fillText(l,R,yy);yy+=54})}
c.shadowBlur=0;
var bx=R-bw,byy=S-72-bh;
c.fillStyle='#f5c542';c.beginPath();var rr=bh/2;c.moveTo(bx+rr,byy);c.lineTo(bx+bw-rr,byy);c.arcTo(bx+bw,byy,bx+bw,byy+rr,rr);c.lineTo(bx+bw,byy+bh-rr);c.arcTo(bx+bw,byy+bh,bx+bw-rr,byy+bh,rr);c.lineTo(bx+rr,byy+bh);c.arcTo(bx,byy+bh,bx,byy+bh-rr,rr);c.lineTo(bx,byy+rr);c.arcTo(bx,byy,bx+rr,byy,rr);c.closePath();c.fill();
c.fillStyle='#3d2b00';c.font='bold 40px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('اطلبها دلوقتي',bx+bw/2,byy+bh/2+2);
var b64=cv.toDataURL('image/png').split(',')[1];
m.style.color='#0a7';m.textContent='الصورة جاهزة (1080×1080).';
if(window.Native&&Native.shareImage){try{Native.shareImage(b64,'ad.png');return}catch(e){}}
var bin=atob(b64),arr=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
var blob=new Blob([arr],{type:'image/png'});var u=URL.createObjectURL(blob);var a=document.createElement('a');a.href=u;a.download='ad.png';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(u);a.remove()},1500)
}catch(e){m.style.color='#a00';m.textContent='مقدرتش أطلّع الصورة. جرّب ترفع الصورة تاني.'}}
return [adFid, adWrap, adPng];
});
