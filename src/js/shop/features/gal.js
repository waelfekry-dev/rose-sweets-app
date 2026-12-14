RoseApp.module('shop/gal', function () {

function gal(on,id){if(!on){navDrop('ov');$('ov').className='ov';return}try{$('ov').style.zIndex='90'}catch(e){}const i=byId[id];if(!i||!i.photos.length){$('ov').className='ov';return}if(navSt[navSt.length-1]!=='ov')navPush('ov');$('ov').className='ov show';
$('gal').innerHTML=i.photos.map((p,k)=>`<img src="${esc(p)}" alt="${esc(i.name)} ${k+1}">`).join('');$('gal').dataset.id=i.id;$('gal').scrollLeft=0;galT(i,0)}
return [gal];
});
