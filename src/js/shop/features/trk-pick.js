RoseApp.module('shop/trk-pick', function () {

function trkPick(id){var i=$('trk_id'),p=$('trk_ph');if(i)i.value=ref(id);if(p&&!p.value){try{p.value=LS.get('sweets_ph')||''}catch(e){}}trkGo()}
return [trkPick];
});
