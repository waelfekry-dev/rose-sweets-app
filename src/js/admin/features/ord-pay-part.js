RoseApp.module('admin/ord-pay-part', function () {

function ordPayPart(id){const el=$('pa_'+id),v=el?Number(el.value):0;if(!v||v<=0){$('ordmsg').textContent='اكتب المبلغ المدفوع الأول';return}ordPay(id,'part',v)}
return [ordPayPart];
});
