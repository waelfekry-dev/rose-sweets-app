RoseApp.module('shop/stg-upd', function () {

async function stgUpd(el){var m=$('stgupd');if(m){m.textContent='بيتحقق...'}try{await refresh()}catch(e){}if(m){m.textContent='اتحدّثت ✓'}try{swToast('اتحدّثت ✓')}catch(e){}}
return [stgUpd];
});
