/* يوريدا — الرسائل الجماعية (بنية كرزون: جدول حالات + إرسال بمحاكاة تقدّم حقيقية) */
const WA='<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
let campaigns=[
 {name:'عرض السطحة الأسبوعي',status:'sent',aud:8,sent:8,del:7,seen:6,clicked:2},
 {name:'تذكير بموعد الصيانة',status:'sent',aud:5,sent:5,del:5,seen:3,clicked:1},
 {name:'تعريف بالخدمة الجديدة',status:'sent',aud:8,sent:8,del:6,seen:5,clicked:0},
 {name:'رسالة ترحيب للعملاء الجدد',status:'pend',aud:8,prog:35,sent:3,del:2,seen:0,clicked:0},
];
function pct(a,b){return a?Math.round(b/a*100)+'%':'----';}
function render(){
 $('rows').innerHTML=campaigns.map((c,i)=>`<tr>
  <td><div class="bcname"><span class="wai">${WA}</span>${esc(c.name)}</div></td>
  <td>${c.status==='sent'
    ?`<span class="stat-chip sent">✓ مُرسلة</span>`
    :`<span class="stat-chip pend">قيد الإرسال <span class="num">${c.prog}%</span></span><div class="prog"><i style="width:${c.prog}%"></i></div>`}</td>
  <td><span class="num">${c.aud}</span></td>
  <td><span class="num">${c.sent}</span></td>
  <td><span class="num">${c.del}</span> <span class="dimc">${pct(c.sent,c.del)}</span></td>
  <td><span class="num">${c.seen}</span> <span class="dimc">${pct(c.del,c.seen)}</span></td>
  <td><span class="num">${c.clicked}</span> <span class="dimc">${pct(c.seen,c.clicked)}</span></td>
 </tr>`).join('');
 $('total').textContent=`الإجمالي ${campaigns.length} حملة (تجريبي)`;
}
/* محاكاة تقدّم الإرسال للحملات قيد الإرسال */
function tick(){
 let changed=false;
 campaigns.forEach(c=>{
  if(c.status!=='pend')return;
  changed=true;
  c.prog=Math.min(100,c.prog+Math.floor(8+Math.random()*14));
  c.sent=Math.max(c.sent,Math.round(c.aud*c.prog/100));
  c.del=Math.max(c.del,Math.round(c.sent*0.9));
  c.seen=Math.max(c.seen,Math.round(c.del*0.6*(c.prog/100)));
  c.clicked=Math.max(c.clicked,Math.round(c.seen*0.3*(c.prog/100)));
  if(c.prog>=100){c.status='sent';c.sent=c.aud;c.del=Math.round(c.aud*0.95);c.seen=Math.round(c.del*0.8);c.clicked=Math.round(c.seen*0.35);toast(`اكتمل إرسال «${c.name}»`);}
 });
 if(changed)render();
}
setInterval(tick,1400);
$('sendbtn').onclick=()=>{$('cmodal').classList.add('open');$('bn').focus();};
$('cmcancel').onclick=()=>$('cmodal').classList.remove('open');
$('cmok').onclick=()=>{
 const n=$('bn').value.trim()||'حملة بدون اسم';
 const audTxt=$('ba').value;const aud=audTxt.includes('(')?+audTxt.match(/\((\d+)\)/)[1]:(audTxt.includes('VIP')?1:audTxt.includes('بلاغ')?2:3);
 campaigns.unshift({name:n+' — '+$('bt').value,status:'pend',aud,prog:4,sent:0,del:0,seen:0,clicked:0});
 $('cmodal').classList.remove('open');$('bn').value='';
 toast('بدأ إرسال «'+n+'» — تابع التقدم لحظياً');render();
};
render();
