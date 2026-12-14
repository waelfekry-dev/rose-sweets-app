RoseApp.module('admin/pay-open', function () {

async function payOpen(){const m=$('pay_msg');if(m)m.textContent='';await payLoad();const p=PAYINFO||{};$('pay_vf').value=p.vf||'';$('pay_link').value=p.link||'';$('pay_qrv').innerHTML=p.qr?`<img class="rqr" src="${esc(p.qr)}" style="width:110px;height:110px">`:'';$('pay_now_on').checked=p.pnow!==false;$('pay_cod_on').checked=p.pcod!==false}
return [payOpen];
});
