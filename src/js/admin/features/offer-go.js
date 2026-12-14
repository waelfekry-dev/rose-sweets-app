RoseApp.module('admin/offer-go', function () {

async function offerGo(){await bioEnable();const o=$('bioOffer');if(bioState()==='on'&&o)o.remove()}
return [offerGo];
});
