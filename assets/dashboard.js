/* يوريدا — التحليلات v2: أوضح — كروت بأيقونات، فترات بأزرار، رسوم ناعمة مع تلميح تفاعلي */
const $=id=>document.getElementById(id);
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
const WAPATH='M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z';
const CHANNELS=[
 {n:'WhatsApp',icon:`<svg viewBox="0 0 24 24" fill="#25D366"><path d="${WAPATH}"/></svg>`},
 {n:'المكالمات الصوتية',icon:`<svg viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`},
 {n:'محادثة الويب',icon:`<svg viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`},
];
$('channels').innerHTML=CHANNELS.map(c=>`<div class="chcard"><span class="cic">${c.icon}</span><span class="cn">${c.n}</span><a class="test" href="#" onclick="toast('نسخة تجريبية — الاختبار الحي بعد ربط القناة');return false;">جرّب الآن</a></div>`).join('')
 +`<div class="chcard addch" onclick="toast('ربط قنوات إضافية (Messenger, Instagram, TikTok…) — قريباً في الديمو')"><span class="plus">+</span><span class="lbl">القنوات</span></div>`;

const IC={
 users:'<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
 uplus:'<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>',
 chat:'<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
 clock:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
 bolt:'<svg viewBox="0 0 24 24"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
};
/* بيانات تجريبية حسب النطاق */
function genData(days,base,vol){
 const arr=[];let v=base;
 for(let i=days-1;i>=0;i--){v=Math.max(0,v+Math.round((Math.random()-0.42)*vol));arr.push({v,d:new Date(Date.now()-i*864e5)});}
 return arr;
}
const RANGES={
 '7':()=>({contacts:genData(7,1240,60),news:genData(7,60,40),totChg:{t:'+2.1%',up:true},newChg:{t:'-9.8%',up:false},stats:[
   {ic:'users',l:'العملاء',n:'1,342',d:'+2.1%',up:true},
   {ic:'uplus',l:'عملاء جدد',n:'84',d:'-9.8%',up:false},
   {ic:'chat',l:'المحادثات',n:'117',d:'+14%',up:true},
   {ic:'clock',l:'زمن الاستجابة',n:'23 د',d:'-0.55%',up:true},
   {ic:'bolt',l:'زمن أول رد',n:'6 د 8 ث',d:'-12.4%',up:true,wide:true}],resp:genData(7,30,8),dur:genData(7,12,4)}),
 '30':()=>({contacts:genData(30,1100,70),news:genData(30,55,35),totChg:{t:'+18%',up:true},newChg:{t:'+22%',up:true},stats:[
   {ic:'users',l:'العملاء',n:'1,342',d:'+18%',up:true},
   {ic:'uplus',l:'عملاء جدد',n:'312',d:'+22%',up:true},
   {ic:'chat',l:'المحادثات',n:'480',d:'+31%',up:true},
   {ic:'clock',l:'زمن الاستجابة',n:'31 د',d:'+4.2%',up:false},
   {ic:'bolt',l:'زمن أول رد',n:'9 د 12 ث',d:'-6.1%',up:true,wide:true}],resp:genData(30,26,7),dur:genData(30,11,3)}),
 '1':()=>({contacts:genData(24,60,18).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true})),news:genData(24,3,4).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true})),totChg:{t:'+9 اليوم',up:true},newChg:{t:'+9 اليوم',up:true},stats:[
   {ic:'users',l:'العملاء',n:'1,342',d:'+9 اليوم',up:true},
   {ic:'uplus',l:'عملاء جدد',n:'9',d:'+2 عن أمس',up:true},
   {ic:'chat',l:'المحادثات',n:'14',d:'+5 عن أمس',up:true},
   {ic:'clock',l:'زمن الاستجابة',n:'11 د',d:'-8%',up:true},
   {ic:'bolt',l:'زمن أول رد',n:'2 د 40 ث',d:'-15%',up:true,wide:true}],resp:genData(24,15,5).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true})),dur:genData(24,6,3).map((p,i)=>({v:p.v,d:new Date(Date.now()-(23-i)*36e5),hour:true}))}),
};
let rangeVal='7', cur=RANGES['7']();
function renderStats(){
 $('stats').innerHTML=cur.stats.map(s=>`<div class="acard${s.wide?' wide':''}">
   <div class="top"><span class="aic">${IC[s.ic]}</span><span class="l">${s.l}</span></div>
   <div class="n">${s.n}</div>
   <div class="drow"><span class="dchip${s.up?'':' down'}">${s.up?'▲':'▼'} ${s.d}</span><span class="dnote">مقارنة بالفترة السابقة</span></div>
 </div>`).join('');
 const tc=$('totChg'),nc=$('newChg');
 tc.textContent=(cur.totChg.up?'▲ ':'▼ ')+cur.totChg.t;tc.className='dchip'+(cur.totChg.up?'':' down');
 nc.textContent=(cur.newChg.up?'▲ ':'▼ ')+cur.newChg.t;nc.className='dchip'+(cur.newChg.up?'':' down');
}
function fmtD(p){
 return p.hour?('الساعة '+p.d.getHours()+':00'):p.d.toLocaleDateString('ar-SA',{weekday:'short',day:'numeric',month:'short'});
}
function drawChart(cv,data,color,hover){
 const ctx=cv.getContext('2d');
 const W=cv.width=cv.offsetWidth*2, H=cv.height=500;
 ctx.clearRect(0,0,W,H);
 const dark=document.body.classList.contains('dark');
 const pad=52,top=26,bot=52,ih=H-top-bot,iw=W-pad*2;
 const max=Math.max(...data.map(p=>p.v),1)*1.15;
 ctx.setLineDash([5,6]);ctx.strokeStyle=dark?'#322a23':'#eae6dc';ctx.lineWidth=1;
 ctx.font='19px Tahoma';ctx.textAlign='right';
 for(let i=0;i<=4;i++){const y=top+ih*i/4;ctx.beginPath();ctx.moveTo(pad,y);ctx.lineTo(W-pad,y);ctx.stroke();
  ctx.fillStyle=dark?'#8a8177':'#9aa097';
  ctx.fillText(Math.round(max*(1-i/4)).toLocaleString('en'),pad-10,y+6);}
 ctx.setLineDash([]);
 ctx.fillStyle=dark?'#8a8177':'#9aa097';ctx.textAlign='center';ctx.font='17px Tahoma';
 const step=Math.ceil(data.length/6);
 data.forEach((p,i)=>{if(i%step)return;const x=pad+iw*i/(data.length-1);
  ctx.fillText(p.hour?p.d.getHours()+':00':p.d.toLocaleDateString('ar-SA',{day:'numeric',month:'numeric'}),x,H-22);});
 const pts=data.map((p,i)=>({x:pad+iw*i/(data.length-1),y:top+ih*(1-p.v/max)}));
 // منحنى ناعم
 function path(p){ctx.beginPath();ctx.moveTo(p[0].x,p[0].y);
  for(let i=1;i<p.length;i++){const mx=(p[i-1].x+p[i].x)/2;ctx.bezierCurveTo(mx,p[i-1].y,mx,p[i].y,p[i].x,p[i].y);}}
 // تعبئة متدرجة
 path(pts);ctx.lineTo(pts[pts.length-1].x,top+ih);ctx.lineTo(pts[0].x,top+ih);ctx.closePath();
 const g=ctx.createLinearGradient(0,top,0,top+ih);g.addColorStop(0,color+'4d');g.addColorStop(1,color+'00');
 ctx.fillStyle=g;ctx.fill();
 // الخط
 path(pts);ctx.strokeStyle=color;ctx.lineWidth=4.5;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke();
 // النقاط
 pts.forEach((p,i)=>{const hl=hover===i;ctx.beginPath();ctx.arc(p.x,p.y,hl?8:4.5,0,7);ctx.fillStyle=hl?color:color;ctx.fill();
  ctx.beginPath();ctx.arc(p.x,p.y,hl?3.5:2,0,7);ctx.fillStyle=dark?'#1e1815':'#fff';ctx.fill();});
 // خط التحويم
 if(hover!=null&&hover>=0){const p=pts[hover];
  ctx.setLineDash([4,5]);ctx.strokeStyle=dark?'#6b6258':'#b9b4a9';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(p.x,top);ctx.lineTo(p.x,top+ih);ctx.stroke();ctx.setLineDash([]);}
 cv._pts=pts;
}
function accent(){return getComputedStyle(document.body).getPropertyValue('--accent').trim()||'#1b6b58';}
function renderCharts(){const c=accent();drawChart($('chTotal'),cur.contacts,c);drawChart($('chNew'),cur.news,'#2e8a70');if(cur.resp)drawChart($('chResp'),cur.resp,'#7c5cbf');if(cur.dur)drawChart($('chDur'),cur.dur,'#b91c1c');}
const ADMINS=[['سارة','1,240','86','4 د 10 ث','2 د 5 ث','12'],['فهد','980','71','6 د 20 ث','3 د 44 ث','9'],['بوت يوريدا','3,410','210','0 د 8 ث','0 د 2 ث','34']];
document.querySelector('#adminsT tbody').innerHTML=ADMINS.map(r=>`<tr>${r.map((c,i)=>`<td${i===0?' style="font-weight:700"':''}>${c}</td>`).join('')}</tr>`).join('');
function bindHover(cv,tip,data,color){
 cv.onmousemove=e=>{
  const r=cv.getBoundingClientRect();
  const x=(e.clientX-r.left)*(cv.width/r.width);
  const pts=cv._pts||[];let best=-1,bd=1e9;
  pts.forEach((p,i)=>{const d=Math.abs(p.x-x);if(d<bd){bd=d;best=i;}});
  if(best<0)return;
  drawChart(cv,data,color,best);
  tip.style.display='block';
  tip.innerHTML=data[best].v.toLocaleString('en')+'<small>'+fmtD(data[best])+'</small>';
  const rx=pts[best].x/(cv.width/r.width), ry=pts[best].y/(cv.height/r.height);
  tip.style.left=Math.min(Math.max(rx,50),r.width-50)+'px';
  tip.style.top=(ry+18)+'px';
 };
 cv.onmouseleave=()=>{tip.style.display='none';drawChart(cv,data,color);};
}
function bindHovers(){const c=accent();
 bindHover($('chTotal'),$('tipTotal'),cur.contacts,c);
 bindHover($('chNew'),$('tipNew'),cur.news,'#2e8a70');
 if(cur.resp)bindHover($('chResp'),$('tipResp'),cur.resp,'#7c5cbf');
 if(cur.dur)bindHover($('chDur'),$('tipDur'),cur.dur,'#b91c1c');}
$('range').querySelectorAll('button').forEach(b=>b.onclick=()=>{
 $('range').querySelectorAll('button').forEach(x=>x.classList.remove('on'));
 b.classList.add('on');rangeVal=b.dataset.v;
 cur=RANGES[rangeVal]();renderStats();renderCharts();bindHovers();
});
$('refreshbtn').onclick=()=>{const b=$('refreshbtn');b.classList.add('spin');setTimeout(()=>b.classList.remove('spin'),480);
 cur=RANGES[rangeVal]();renderStats();renderCharts();bindHovers();toast('حُدّثت البيانات');};
document.querySelectorAll('.dl').forEach(d=>d.onclick=()=>toast('تنزيل تقرير CSV — قريباً في الديمو'));
renderStats();
requestAnimationFrame(()=>{renderCharts();bindHovers();});
window.addEventListener('resize',()=>{renderCharts();});
new MutationObserver(()=>renderCharts()).observe(document.body,{attributes:true,attributeFilter:['class']});
