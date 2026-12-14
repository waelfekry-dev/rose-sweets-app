RoseApp.module('admin/cust-copy', function () {

function nmShow(n){n=String(n||'').replace(/\s+/g,' ').trim();var digs=(n.match(/\d|[٠-٩]/g)||[]).length,let2=(n.match(/[A-Za-z\u0621-\u064A]/g)||[]).length;if(let2<2||digs>=5)return 'بدون اسم';return n}

async function custCopy(){const cs=window._custs||[];const t='الاسم\tالتليفون\tعدد الطلبات\tآخر طلب\n'+cs.map(c=>nmShow(c.name)+'\t'+c.phone+'\t'+c.n+'\t'+new Date(c.last).toLocaleDateString('ar-EG-u-nu-latn')).join('\n');try{await navigator.clipboard.writeText(t)}catch(e){const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove()}const b=$('stbox');if(b){const n=document.createElement('div');n.className='strow';n.innerHTML='<span>اتنسخت القائمة ✓</span>';b.appendChild(n)}}
return [nmShow, custCopy];
});
