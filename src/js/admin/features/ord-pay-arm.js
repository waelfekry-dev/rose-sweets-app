RoseApp.module('admin/ord-pay-arm', function () {

function ordPayArm(id,btn){const d=document.createElement('span');d.innerHTML=`<input type="number" min="0" step="any" id="pa_${esc(id)}" placeholder="المبلغ" style="width:90px;display:inline-block;margin:0 4px;padding:6px"> <button onclick="ordPayPart('${esc(id)}')">تأكيد</button>`;btn.replaceWith(d)}
return [ordPayArm];
});
