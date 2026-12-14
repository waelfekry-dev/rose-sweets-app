RoseApp.module('admin/trk-stop', function () {

async function trkStop(){var id=TRK.id;try{if(TRK.pi)clearInterval(TRK.pi);TRK.pi=null;if(TRK.nat&&window.Native&&Native.trkStop)Native.trkStop();TRK.nat=0}catch(e){}try{if(TRK.wid!=null)navigator.geolocation.clearWatch(TRK.wid)}catch(e){}try{if(TRK.wl)TRK.wl.release()}catch(e){}TRK.id='';TRK.wid=null;TRK.wl=null;trkUi('');if(id){try{await apiPost({action:'trkstop',token:tok()||stok(),id})}catch(e){}}}
return [trkStop];
});
