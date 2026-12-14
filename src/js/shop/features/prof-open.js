RoseApp.module('shop/prof-open', function () {

function profOpen(){try{navOpenPage('prof')}catch(e){}try{page('prof')}catch(e){}
 var B=$('profb');if(!B)return;
 var ph='';try{ph=String(LS.get('sweets_ph')||'')}catch(e){}
 var tk='';try{tk=String(AUTH.tok()||'')}catch(e){}
 var nm='عميل روز';var ini='ر';
 var h='<div style="font-size:24px;font-weight:800;color:#1f5fa9;text-align:right;margin:14px 16px 10px">حسابك!</div>';
 h+='<div style="background:#fff;border-radius:16px;margin:0 12px 14px;padding:14px 16px;display:flex;align-items:center;gap:12px;box-shadow:0 1px 6px rgba(0,0,0,.06)">'
  +'<div style="flex:1;text-align:right"><div style="font-weight:800;font-size:17px;color:#22303c">'+esc(nm)+'</div>'
  +'<div style="color:#8b98a5;font-size:14px;margin-top:3px">'+(ph?esc(ph):'مش مسجل رقم')+'</div></div>'
  +'<div style="<div style="position:relative;width:62px;height:62px;flex:none"><div id="profav" onclick="avaPick()" style="width:62px;height:62px;border-radius:50%;background:#1f5fa9;display:flex;align-items:center;justify-content:center;overflow:hidden;cursor:pointer">'+avaInner()+'</div><span onclick="avaPick()" style="position:absolute;bottom:-2px;left:-2px;width:22px;height:22px;border-radius:50%;background:#B0285A;border:2px solid #fff;display:flex;align-items:center;justify-content:center;cursor:pointer"><svg width="12" height="12" viewBox="0 0 24 24" fill="#fff"><path d="M9 3 7.2 5H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3.2L15 3H9Zm3 5.5A5.5 5.5 0 1 1 6.5 14 5.5 5.5 0 0 1 12 8.5Zm0 2A3.5 3.5 0 1 0 15.5 14 3.5 3.5 0 0 0 12 10.5Z"/></svg></span></div></div>';
 h+=profCard([profRow('&#128100;','تحديث بياناتي','myinfoOpen()'),profRow('&#128274;','تغيير كلمة المرور','chpwOpen()')]);
 h+=profCard([profRow('&#128172;','شارك برأيك','fbkOpen()')]);
 h+=profCard([profRow('&#9881;','إعداداتي','csetOpen()'),profRow('&#128260;','تحديث البيانات','dataSync(this)')]);
 h+=profCard([profRow('&#128203;','آخر الطلبات','mineOpen()'),profRow('&#128230;','تتبع طلب','trkOpen()')]);
 if(!tk)h+='<div style="margin:0 12px 14px"><button class="btn" onclick="acctOpen()">سجّل دخولك عشان تشوف بياناتك</button></div>';
 B.innerHTML=h.replace("'DATA'","'acctOpen()'").replace("'PW'","'acctOpen()'").replace("'SET'","'setgOpen()'").replace("'ORD'","'mineOpen()'").replace("'TRK'","'trkOpen()'")}
return [profOpen];
});
