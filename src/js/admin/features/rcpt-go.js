RoseApp.module('admin/rcpt-go', function () {

function rcptGo(id){const st=settGet();if(st.prev===false){rcptOpen(id);setTimeout(()=>{rcPrint()},400)}else rcptOpen(id)}
return [rcptGo];
});
