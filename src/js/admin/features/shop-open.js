RoseApp.module('admin/shop-open', function () {

async function shopOpen(){const m=$('shop_msg');if(m)m.textContent='';const t=SHOP.apiUrl?await apiGet():null;const s=t&&shopFrom(t);if(s){$('shop_name').value=s.name||'';$('shop_wa').value=s.whatsapp||''}}

function shopFrom(t){try{const j=JSON.parse(t),s=j&&j.shop;return(s&&typeof s==='object')?s:null}catch(e){return null}}
return [shopOpen, shopFrom];
});
