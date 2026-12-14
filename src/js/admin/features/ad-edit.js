RoseApp.module('admin/ad-edit', function () {

function adEdit(i){var x=ADS[i];if(!x)return;AD={id:x.id,itemId:x.itemId,t:x.t,sub:x.sub||'',k:(x.k==='a'?'a':'o'),p1:(x.p1||null),p2:(x.p2||null),img:x.img||'',imgData:'',pub:!!x.pub,last:''};$('ad_item').value=x.itemId;$('ad_t').value=x.t;$('ad_sub').value=x.sub||'';if($('ad_k'))$('ad_k').value=(x.k==='a'?'a':'o');if($('ad_p1'))$('ad_p1').value=(x.p1||'');if($('ad_p2'))$('ad_p2').value=(x.p2||'');var m=$('ad_imgmsg');if(m)m.textContent='';adUpd();window.scrollTo(0,0);var z=$('ad_msg');z.style.color='';z.textContent='بتعدّل إعلان محفوظ. غيّر اللي تحبه واضغط حفظ.'}
return [adEdit];
});
