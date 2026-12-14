RoseApp.module('shop/nt-status', function () {

/* notifications */
function ftk(){return LS.get('sweets_ft')||''}

async function ntStatus(){if(!(window.Native&&Native.custPush)){ntMsg('الإشعارات شغالة في تطبيق الأندرويد بس.',1);return}if(ftk()){LS.set('sweets_ft','');ntRender();ntMsg('إشعارات حالة الطلب اتقفلت. الطلبات الجاية مش هتبعتلك إشعارات.');return}
ntMsg('جاري التفعيل... وافق على الإشعارات لو الموبايل سأل.');var r=await new Promise(function(res){var id='r'+(++seq);pend[id]=function(x){try{res(JSON.parse(x))}catch(e){res({})}};Native.custPush(id);setTimeout(function(){if(pend[id]){delete pend[id];res({})}},25000)});
if(r&&r.t&&/^[A-Za-z0-9_:\-]{50,400}$/.test(r.t)){LS.set('sweets_ft',r.t);ntRender();ntMsg('تمام. هيجيلك إشعار لما حالة طلبك الجاي تتغير.')}else ntMsg('ماقدرناش نفعّل الإشعارات. اتأكد إنك سمحت بالإشعارات وإن النت شغال.',1)}
return [ftk, ntStatus];
});
