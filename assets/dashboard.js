/* يوريدا — التحليلات (محتوى كرزون: قنوات + مؤشرات + رسوم بيانية) */
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
const WAPATH='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
const CHANNELS=[
 {n:'WhatsApp',icon:`<svg viewBox="0 0 24 24" fill="#25D366"><path d="${WAPATH}"/></svg>`},
 {n:'المكالمات الصوتية',icon:`<svg viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`},
 {n:'محادثة الويب',icon:`<svg viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`},
];
$('channels').innerHTML=CHANNELS.map(c=>`<div class="chcard"><span class="cic">${c.icon}</span><span class="cn">${c.n}</span><a class="test" href="#" onclick="toast('نسخة تجريبية — الاختبار الحي بعد ربط القناة');return false;">جرّب الآن</a></div>`).join('')
 +`<div class="chcard addch" onclick="toast('ربط قنوات إضافية (Messenger, Instagram, TikTok…) — قريباً في الديمو')"><span class="plus">+</span><span class="lbl">القنوات</span></div>`;
/* بيانات تجريبية حسب النطاق */
function genData(days,base,vol){
 const arr=[];let v=base;
 for(let i=days-1;i>=0;i--){v=Math.max(0,v+Math.round((Math.random()-0.42)*vol));arr.push({v,d:new Date(Date.now()-i*864e5)});}
 return arr;
}
const RANGES={
 '7':()=>({contacts:genData(7,1240,60),news:genData(7,60,40),stats:[
   {l:'العملاء',n:'1,342',d:'+2.1%',up:true},
   {l:'عملاء جدد',n:'84',d:'-9.8%',up:false},
   {l:'المحادثات',n:'117',d:'+14%',up:true},
   {l:'زمن الاستجابة',n:'23د',d:'-0.55%',up:true},
   {l:'زمن أول رد',n:'6د 8س',d:'-12.4%',up:true,wide:true}]}),
 '30':()=>({contacts:genData(30,1100,70),news:genData(30,55,35),stats:[
   {l:'العملاء',n:'1,342',d:'+18%',up:true},
   {l:'عملاء جدد',n:'312',d:'+22%',up:true},
   {l:'المحادثات',n:'480',d:'+31%',up:true},
   {l:'زمن الاستجابة',n:'31د',d:'+4.2%',up:false},
   {l:'زمن أول رد',n:'9س 12د',d:'-6.1%',up:true,wide:true}]}),
 '1':()=>({contacts:genData(24,60,18).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true})),news:genData(24,3,4).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true})),stats:[
   {l:'العملاء',n:'1,342',d:'+9 اليوم',up:true},
   {l:'عملاء جدد',n:'9',d:'+2 عن أمس',up:true},
   {l:'المحادثات',n:'14',d:'+5 عن أمس',up:true},
   {l:'زمن الاستجابة',n:'11د',d:'-8%',up:true},
   {l:'زمن أول رد',n:'2س 40د',d:'-15%',up:true,wide:true}]}),
};
let cur=RANGES['7']();
function renderStats(){
 $('stats').innerHTML=cur.stats.map(s=>`<div class="acard${s.wide?' wide':''}"><div class="l">${s.l}</div><div class="n">${s.n}</div><div class="d ${s.up?'up':'down'}">${s.up?'▲':'▼'} ${s.d}</div></div>`).join('');
}
function drawChart(cv,data,color){
 const ctx=cv.getContext('2d');
 const W=cv.width=cv.offsetWidth*2, H=cv.height=440;
 ctx.clearRect(0,0,W,H);
 const dark=document.body.classList.contains('dark');
 const pad=46, ih=H-70, iw=W-pad*2;
 const max=Math.max(...data.map(p=>p.v),1)*1.15;
 ctx.strokeStyle=dark?'#2e2620':'#efece4';ctx.lineWidth=1;
 for(let i=0;i<=4;i++){const y=20+ih*i/4;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();
  ctx.fillStyle=dark?'#7d746a':'#abafa9';ctx.font='19px Tahoma';ctx.textAlign='right';
  ctx.fillText(Math.round(max*(1-i/4)),pad-8,y+6);}
 ctx.fillStyle=dark?'#7d746a':'#abafa9';ctx.textAlign='center';ctx.font='17px Tahoma';
 const step=Math.ceil(data.length/6);
 data.forEach((p,i)=>{if(i%step)return;const x=pad+iw*i/(data.length-1);
  ctx.fillText(p.hour?p.d.getHours()+':00':p.d.toLocaleDateString('ar-SA',{day:'numeric',month:'numeric'}),x,H-24);});
 const pts=data.map((p,i)=>({x:pad+iw*i/(data.length-1),y:20+ih*(1-p.v/max)}));
 ctx.beginPath();ctx.moveTo(pts[0].x,20+ih);pts.forEach(p=>ctx.lineTo(p.x,p.y));ctx.lineTo(pts[pts.length-1].x,20+ih);ctx.closePath();
 const g=ctx.createLinearGradient(0,20,0,20+ih);g.addColorStop(0,color+'55');g.addColorStop(1,color+'00');
 ctx.fillStyle=g;ctx.fill();
 ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
 ctx.strokeStyle=color;ctx.lineWidth=4;ctx.lineJoin='round';ctx.stroke();
 pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,5,0,7);ctx.fillStyle=color;ctx.fill();ctx.beginPath();ctx.arc(p.x,p.y,2.5,0,7);ctx.fillStyle=dark?'#1e1815':'#fff';ctx.fill();});
}
function accent(){return getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#1b6b58';}
function renderCharts(){const c=accent();drawChart($('chTotal'),cur.contacts,c);drawChart($('chNew'),cur.news,'#2e8a70');}
$('range').onchange=e=>{cur=RANGES[e.target.value]();renderStats();renderCharts();};
$('refreshbtn').onclick=()=>{const b=$('refreshbtn');b.classList.add('spin');setTimeout(()=>b.classList.remove('spin'),450);cur=RANGES[$('range').value]();renderStats();renderCharts();toast('حُدّثت البيانات');};
document.querySelectorAll('.dl').forEach(d=>d.onclick=()=>toast('تنزيل تقرير CSV — قريباً في الديمو'));
renderStats();
requestAnimationFrame(renderCharts);
window.addEventListener('resize',renderCharts);
new MutationObserver(renderCharts).observe(document.body,{attributes:true,attributeFilter:['class']});
