RoseApp.module('shop/rc-share', function () {

function qc(i){return `<div class="q${KG(i.unit)?' kq':''}"><button class="m" aria-label="تقليل ${esc(i.name)}" onclick="ch('${i.id}',-${stepOf(i.id)})" ${(q[i.id]||0)?'':'disabled'}>−</button><span class="${KG(i.unit)?'kq':''}">${q[i.id]?fqs(q[i.id],i.unit):''}</span><button aria-label="زيادة ${esc(i.name)}" onclick="ch('${i.id}',${stepOf(i.id)})" ${(q[i.id]||0)>=SHOP.maxQty?'disabled':''}>+</button></div>`}

function invImg(o,shop){
var W=800,P=36,FN='sans-serif';
function num(v){return Math.round(v*100)/100}
var cv=document.createElement('canvas');cv.width=W;cv.height=4200;var c=cv.getContext('2d');
c.direction='rtl';c.textBaseline='top';
var y=0,R=W-P,L=P;
function font(sz,b){c.font=(b?'bold ':'')+sz+'px '+FN}
function wrap(t,mw){var out=[],ws=String(t).split(/\s+/),cur='';ws.forEach(function(w){var tr=cur?cur+' '+w:w;if(c.measureText(tr).width>mw&&cur){out.push(cur);cur=w}else cur=tr});if(cur)out.push(cur);return out}
function txt(t,x,yy,al,col){c.textAlign=al;c.fillStyle=col||'#222';c.fillText(String(t),x,yy)}
function para(t,sz,b,col,gap){font(sz,b);wrap(t,W-2*P).forEach(function(s){txt(s,R,y,'right',col);y+=sz+(gap||10)})}
function row(a,bq,cp,sz,b,col){font(sz,b);txt(a,R,y,'right',col);txt(bq,R-430,y,'center',col);txt(cp,L,y,'left',col);y+=sz+14}
function kv(k,v,sz,b,col){font(sz,b);txt(k,R,y,'right',col);txt(v,L,y,'left',col);y+=sz+14}
function line(col){c.strokeStyle=col||'#ddd';c.lineWidth=2;c.beginPath();c.moveTo(L,y);c.lineTo(R,y);c.stroke();y+=14}
c.fillStyle='#fff';c.fillRect(0,0,W,4200);
c.fillStyle='#B0285A';c.fillRect(0,0,W,120);
font(44,1);txt(shop||'',W/2,22,'center','#fff');font(24);txt('فاتورة طلب',W/2,76,'center','#fde7ef');
y=146;
var d=new Date(o.t);var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
kv('رقم الطلب','#'+ref(o.id),30,1,'#8f1d49');
kv('التاريخ',DAYS[d.getDay()]+' '+d.toLocaleDateString('ar-EG-u-nu-latn',{day:'numeric',month:'numeric',year:'numeric'})+' '+d.toLocaleTimeString('ar-EG-u-nu-latn',{hour:'2-digit',minute:'2-digit'}),26,0);
if(o.name)kv('الاسم',o.name,26,0);
if(o.phone)kv('التليفون',o.phone,26,0);if(o.src)kv('الإرسال',o.src==='wa'?'واتساب':'تطبيق المحل',26,0);kv('الحالة',stTxt(o),26,0);
y+=4;line();
var nl=String(o.note||'').split(/\n+/).map(function(s){return s.trim()}).filter(Boolean),extra=[];
nl.forEach(function(s){
if(s==='[توصيل]')extra.push(['نوع الطلب','توصيل']);
else if(s==='[استلام من المحل]')extra.push(['نوع الطلب','استلام من المحل']);
else if(/^\[هدية\]/.test(s)){var g=s.replace(/^\[هدية\]\s*/,'').replace(/^الكارت:\s*/,'');extra.push(['هدية',g?'نعم - كارت: '+g:'نعم'])}
else if(/^العنوان:/.test(s))extra.push(['العنوان',s.replace(/^العنوان:\s*/,'')]);
else if(/^الموعد:/.test(s))extra.push(['الموعد',s.replace(/^الموعد:\s*/,'')]);
else extra.push(['ملاحظات',s])});
if(extra.length){extra.forEach(function(e){font(26,1);txt(e[0]+':',R,y,'right','#555');var lw=c.measureText(e[0]+': ').width;font(26);var ws=wrap(e[1],W-2*P-lw-10);ws.forEach(function(s,i){txt(s,R-lw-10,y,'right','#222');y+=26+10});if(!ws.length)y+=36});y+=4;line()}
font(24,1);row('الصنف','الكمية','السعر',24,1,'#777');line('#bbb');
var allP=o.lines.length&&o.lines.every(function(l){return l.p!=null&&isFinite(l.p)});
o.lines.forEach(function(l){var u=(l.u&&!/^[\d0-9]+$/.test(String(l.u)))?' '+l.u:'';var p=(l.p!=null&&isFinite(l.p))?num(Number(l.p)*l.q)+' ج':'';
font(26);var nm=wrap(l.n,330);nm.forEach(function(s,i){txt(s,R,y,'right','#222');if(i===0){txt(fqs(l.q,l.u)+(KG(l.u)?'':u),R-430,y,'center','#222');txt(p,L,y,'left','#222')}y+=26+8});y+=6});
line();
var tot=allP?rd2(o.lines.reduce(function(s,l){return s+Number(l.p)*l.q},0)):null;
var dp=(o.disc&&o.disc.pct>0)?Number(o.disc.pct):0,dsc=(tot!=null&&dp)?num(tot*dp/100):0;
var pdv=(tot!=null&&Number(o.pd)>0)?Math.min(Number(o.pd),Math.max(0,tot-dsc)):0;
var fee=(typeof o.fee==='number'&&isFinite(o.fee)&&o.fee>=0)?o.fee:null;
if(tot!=null)kv('إجمالي الأصناف',num(tot)+' ج',26,0);else kv('الإجمالي','',26,1);
if(dp)kv('خصم '+dp+'% (كود '+o.disc.c+')',tot!=null?'-'+dsc+' ج':'',24,0,'#14451f');
if(Number(o.pd)>0)kv('خصم النقاط','-'+(tot!=null?pdv:Number(o.pd))+' ج',24,0,'#14451f');
if(fee!=null)kv('رسوم التوصيل'+(o.sub&&fee===0?' (اشتراك)':''),(o.sub&&fee===0)?'مجاني':fee+' ج',24,0);else kv('رسوم التوصيل','المحل بيحددها',24,0,'#777');
if(tot!=null){line('#B0285A');kv('الإجمالي',num(tot-dsc-pdv+(fee||0))+' ج'+(fee==null?' (بدون التوصيل)':''),32,1,'#8f1d49')}
y+=6;
if(o.pay&&o.pay.st){var ps=o.pay.st==='paid'?'تم الدفع (المحل أكد)':o.pay.st==='part'?'دفع جزئي '+(Number(o.pay.amt)||0)+' ج':o.pay.st==='cust'?'في انتظار تأكيد المحل':'لم يتم الدفع';kv('الدفع',ps,24,0)}
else if(o.pm==='cod')kv('الدفع','عند الاستلام',24,0);
try{if(QRB_.length>100){y+=10;var qn=Math.round(Math.sqrt(QRB_.length)),qs=5,qq=qn*qs,qx=Math.round((W-qq)/2);c.fillStyle='#fff';c.fillRect(qx-16,y-8,qq+32,qq+16);c.fillStyle='#12204a';for(var qr=0;qr<qn;qr++)for(var qc=0;qc<qn;qc++)if(QRB_.charAt(qr*qn+qc)==='1')c.fillRect(qx+qc*qs,y+qr*qs,qs,qs);y+=qq+14;font(20);txt('امسح الكود لتحميل التطبيق',W/2,y,'center','#8f1d49');y+=34}}catch(e){}
y+=14;font(22);txt('شكرًا لتعاملكم معانا',W/2,y,'center','#8f1d49');y+=44;
var H=Math.min(4200,Math.ceil(y)),o2=document.createElement('canvas');o2.width=W;o2.height=H;o2.getContext('2d').drawImage(cv,0,0);
return o2.toDataURL('image/png').split(',')[1]}

function invShareImg(o,shop){try{var b=invImg(o,shop);if(window.Native&&Native.shareImage){Native.shareImage(b,'invoice.png');return true}}catch(e){}return false}


async function rcShare(){var o=rcCurC;if(!o)return;if(window.Native&&Native.shareImage){try{if(invShareImg(o,SHOP.name))return}catch(e){}}var url='';try{url='data:image/png;base64,'+invImg(o,SHOP.name)}catch(e){}if(!url){rcShareText();return}try{var blob=await (await fetch(url)).blob();var f=new File([blob],'invoice-'+ref(o.id)+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'فاتورة '+ref(o.id)});return}}catch(e){}try{var w=window.open('','_blank');if(w){w.document.write('<title>فاتورة '+ref(o.id)+'</title><meta name="viewport" content="width=device-width,initial-scale=1"><body style="margin:0;background:#eef2fa;text-align:center;font-family:sans-serif"><img src="'+url+'" style="max-width:100%;height:auto;background:#fff"><p style="font-size:14px;color:#12204a;padding:10px">اضغط مطوّل على الصورة لحفظها أو مشاركتها</p>');w.document.close();return}}catch(e){}try{var a=document.createElement('a');a.href=url;a.download='invoice-'+ref(o.id)+'.png';document.body.appendChild(a);a.click();a.remove()}catch(e){rcShareText()}}
return [qc, invImg, invShareImg, rcShare];
});
