RoseApp.module('admin/bio-disable', function () {

async function bioDisable(){await bioCall('bioOff');if(tok()&&!LS.get('sweets_tok'))LS.set('sweets_tok',tok());bioRender()}
return [bioDisable];
});
