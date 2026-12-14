RoseApp.module('admin/bio-render', function () {

function bioRender(){const st=bioState(),b=$('bio');if(window.pstRender)pstRender();if(st==='none'){b.innerHTML='';return}b.innerHTML=st==='on'?'الدخول بالوش أو البصمة شغال. لما تدوس على لوجو المحل هيطلب منك الوش أو البصمة. <a href="#" onclick="bioDisable();return false">إلغاء</a>':'<button class="btn sec" onclick="bioEnable()">فعّل الدخول بالوش أو البصمة</button><span id="biomsg" style="display:block"></span><span style="display:block">بتتفعّل مرة واحدة. بعدها الدوس على لوجو المحل يفتح الإدارة بالوش أو البصمة بدل كلمة السر، وكلمة السر تفضل شغالة. أندرويد مش بيدّي التطبيق صورة وشك ولا بصمتك، بيرجّع بس «أيوه» أو «لأ». ولو الموبايل مفعّل وش أو بصمة أو رقم سري، هو اللي بيحدد المتاح.</span>'}
return [bioRender];
});
