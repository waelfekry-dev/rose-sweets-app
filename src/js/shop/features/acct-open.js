RoseApp.module('shop/acct-open', function () {

async function acctOpen(){navOpenPage('acct');page('acct');var B=$('acctb');var ph=phNorm(($('o_phone')||{}).value)||LS.get('sweets_ph');B.innerHTML='<p class="fine">جاري التحميل...</p>';try{if(!LOYC||!LOYI)await cinfoLoad()}catch(e){}
var c=LOYC,i=LOYI,h='';var box='background:#fff;border-radius:14px;padding:12px;margin:10px 0;box-shadow:0 1px 6px rgba(0,0,0,.08)';
h+='<div style="'+box+'"><b>⭐ نقاطي</b>';
if(!c)h+='<p>نظام النقاط لسه مش شغال عند المحل. أول ما يشتغل هتلاقي رصيدك هنا.</p>';
else{h+='<div style="font-size:30px;font-weight:800;color:#8f1d49;margin:6px 0">'+((i&&i.pts)||0)+' <small style="font-size:14px">نقطة</small></div>';if(!ph)h+='<p class="fine">اعمل أول طلب وبعد ما يتسلّم نقاطك هتبدأ تظهر هنا.</p>';
h+='<p><b>بتكسبها إزاي؟</b> كل طلب بيتسلّم بتكسب '+c.ppo+' نقطة.</p><p><b>بتستخدمها إزاي؟</b> كل '+c.rx+' نقطة = خصم '+c.ry+' ج. في السلة هتلاقي علامة «استخدم نقاطي» لما يبقى معاك نقاط كفاية.</p><p class="fine">النقاط مربوطة بالموبايل ده ورقمك. لو غيّرت الموبايل كلّم المحل.</p>'}
h+='</div><div style="'+box+'"><b>🚚 اشتراك التوصيل المجاني</b>';
if(i&&i.sub&&i.sub>Date.now())h+='<p>شغّال لحد <b>'+new Date(i.sub).toLocaleDateString('ar-EG-u-nu-latn')+'</b>. طلباتك بدون رسوم توصيل.</p>';else if(i&&i.sub)h+='<p>اشتراكك خلص يوم '+new Date(i.sub).toLocaleDateString('ar-EG-u-nu-latn')+'. كلّم المحل للتجديد.</p>';else h+='<p>مفيش اشتراك دلوقتي. كلّم المحل لو عايز توصيل مجاني لمدة شهر أو أكتر.</p>';
h+='<button onclick="shopWa()" style="margin-top:4px">كلّم المحل على واتساب</button></div>';
var rt=[];try{rt=JSON.parse(LS.get('sweets_rt')||'[]')}catch(e){}if(!Array.isArray(rt))rt=[];Object.keys(mineData).forEach(function(k){var o=mineData[k];if(o&&o.ro&&!rt.some(function(x){return x.i===o.id}))rt.push({i:o.id,s:o.ro.s,c:o.ro.c,t:o.t})});rt.sort(function(a,b){return b.t-a.t});
h+='<div style="'+box+'"><b>📝 تقييماتي</b>'+(rt.length?rt.map(function(x){return '<div style="margin:8px 0;padding-top:6px;border-top:1px dashed #ddd"><span style="color:#f5a400;font-size:18px">'+'★'.repeat(x.s)+'<span style="color:#ccc">'+'★'.repeat(5-x.s)+'</span></span> <small>طلب #'+esc(ref(x.i))+' · '+new Date(x.t).toLocaleDateString('ar-EG-u-nu-latn')+'</small>'+(x.c?'<div>'+esc(x.c)+'</div>':'')+'</div>'}).join(''):'<p class="fine">لسه ما قيّمتش أي طلب. بعد ما طلبك يتسلّم هتلاقي تقييم في «طلباتي».</p>')+'</div>';
if(AUTH.tok())h+='<div style="'+box+'"><button onclick="lgnOut()" style="width:100%">تسجيل الخروج</button></div>';else h+='<div style="'+box+'"><button onclick="lgnShow(\'phone\')" style="width:100%">تسجيل الدخول</button></div>';B.innerHTML=h}
return [acctOpen];
});
