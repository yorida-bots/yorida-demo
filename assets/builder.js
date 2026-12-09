/* يوريدا — باني الفلو (عرض تجريبي تفاعلي، يحفظ محلياً في المتصفح) */
const TYPES={
 start:{n:'بداية الفلو',i:'⚡',c:'#7c5cbf',d:'المحفز الذي يشغّل الفلو'},
 msg:{n:'رسالة نصية',i:'💬',c:'#1b6b58',d:'نص مع متغيرات مثل {{order_no}}'},
 image:{n:'صورة',i:'🖼',c:'#0ea5e9',d:'JPEG/PNG حتى 5MB مع تعليق'},
 video:{n:'فيديو',i:'🎬',c:'#f43f5e',d:'MP4 حتى 16MB مع تعليق'},
 doc:{n:'مستند',i:'📎',c:'#78716c',d:'PDF وملفات حتى 100MB مع تعليق'},
 buttons:{n:'أزرار رد سريع',i:'🔘',c:'#2563eb',d:'حتى 3 أزرار'},
 list:{n:'قائمة واتساب',i:'📋',c:'#0891b2',d:'حتى 10 خيارات'},
 question:{n:'سؤال وحفظ',i:'❓',c:'#d97706',d:'يسأل ويحفظ الجواب في حقل'},
 condition:{n:'شرط',i:'🔀',c:'#dc2626',d:'تفرع نعم / لا حسب حقل'},
 api:{n:'طلب خارجي',i:'🔗',c:'#6d28d9',d:'يربط نظامك: إنشاء طلب، جلب حالة…'},
 delay:{n:'تأخير',i:'⏱',c:'#64748b',d:'ينتظر قبل الخطوة التالية'},
 template:{n:'قالب معتمد',i:'📄',c:'#0d9488',d:'قالب واتساب معتمد من ميتا'},
 assign:{n:'تحويل لموظف',i:'👤',c:'#be185d',d:'يحوّل المحادثة من البوت للفريق'},
 startflow:{n:'تشغيل فلو آخر',i:'🔁',c:'#7c3aed',d:'ينقل العميل لفلو آخر ويكمل هناك'},
 tag:{n:'وسم',i:'🏷',c:'#0891b2',d:'إضافة أو إزالة وسم من العميل'},
 setfield:{n:'تعيين حقل',i:'✏️',c:'#0f766e',d:'يخزّن قيمة في حقل مخصص'},
 notify:{n:'إشعار الفريق',i:'🔔',c:'#e11d48',d:'تنبيه داخلي للأدمن لحظة الوصول لهنا'},
 followup:{n:'متابعة تلقائية',i:'📨',c:'#b45309',d:'رسالة متابعة إذا لم يرد العميل'},
 split:{n:'توزيع تجريبي',i:'⚖️',c:'#475569',d:'يوزّع العملاء عشوائياً بين مسارات A/B'},
 note:{n:'ملاحظة',i:'🗒',c:'#57534e',d:'ملاحظة على اللوحة لا تُرسل للعميل'},
 sheets:{n:'Google Sheets',i:'📊',c:'#15803d',d:'إضافة أو قراءة صف في جدول Google'},
 email:{n:'إرسال بريد',i:'✉️',c:'#b91c1c',d:'بريد عبر Gmail يدعم المتغيرات'},
 end:{n:'نهاية الفلو',i:'🏁',c:'#334155',d:'إغلاق المحادثة مع البوت'}
};
const SAMPLE={
 name:'حجز سطحة الرياض',
 nodes:[
  {id:'n1',type:'start',x:3300,y:380,d:{trigger:'كلمة «سطحة» أو أول رسالة'}},
  {id:'n2',type:'msg',x:2990,y:380,d:{body:'أهلاً بك في سطحة الرياض 🚗 كيف نقدر نخدمك اليوم؟'}},
  {id:'n2b',type:'image',x:2680,y:380,d:{src:'صورة أسطول السطحات',caption:'أسطولنا جاهز لخدمتك ٢٤ ساعة ✅'}},
  {id:'n3',type:'list',x:2370,y:380,d:{body:'اختر الخدمة:',options:['سطحة داخل الرياض','سطحة خارج الرياض','استفسار آخر']}},
  {id:'n4',type:'question',x:2060,y:380,d:{body:'في أي حي السيارة الآن؟',field:'district'}},
  {id:'nC',type:'condition',x:1750,y:380,d:{field:'district',op:'يحتوي',value:'الرياض'}},
  {id:'nNo',type:'msg',x:1750,y:650,d:{body:'نعتذر منك، تغطيتنا حالياً داخل الرياض فقط ونوسّع قريباً بإذن الله 🙏'}},
  {id:'nE2',type:'end',x:1440,y:650,d:{}},
  {id:'n5',type:'buttons',x:1440,y:380,d:{body:'ما نوع السيارة؟',options:[{t:'reply',label:'خفيفة (سيدان)'},{t:'reply',label:'متوسطة (SUV)'},{t:'reply',label:'ثقيلة (بيك اب)'}]}},
  {id:'n6',type:'api',x:1130,y:380,d:{method:'POST',url:'https://api.yorida.chat/orders',field:'order_no',note:'ينشئ البلاغ في نظامك ويرجع رقمه'}},
  {id:'n7',type:'msg',x:820,y:380,d:{body:'تم إنشاء بلاغك رقم {{order_no}} ✅ الفني يتواصل معك خلال دقائق.'}},
  {id:'n8',type:'assign',x:510,y:380,d:{team:'فريق المندوبين',note:'عند طلب العميل أو تعذّر الإنشاء'}},
  {id:'n9',type:'end',x:200,y:380,d:{}}
 ],
 edges:[
  {f:'n1',t:'n2'},{f:'n2',t:'n2b'},{f:'n2b',t:'n3'},
  {f:'n3',t:'n4',o:0},{f:'n3',t:'n4',o:1},{f:'n3',t:'n8',o:2},
  {f:'n4',t:'nC'},
  {f:'nC',t:'n5',o:0,label:'نعم'},{f:'nC',t:'nNo',o:1,label:'لا'},
  {f:'nNo',t:'nE2'},
  {f:'n5',t:'n6',o:0},{f:'n5',t:'n6',o:1},{f:'n5',t:'n6',o:2},
  {f:'n6',t:'n7'},{f:'n7',t:'n8'},{f:'n8',t:'n9'}
 ]
};
const LS='yorida-builder-v2';
let flow,sel=null,scale=1,panX=0,panY=0,uidc=0;
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');

function updTrig(){const el=document.querySelector('.trig');if(!el)return;const st=flow.nodes.find(n=>n.type==='start');el.textContent='⚡ المحفز: '+(((st&&st.d&&st.d.trigger)||'حددها من بلوك البداية'));}
function load(){
 const q=new URLSearchParams(location.search);
 if(q.get('new')){
  flow={id:'f'+Date.now(),name:'',published:false,nodes:[{id:'n1',type:'start',x:3300,y:380,d:{trigger:''}}],edges:[]};
  $('fname').value='';$('fname').placeholder='اسم الفلو…';setPub(false);normalize();return;
 }
 const fid=q.get('flow');
 if(fid){try{const s=localStorage.getItem('yorida-flow-'+fid);if(s){flow=JSON.parse(s);$('fname').value=flow.name||'';setPub(!!flow.published);normalize();return;}}catch(e){}}
 try{const s=localStorage.getItem(LS);if(s){flow=JSON.parse(s);$('fname').value=flow.name||'فلو جديد';normalize();return;}}catch(e){}
 flow=JSON.parse(JSON.stringify(SAMPLE));normalize();
}
function setPub(pub){
 flow.published=!!pub;
 $('pubsw').classList.toggle('on',!!pub);
 $('stpub').style.opacity=pub?1:.4;$('stdraft').style.opacity=pub?.4:1;
}
function normalize(){
 flow.nodes.forEach(n=>{
  if(n.type==='buttons')(n.d.options||[]).forEach((o,i)=>{if(typeof o==='string')n.d.options[i]={t:'reply',label:o};});
 });
}
/* قواعد ميتا — تُفحص لحظياً وتظهر تحذيراً على البلوك */
function rulesFor(n){
 const w=[],d=n.d||{};
 const err=m=>w.push({m,lvl:'err'}),info=m=>w.push({m,lvl:'info'});
 const lbl=o=>typeof o==='string'?o:(o.label||'');
 if(n.type==='msg'&&(d.body||'').length>1024)err('جسم الرسالة يتجاوز 1024 حرف — الحد الرسمي من ميتا.');
 if(n.type==='buttons'){
  const opts=d.options||[];
  if(opts.length>3)err('أزرار الرد السريع: 3 كحد أقصى في الرسالة الواحدة (قاعدة ميتا) — انقل الباقي لرسالة قائمة.');
  opts.forEach(o=>{if(lbl(o).length>20)err(`نص الزر «${lbl(o)}» يتجاوز 20 حرفاً.`);});
  if(opts.some(o=>o.t==='phone'))err('زر الاتصال غير مسموح في الرسائل الحرة — ميتا تتيحه فقط داخل قالب معتمد. انقله لبلوك «قالب معتمد».');
  if(opts.some(o=>o.t==='url')&&opts.length>1)err('زر الرابط (CTA) في الرسائل الحرة يُرسل منفرداً في رسالة مستقلة — لا يجتمع مع أزرار أخرى في نفس الرسالة.');
 }
 if(n.type==='list'){
  const opts=d.options||[];
  if(opts.length>10)err('قائمة واتساب: 10 خيارات كحد أقصى (قاعدة ميتا).');
  opts.forEach(o=>{if(lbl(o).length>24)err(`عنوان الخيار «${lbl(o)}» يتجاوز 24 حرفاً.`);});
 }
 if(['image','video','doc'].includes(n.type)&&(d.caption||'').length>1024)err('تعليق الوسائط يتجاوز 1024 حرف.');
 if(n.type==='buttons'||n.type==='list')info('الرسائل التفاعلية (أزرار/قوائم) تُرسل فقط داخل نافذة 24 ساعة من آخر رسالة وصلت من العميل. خارج النافذة: بلوك «قالب معتمد» فقط.');
 if(n.type==='template')info('القوالب المعتمدة هي الوحيدة المسموح بها خارج نافذة 24 ساعة، وتتطلب اعتماد ميتا قبل الاستخدام.');
 if(n.type==='buttons'&&(d.options||[]).some(o=>o.t==='copy'))err('زر «نسخ كود» يعمل فقط داخل قالب OTP معتمد من ميتا — انقله لبلوك «قالب معتمد».');
 if(n.type==='followup'){const a=+(d.after||24)||0,u=d.unit||'ساعة';const hrs=u==='دقيقة'?a/60:u==='يوم'?a*24:a;if(hrs>24)info('المتابعة بعد أكثر من 24 ساعة من آخر رسالة من العميل تتطلب قالباً معتمداً.');}
 if(n.type==='tag'&&!(d.tag||'').trim())err('حدد اسم الوسم.');
 if(n.type==='setfield'&&!(d.field||'').trim())err('حدد الحقل المراد تعيينه.');
 if(n.type==='startflow'&&!(d.flow||'').trim())err('حدد الفلو المستهدف.');
 if(n.type==='sheets'){if(!(d.sheet||'').trim())err('حدد الجدول (رابط Google Sheets).');info('ديمو: البلوك لا يلمس أي جدول فعلي — التوصيل الحقيقي يُربط لاحقاً بحساب Google المربوط بيوريدا.');}
 if(n.type==='email'){if(!(d.to||'').trim())err('حدد المستلم (بريد ثابت أو {{حقل}}).');info('ديمو: لا يُرسل بريد حقيقي — الإرسال الفعلي يُفعّل لاحقاً عبر Gmail المربوط.');}
 return w;
}
function save(){
 flow.name=$('fname').value.trim()||'فلو بدون اسم';
 $('fname').value=flow.name;
 if(flow.id&&String(flow.id).startsWith('f')){
  try{
   localStorage.setItem('yorida-flow-'+flow.id,JSON.stringify(flow));
   const ix=JSON.parse(localStorage.getItem('yorida-flows')||'[]');
   const meta={id:flow.id,name:flow.name,published:!!flow.published,blocks:flow.nodes.length,updated:Date.now()};
   const i=ix.findIndex(x=>x.id===flow.id);if(i>=0)ix[i]=meta;else ix.unshift(meta);
   localStorage.setItem('yorida-flows',JSON.stringify(ix));
  }catch(e){}
  toast('تم الحفظ ✓ — يظهر في صفحة الفلوهات');
 }else{
  try{localStorage.setItem(LS,JSON.stringify(flow));}catch(e){}
  toast('تم الحفظ ✓');
 }
}
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
function nid(){return 'n'+(++uidc)+Date.now().toString(36);}

/* منافذ الخروج لكل بلوك */
function outlets(n){
 if(n.type==='condition')return[{o:0,label:'نعم'},{o:1,label:'لا'}];
 if(n.type==='api')return[{o:0,label:'نجاح'},{o:1,label:'فشل'}];
 if(n.type==='split')return(n.d.options||[]).map((op,i)=>({o:i,label:op}));
 if(n.type==='note')return[];
 if(n.type==='buttons')return(n.d.options||[]).map((op,i)=>({o:i,label:op.label||op}));
 if(n.type==='list')return(n.d.options||[]).map((op,i)=>({o:i,label:op.label||op}));
 if(n.type==='end')return[];
 return[{o:null,label:''}];
}
function nodeEl(n){return document.querySelector(`.node[data-id="${n.id}"]`);}
function portPos(n,o){
 const el=nodeEl(n);if(!el)return{x:n.x,y:n.y+40};
 const outs=outlets(n);
 if(!outs.length)return{x:n.x,y:n.y+el.offsetHeight/2};
 if(outs.length<=1)return{x:n.x,y:n.y+el.offsetHeight/2};
 const chip=el.querySelector(`.opt[data-o="${o}"]`);
 if(chip){const ny=n.y+chip.offsetTop+chip.offsetHeight/2;return{x:n.x,y:ny};}
 return{x:n.x,y:n.y+el.offsetHeight/2};
}
function inPos(n){const el=nodeEl(n);return{x:n.x+(el?el.offsetWidth:230),y:n.y+(el?el.offsetHeight/2:40)};}

function preview(n){
 const d=n.d||{};
 switch(n.type){
  case 'start':return `<span class="dim">المحفز:</span> ${esc(d.trigger||'')}`;
  case 'msg':return `<div class="bub2">${esc(d.body||'')||'<span class="dim">رسالة فارغة</span>'}</div>`;
  case 'image':return `🖼 ${esc(d.src||'صورة')}<div class="dim">${esc(d.caption||'')}</div>`;
  case 'video':return `🎬 ${esc(d.src||'فيديو')}<div class="dim">${esc(d.caption||'')}</div>`;
  case 'doc':return `📎 ${esc(d.src||'مستند')}<div class="dim">${esc(d.caption||'')}</div>`;
  case 'buttons':case 'list':return `<div class="bub2">${esc(d.body||'')}</div><span class="dim">${(d.options||[]).length} خيارات — كل خيار مسار</span>`;
  case 'question':return `${esc(d.body||'')}<div class="dim">يُحفظ في: {{${esc(d.field||'')}}}</div>`;
  case 'condition':{
   const ct=d.ctype||'custom';
   if(ct==='h24')return '<span class="dim">تفاعل العميل خلال آخر 24 ساعة؟</span>';
   if(ct==='unreplied')return '<span class="dim">العميل لم يرد؟</span>';
   if(ct==='hours')return '<span class="dim">ضمن ساعات العمل؟</span>';
   if(ct==='hastag')return `<span class="dim">لديه وسم:</span> ${esc(d.value||'—')}`;
   if(ct==='lastinput')return `<span class="dim">آخر إدخال</span> ${esc(d.op||'يساوي')} «${esc(d.value||'')}»`;
   return `<span class="dim">إذا</span> {{${esc(d.field||'')}}} ${esc(d.op||'')} «${esc(d.value||'')}»`;
  }
  case 'api':return `${esc(d.method||'GET')} <span class="dim" style="direction:ltr;display:inline-block">${esc(d.url||'')}</span><div class="dim">${esc(d.note||'')} → {{${esc(d.field||'')}}}</div>`;
  case 'delay':return `انتظار ${esc(d.secs||'10')} ${esc(d.unit||'ثانية')}`;
  case 'template':return `قالب: ${esc(d.name||'')}${d.vars?`<div class="dim">متغيرات: ${(d.vars||'').split('\n').filter(Boolean).length}</div>`:''}`;
  case 'assign':return `إلى: ${esc(d.team||'الفريق')}<div class="dim">${esc(d.note||'')}</div>`;
  case 'startflow':return `🔁 ينقل العميل إلى: ${esc(d.flow||'—')}`;
  case 'tag':return `${esc(d.mode||'إضافة')} وسم «${esc(d.tag||'—')}»`;
  case 'setfield':return `{{${esc(d.field||'؟')}}} = ${esc(d.value||'—')}`;
  case 'notify':return `🔔 ${esc(d.note||'إشعار للفريق')}`;
  case 'followup':return `إذا لم يرد خلال ${esc(d.after||'24')} ${esc(d.unit||'ساعة')}:<div>${esc(d.body||'')}</div>`;
  case 'split':return `<span class="dim">يوزّع العملاء عشوائياً بين ${(d.options||[]).length} مسارات</span>`;
  case 'note':return `<span class="dim">🗒 ${esc(d.text||'')}</span>`;
  case 'sheets':return `📊 ${esc(d.mode||'إضافة صف')} — ${esc(d.sheet||'جدول غير محدد')}<div class="dim">${(d.map||'').split('\n').filter(Boolean).length} أعمدة مربوطة</div>`;
  case 'email':return `✉️ إلى: ${esc(d.to||'—')}<div class="dim">${esc(d.subject||'')}</div>`;
  case 'end':return '<span class="dim">تنتهي المحادثة مع البوت هنا</span>';
  default:return '';
 }
}

function render(){
 updTrig();
 const cv=$('canvas');
 cv.querySelectorAll('.node').forEach(e=>e.remove());
 flow.nodes.forEach(n=>{
  const T=TYPES[n.type];
  const el=document.createElement('div');
  el.className='node'+(sel===n.id?' sel':'');
  el.dataset.id=n.id;
  el.style.left=n.x+'px';el.style.top=n.y+'px';
  let opts='';
  if(n.type==='buttons')opts=(n.d.options||[]).map((op,i)=>{const ic=op.t==='url'?' 🔗':op.t==='phone'?' 📞':'';return `<div class="opt" data-o="${i}"><span class="odot"></span>${esc(op.label||'')}${ic}</div>`;}).join('');
  if(n.type==='list')opts=(n.d.options||[]).map((op,i)=>`<div class="opt" data-o="${i}"><span class="odot"></span>${esc(op)}</div>`).join('');
  if(n.type==='condition')opts=`<div class="opt" data-o="0"><span class="odot" style="background:#2e8a70"></span>نعم</div><div class="opt" data-o="1"><span class="odot" style="background:#dc2626"></span>لا</div>`;
  if(n.type==='api')opts=`<div class="opt" data-o="0"><span class="odot" style="background:#2e8a70"></span>نجاح</div><div class="opt" data-o="1"><span class="odot" style="background:#dc2626"></span>فشل</div>`;
  if(n.type==='split')opts=(n.d.options||[]).map((op,i)=>`<div class="opt" data-o="${i}"><span class="odot" style="background:#94a3b8"></span>${esc(op)}</div>`).join('');
  const wErr=rulesFor(n).filter(r=>r.lvl==='err');
  if(wErr.length)el.classList.add('warn');
  el.innerHTML=`<div class="nhead"><span class="ni" style="background:${T.c}">${T.i}</span><span class="nt">${T.n}</span>${wErr.length?`<span class="wbadge" title="${esc(wErr.map(x=>x.m).join(' / '))}">⚠${wErr.length}</span>`:''}<button class="ndel" title="حذف البلوك">✕</button></div><div class="nbody">${preview(n)}${opts}</div>`;
  if(n.type!=='start'&&n.type!=='note'){const p=document.createElement('div');p.className='port in';el.appendChild(p);}
  if(n.type!=='end'&&n.type!=='note'){const p=document.createElement('div');p.className='port out';p.dataset.id=n.id;el.appendChild(p);}
  el.querySelector('.ndel').onclick=ev=>{ev.stopPropagation();delNode(n.id);};
  el.addEventListener('pointerdown',ev=>startNodeDrag(ev,n,el));
  el.addEventListener('click',ev=>{if(!el._moved){sel=n.id;render();openEdit(n);}});
  cv.appendChild(el);
 });
 drawEdges();
 updateMinimap();
}
function updateMinimap(){
 const mm=$('minimap');if(!mm||!flow)return;
 mm.querySelectorAll('.mn,.mview').forEach(e=>e.remove());
 if(!flow.nodes.length)return;
 const xs=flow.nodes.map(n=>n.x),ys=flow.nodes.map(n=>n.y);
 const x0=Math.min(...xs)-100,y0=Math.min(...ys)-100,x1=Math.max(...xs)+330,y1=Math.max(...ys)+230;
 const mscale=Math.min(150/(x1-x0),100/(y1-y0));
 flow.nodes.forEach(n=>{const b=document.createElement('div');b.className='mn';b.style.left=(n.x-x0)*mscale+'px';b.style.top=(n.y-y0)*mscale+'px';b.style.width=Math.max(6,230*mscale)+'px';b.style.height=Math.max(4,90*mscale)+'px';mm.appendChild(b);});
 const cwr=$('cwrap').getBoundingClientRect();
 const v=document.createElement('div');v.className='mview';
 v.style.left=((0-panX)/scale-x0)*mscale+'px';v.style.top=((0-panY)/scale-y0)*mscale+'px';
 v.style.width=cwr.width/scale*mscale+'px';v.style.height=cwr.height/scale*mscale+'px';
 mm.appendChild(v);
 mm._map={x0,y0,s:mscale};
}
function drawEdges(temp){
 const svg=$('edges');
 svg.innerHTML=`<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--faint)"></path></marker><marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#2e8a70"></path></marker><marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="#dc2626"></path></marker></defs>`;
 flow.edges.forEach(e=>{
  const a=flow.nodes.find(x=>x.id===e.f),b=flow.nodes.find(x=>x.id===e.t);
  if(!a||!b)return;
  const r=routeFor(a,b,e);
  svg.appendChild(mkPath(r,e));
 });
 if(temp)svg.appendChild(temp);
}
/* توجيه زوايا قائمة: خط مستقيم في نفس الصف، خروج سفلي لفرع «لا»، حارة علوية للخطوط الطويلة */
function routeFor(a,b,e){
 const elA=nodeEl(a),elB=nodeEl(b);
 const aw=elA?elA.offsetWidth:230,ah=elA?elA.offsetHeight:90;
 const bw=elB?elB.offsetWidth:230,bh=elB?elB.offsetHeight:90;
 const dy=b.y-a.y;
 let p1={x:a.x,y:a.y+ah/2};
 if(e.o!=null){const chip=elA&&elA.querySelector(`.opt[data-o="${e.o}"]`);if(chip)p1={x:a.x,y:a.y+chip.offsetTop+chip.offsetHeight/2};}
 if(a.type==='condition'&&e.o===1){
  const s={x:a.x+aw/2,y:a.y+ah},t={x:b.x+bw/2,y:b.y};
  if(Math.abs(s.x-t.x)<8)return{d:`M ${s.x} ${s.y} L ${t.x} ${t.y}`,label:{x:s.x+18,y:(s.y+t.y)/2}};
  const midY=(s.y+t.y)/2;
  return{d:`M ${s.x} ${s.y} L ${s.x} ${midY} L ${t.x} ${midY} L ${t.x} ${t.y}`,label:{x:s.x+18,y:s.y+22}};
 }
 if(Math.abs(dy)<70){
  const gap=p1.x-(b.x+bw);
  if(gap>420){
   const lane=Math.min(a.y,b.y)-46-((e.o||0)*20);
   const t={x:b.x+bw/2,y:b.y};
   return{d:`M ${p1.x} ${p1.y} L ${p1.x-26} ${p1.y} L ${p1.x-26} ${lane} L ${t.x} ${lane} L ${t.x} ${t.y}`,label:{x:p1.x-38,y:p1.y-9}};
  }
  const t={x:b.x+bw,y:b.y+bh/2};
  if(Math.abs(p1.y-t.y)<6)return{d:`M ${p1.x} ${p1.y} L ${t.x} ${t.y}`,label:{x:(p1.x+t.x)/2,y:p1.y-11}};
  const midX=(p1.x+t.x)/2;
  return{d:`M ${p1.x} ${p1.y} L ${midX} ${p1.y} L ${midX} ${t.y} L ${t.x} ${t.y}`,label:{x:p1.x-16,y:p1.y-11}};
 }
 const s={x:a.x+aw/2,y:a.y+ah},t={x:b.x+bw/2,y:b.y};
 const midY=(s.y+t.y)/2;
 return{d:`M ${s.x} ${s.y} L ${s.x} ${midY} L ${t.x} ${midY} L ${t.x} ${t.y}`,label:{x:s.x+16,y:s.y+20}};
}
function mkPath(r,edge){
 const ns='http://www.w3.org/2000/svg';
 const g=document.createElementNS(ns,'g');
 const p=document.createElementNS(ns,'path');
 p.setAttribute('d',r.d);p.setAttribute('marker-end','url(#arr)');
 if(edge){const src=flow.nodes.find(x=>x.id===edge.f);if(src&&(src.type==='condition'||src.type==='api')){const col=edge.o===1?'#dc2626':'#2e8a70';p.style.stroke=col;p.setAttribute('marker-end',edge.o===1?'url(#arrR)':'url(#arrG)');}}
 p.setAttribute('stroke-linejoin','round');
 if(edge){p.style.pointerEvents='stroke';p.addEventListener('click',ev=>{ev.stopPropagation();flow.edges=flow.edges.filter(x=>x!==edge);drawEdges();toast('حُذف الربط — اضغط حفظ');});}
 g.appendChild(p);
 if(edge&&edge.label){
  const t=document.createElementNS(ns,'text');
  t.setAttribute('x',r.label.x);t.setAttribute('y',r.label.y);
  t.setAttribute('text-anchor','middle');t.setAttribute('class','elabel');
  t.setAttribute('style','font-size:11px;font-weight:800;fill:var(--accent-softtext);paint-order:stroke;stroke:var(--bg);stroke-width:5px;stroke-linejoin:round');
  t.textContent=edge.label;g.appendChild(t);
 }
 return g;
}

/* سحب بلوك */
function startNodeDrag(ev,n,el){
 if(ev.target.classList.contains('port')||ev.target.classList.contains('ndel'))return;
 ev.preventDefault();
 const sx=ev.clientX,sy=ev.clientY,ox=n.x,oy=n.y;
 el._moved=false;el.setPointerCapture(ev.pointerId);
 const mv=e2=>{const dx=(e2.clientX-sx)/scale,dy=(e2.clientY-sy)/scale;
  if(Math.abs(dx)+Math.abs(dy)>3)el._moved=true;
  n.x=Math.round(ox+dx);n.y=Math.round(oy+dy);
  el.style.left=n.x+'px';el.style.top=n.y+'px';drawEdges();};
 const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);};
 el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);
}
/* سحب ربط من منفذ */
document.addEventListener('pointerdown',ev=>{
 if(!ev.target.classList||!ev.target.classList.contains('port')||!ev.target.classList.contains('out'))return;
 ev.preventDefault();ev.stopPropagation();
 const fromId=ev.target.dataset.id,from=flow.nodes.find(x=>x.id===fromId);
 const chip=ev.target.closest('.opt');const o=chip?+chip.dataset.o:null;
 const ns='http://www.w3.org/2000/svg';
 const temp=document.createElementNS(ns,'g');const tp=document.createElementNS(ns,'path');
 tp.setAttribute('stroke','var(--accent)');tp.setAttribute('stroke-width','2.5');tp.setAttribute('fill','none');tp.setAttribute('stroke-dasharray','6 4');
 temp.appendChild(tp);
 const cw=$('cwrap');
 const mv=e2=>{
  const r=cw.getBoundingClientRect();
  const mx=(e2.clientX-r.left-panX)/scale,my=(e2.clientY-r.top-panY)/scale;
  const p1=portPos(from,o);
  const dx=Math.max(50,Math.abs(mx-p1.x)/2);
  tp.setAttribute('d',`M ${p1.x} ${p1.y} C ${p1.x-dx} ${p1.y}, ${mx+dx} ${my}, ${mx} ${my}`);
  drawEdges(temp);
 };
 const up=e2=>{
  document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);
  const t=document.elementFromPoint(e2.clientX,e2.clientY);
  const node=t&&t.closest?t.closest('.node'):null;
  if(node&&node.dataset.id!==fromId){
   flow.edges=flow.edges.filter(x=>!(x.f===fromId&&x.o===o));
   const outs=outlets(from);
   flow.edges.push({f:fromId,t:node.dataset.id,o,label:from.type==='condition'?(o===0?'نعم':'لا'):''});
   toast('تم الربط ✓ — اضغط حفظ');
  }
  drawEdges();
 };
 document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);
},true);

/* إضافة بلوك */
function addNode(type,after){
 const T=TYPES[type];
 const base={start:{trigger:'كلمة مفتاحية'},msg:{body:'نص الرسالة…'},image:{src:'',caption:''},video:{src:'',caption:''},doc:{src:'',caption:''},buttons:{body:'اختر:',options:[{t:'reply',label:'زر 1'},{t:'reply',label:'زر 2'}]},list:{body:'اختر من القائمة:',options:['خيار 1','خيار 2','خيار 3']},question:{body:'اكتب السؤال…',field:'answer'},condition:{field:'district',op:'يساوي',value:''},api:{method:'POST',url:'https://',field:'result',note:''},delay:{secs:'10'},template:{name:'اسم القالب'},assign:{team:'فريق المندوبين',note:''},startflow:{flow:''},tag:{mode:'إضافة',tag:''},setfield:{field:'',value:''},notify:{note:''},followup:{after:'24',unit:'ساعة',body:'ما زلنا بانتظارك 🙏'},split:{body:'',options:['مسار أ','مسار ب']},note:{text:''},sheets:{mode:'إضافة صف',sheet:'',tab:'Sheet1',map:'A = {{order_no}}\nB = {{customer_name}}\nC = {{district}}',key:'order_no',out:'sheet_row'},email:{to:'',subject:'',body:''},end:{}}[type];
 const a=flow.nodes.find(x=>x.id===after);
 let nx=(a?a.x-320:600),ny=(a?a.y:380);
 while(flow.nodes.some(m=>Math.abs(m.x-nx)<250&&Math.abs(m.y-ny)<150))ny+=170;
 const n={id:nid(),type,x:nx,y:ny,d:base};
 flow.nodes.push(n);
 if(a&&type!=='start'&&a.type!=='end'){
  const free=outlets(a).find(ou=>!flow.edges.some(e=>e.f===a.id&&e.o===ou.o));
  if(free!==undefined)flow.edges.push({f:a.id,t:n.id,o:free.o,label:a.type==='condition'?(free.o===0?'نعم':'لا'):''});
 }
 sel=n.id;render();openEdit(n);
}
function delNode(id){
 flow.nodes=flow.nodes.filter(n=>n.id!==id);
 flow.edges=flow.edges.filter(e=>e.f!==id&&e.t!==id);
 if(sel===id){sel=null;$('editpane').classList.remove('open');}
 render();
}

/* لوحة التحرير */
function openEdit(n){
 const T=TYPES[n.type],p=$('editpane');
 p.classList.add('open');
 let f='';
 const fld=(l,inner)=>`<div class="efield"><label>${l}</label>${inner}</div>`;
 if(n.type==='start')f+=fld('المحفز',`<input data-k="trigger" value="${esc(n.d.trigger||'')}">`);
 if(n.type==='msg'||n.type==='template'){f+=fld('نص الرسالة',`<textarea data-k="body">${esc(n.d.body||'')}</textarea>`);if(n.type==='template'){f+=fld('اسم القالب المعتمد',`<input data-k="name" value="${esc(n.d.name||'')}">`);f+=fld('متغيرات القالب — كل سطر: {{1}} = اسم_الحقل',`<textarea data-k="vars" style="direction:ltr">${esc(n.d.vars||'')}</textarea>`);}}
 if(n.type==='buttons'||n.type==='list'||n.type==='split'){
  f+=fld(n.type==='split'?'ملاحظة (اختيارية)':'نص السؤال',`<textarea data-k="body">${esc(n.d.body||'')}</textarea>`);
  if(n.type==='buttons'){
   f+=`<div class="efield"><label>الأزرار (رد سريع حتى 3 — الرابط يرسل منفرداً — الاتصال ونسخ الكود للقوالب فقط)</label><div id="opts">`+(n.d.options||[]).map((op,i)=>`<div class="eoptrow"><select data-ot="${i}"><option value="reply" ${op.t==='reply'?'selected':''}>رد سريع</option><option value="url" ${op.t==='url'?'selected':''}>رابط</option><option value="phone" ${op.t==='phone'?'selected':''}>اتصال</option><option value="copy" ${op.t==='copy'?'selected':''}>نسخ كود</option></select><input data-opt="${i}" value="${esc(op.label||'')}" placeholder="نص الزر (حتى 20 حرفاً)"><button data-delopt="${i}">✕</button></div>${op.t==='url'?`<div class="eoptrow"><input data-ourl="${i}" style="direction:ltr" placeholder="https://…" value="${esc(op.url||'')}"></div>`:''}${op.t==='phone'?`<div class="eoptrow"><input data-oph="${i}" style="direction:ltr" placeholder="9665xxxxxxxx" value="${esc(op.phone||'')}"></div>`:''}${op.t==='copy'?`<div class="eoptrow"><input data-ocp="${i}" style="direction:ltr" placeholder="الحقل الذي يحمل الكود مثل otp_code" value="${esc(op.field||'')}"></div>`:''}`).join('')+`</div><button class="eaddopt" id="addopt">+ إضافة زر</button></div>`;
  } else {
   f+=`<div class="efield"><label>${n.type==='split'?'المسارات — يوزّع العملاء بينها عشوائياً':'الخيارات (كل خيار = مسار خروج، 10 كحد أقصى)'}</label><div id="opts">`+(n.d.options||[]).map((op,i)=>`<div class="eoptrow"><input data-opt="${i}" value="${esc(op)}"><button data-delopt="${i}">✕</button></div>`).join('')+`</div><button class="eaddopt" id="addopt">+ إضافة خيار</button></div>`;
  }
 }
 if(['image','video','doc'].includes(n.type)){
  f+=fld(n.type==='image'?'الصورة (JPEG/PNG حتى 5MB)':n.type==='video'?'الفيديو (MP4 حتى 16MB)':'المستند (PDF وملفات حتى 100MB)',`<input data-k="src" value="${esc(n.d.src||'')}" placeholder="اسم الملف أو رابطه">`);
  f+=fld('التعليق (حتى 1024 حرف)',`<textarea data-k="caption">${esc(n.d.caption||'')}</textarea>`);
 }
 if(n.type==='question'){f+=fld('السؤال',`<textarea data-k="body">${esc(n.d.body||'')}</textarea>`)+fld('يُحفظ في حقل',`<input data-k="field" value="${esc(n.d.field||'')}">`);}
 if(n.type==='condition'){
  const ct=n.d.ctype||'custom';
  f+=fld('نوع الشرط',`<select data-k="ctype">${[['custom','حقل مخصص'],['h24','تفاعل خلال 24 ساعة'],['unreplied','لم يرد العميل'],['hastag','لديه وسم'],['hours','ضمن ساعات العمل'],['lastinput','آخر إدخال من العميل']].map(([v,l])=>`<option value="${v}" ${v===ct?'selected':''}>${l}</option>`).join('')}</select>`);
  if(ct==='custom')f+=fld('الحقل',`<input data-k="field" value="${esc(n.d.field||'')}">`);
  if(ct==='custom'||ct==='lastinput')f+=fld('المقارنة',`<select data-k="op">${['يساوي','لا يساوي','يحتوي','لا يحتوي','يبدأ بـ','ينتهي بـ','أكبر من','أصغر من','له قيمة','بلا قيمة'].map(o=>`<option ${o===n.d.op?'selected':''}>${o}</option>`).join('')}</select>`);
  if(ct!=='h24'&&ct!=='unreplied'&&ct!=='hours')f+=fld(ct==='hastag'?'اسم الوسم':'القيمة',`<input data-k="value" value="${esc(n.d.value||'')}">`);
 }
 if(n.type==='api'){
  f+=fld('الطريقة',`<select data-k="method">${['GET','POST'].map(o=>`<option ${o===n.d.method?'selected':''}>${o}</option>`).join('')}</select>`);
  f+=fld('الرابط',`<input data-k="url" style="direction:ltr" value="${esc(n.d.url||'')}">`);
  f+=fld('يُحفظ في حقل',`<input data-k="field" value="${esc(n.d.field||'')}">`);
  f+=fld('ملاحظة',`<input data-k="note" value="${esc(n.d.note||'')}">`);
 }
 if(n.type==='delay'){f+=fld('مدة الانتظار',`<input data-k="secs" value="${esc(n.d.secs||'10')}">`);f+=fld('الوحدة',`<select data-k="unit">${['ثانية','دقيقة','ساعة','يوم'].map(o=>`<option ${o===(n.d.unit||'ثانية')?'selected':''}>${o}</option>`).join('')}</select>`);}
 if(n.type==='assign'){f+=fld('الفريق / الموظف',`<input data-k="team" value="${esc(n.d.team||'')}">`)+fld('متى يتحول؟',`<input data-k="note" value="${esc(n.d.note||'')}">`);}
 if(n.type==='startflow')f+=fld('الفلو المستهدف',`<input data-k="flow" value="${esc(n.d.flow||'')}" placeholder="اسم الفلو الذي ينتقل إليه العميل">`);
 if(n.type==='tag'){f+=fld('الإجراء',`<select data-k="mode">${['إضافة','إزالة'].map(o=>`<option ${o===(n.d.mode||'إضافة')?'selected':''}>${o}</option>`).join('')}</select>`);f+=fld('اسم الوسم',`<input data-k="tag" value="${esc(n.d.tag||'')}">`);}
 if(n.type==='setfield'){f+=fld('الحقل',`<input data-k="field" value="${esc(n.d.field||'')}">`);f+=fld('القيمة',`<input data-k="value" value="${esc(n.d.value||'')}">`);}
 if(n.type==='notify')f+=fld('نص الإشعار للفريق',`<textarea data-k="note">${esc(n.d.note||'')}</textarea>`);
 if(n.type==='followup'){f+=fld('إذا لم يرد العميل خلال',`<input data-k="after" value="${esc(n.d.after||'24')}">`);f+=fld('الوحدة',`<select data-k="unit">${['دقيقة','ساعة','يوم'].map(o=>`<option ${o===(n.d.unit||'ساعة')?'selected':''}>${o}</option>`).join('')}</select>`);f+=fld('رسالة المتابعة',`<textarea data-k="body">${esc(n.d.body||'')}</textarea>`);}
 if(n.type==='note')f+=fld('ملاحظة داخلية (لا تُرسل للعميل)',`<textarea data-k="text">${esc(n.d.text||'')}</textarea>`);
 if(n.type==='sheets'){
  f+=fld('العملية',`<select data-k="mode">${['إضافة صف','قراءة صف'].map(o=>`<option ${o===(n.d.mode||'إضافة صف')?'selected':''}>${o}</option>`).join('')}</select>`);
  f+=fld('رابط الجدول (Google Sheets)',`<input data-k="sheet" style="direction:ltr" value="${esc(n.d.sheet||'')}" placeholder="https://docs.google.com/spreadsheets/…">`);
  f+=fld('اسم الورقة',`<input data-k="tab" style="direction:ltr" value="${esc(n.d.tab||'Sheet1')}">`);
  f+=fld('ربط الأعمدة — كل سطر: العمود = {{الحقل}}',`<textarea data-k="map" style="direction:ltr">${esc(n.d.map||'')}</textarea>`);
  if((n.d.mode||'')==='قراءة صف'){f+=fld('ابحث بقيمة حقل',`<input data-k="key" value="${esc(n.d.key||'')}">`);f+=fld('يُحفظ الصف في حقل',`<input data-k="out" value="${esc(n.d.out||'')}">`);}
 }
 if(n.type==='email'){
  f+=fld('إلى (بريد ثابت أو {{حقل}})',`<input data-k="to" style="direction:ltr" value="${esc(n.d.to||'')}" placeholder="ops@example.com أو {{customer_email}}">`);
  f+=fld('الموضوع',`<input data-k="subject" value="${esc(n.d.subject||'')}">`);
  f+=fld('نص البريد (يدعم {{المتغيرات}})',`<textarea data-k="body">${esc(n.d.body||'')}</textarea>`);
 }
 if(n.type==='end')f+='<div class="emptyedit">نهاية الفلو 🏁<br>كل المسارات لازم تنتهي ببلوك نهاية أو تحويل لموظف.</div>';
 const R=rulesFor(n);
 const warnHtml=R.length?`<div class="warnbox">${R.map(r=>`<div class="wrow ${r.lvl}">${r.lvl==='err'?'⛔':'ℹ️'} ${esc(r.m)}</div>`).join('')}</div>`:'';
 p.innerHTML=`<div class="ehead"><h3>${T.i} ${T.n}</h3><button class="eclose" id="eclose" title="إغلاق اللوحة (Esc)">✕</button></div><div class="etype">${T.d}</div>${warnHtml}${f}`;
 p.querySelectorAll('[data-k]').forEach(inp=>inp.addEventListener('input',()=>{n.d[inp.dataset.k]=inp.value;render();keepOpen(n);}));
 p.querySelectorAll('[data-opt]').forEach(inp=>inp.addEventListener('input',()=>{const o=n.d.options[+inp.dataset.opt];if(typeof o==='object')o.label=inp.value;else n.d.options[+inp.dataset.opt]=inp.value;render();keepOpen(n);}));
 p.querySelectorAll('[data-ot]').forEach(s=>s.addEventListener('change',()=>{n.d.options[+s.dataset.ot].t=s.value;render();openEdit(n);}));
 p.querySelectorAll('[data-ourl]').forEach(inp=>inp.addEventListener('input',()=>{n.d.options[+inp.dataset.ourl].url=inp.value;}));
 p.querySelectorAll('[data-oph]').forEach(inp=>inp.addEventListener('input',()=>{n.d.options[+inp.dataset.oph].phone=inp.value;}));
 p.querySelectorAll('[data-ocp]').forEach(inp=>inp.addEventListener('input',()=>{n.d.options[+inp.dataset.ocp].field=inp.value;}));
 p.querySelectorAll('select[data-k="ctype"]').forEach(s2=>s2.addEventListener('change',()=>{n.d.ctype=s2.value;render();openEdit(n);}));
 if(n.type==='sheets')p.querySelectorAll('select[data-k="mode"]').forEach(s2=>s2.addEventListener('change',()=>{n.d.mode=s2.value;render();openEdit(n);}));
 p.querySelectorAll('[data-delopt]').forEach(b=>b.onclick=()=>{const i=+b.dataset.delopt;n.d.options.splice(i,1);flow.edges=flow.edges.filter(e=>!(e.f===n.id&&e.o===i));flow.edges.forEach(e=>{if(e.f===n.id&&e.o>i)e.o--;});render();openEdit(n);});
 const ao=$('addopt');if(ao)ao.onclick=()=>{const max=n.type==='buttons'?3:(n.type==='split'?5:10);if(n.d.options.length>=max){toast((n.type==='buttons'?'الحد الأقصى 3 أزرار في واتساب — استخدم رسالة قائمة لخيارات أكثر':'الحد الأقصى 10 خيارات في واتساب'));return;}n.d.options.push(n.type==='buttons'?{t:'reply',label:'زر '+(n.d.options.length+1)}:'خيار '+(n.d.options.length+1));render();openEdit(n);};
 $('eclose').onclick=()=>{p.classList.remove('open');sel=null;render();};
}
function keepOpen(n){/* يبقي اللوحة مفتوحة أثناء الكتابة دون إعادة بنائها */}

document.addEventListener('keydown',e=>{if(e.key==='Escape'){const p=$('editpane');if(p.classList.contains('open')){p.classList.remove('open');sel=null;render();}}});

/* التحريك والتكبير */
(function(){
 const cw=$('cwrap'),cv=$('canvas');
 function apply(){cv.style.transform=`translate(${panX}px,${panY}px) scale(${scale})`;if(typeof updateMinimap==='function')updateMinimap();}
 cw.addEventListener('pointerdown',ev=>{
  if(ev.target!==cw&&ev.target!==cv&&ev.target.id!=='edges')return;
  cw.classList.add('panning');
  const sx=ev.clientX,sy=ev.clientY,ox=panX,oy=panY;
  const mv=e2=>{panX=ox+e2.clientX-sx;panY=oy+e2.clientY-sy;apply();};
  const up=()=>{cw.classList.remove('panning');document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);};
  document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);
 });
 cw.addEventListener('click',e=>{if(e.target===cw||e.target===cv||e.target.id==='edges'){const p=$('editpane');if(p.classList.contains('open')){p.classList.remove('open');sel=null;render();}}});
 cw.addEventListener('wheel',e=>{
  e.preventDefault();
  const r=cw.getBoundingClientRect();
  const mx=e.clientX-r.left,my=e.clientY-r.top;
  const ns=Math.min(1.5,Math.max(.3,scale*Math.exp(-e.deltaY*0.0012)));
  panX=mx-(mx-panX)*ns/scale;panY=my-(my-panY)*ns/scale;scale=ns;apply();
 },{passive:false});
 $('zin').onclick=()=>{scale=Math.min(1.5,scale+.15);apply();};
 $('zout').onclick=()=>{scale=Math.max(.35,scale-.15);apply();};
 $('zfit').onclick=()=>{
  if(!flow.nodes.length)return;
  const xs=flow.nodes.map(n=>n.x),ys=flow.nodes.map(n=>n.y);
  const w=Math.max(...xs)+260-Math.min(...xs),h=Math.max(...ys)+220-Math.min(...ys);
  const r=cw.getBoundingClientRect();
  scale=Math.min(1.1,Math.max(.35,Math.min((r.width-60)/w,(r.height-60)/h)));
  apply();
  /* تصحيح التمركز بالقياس الفعلي للبلوكات على الشاشة */
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  cv.querySelectorAll('.node').forEach(el=>{const b=el.getBoundingClientRect();x0=Math.min(x0,b.left);y0=Math.min(y0,b.top);x1=Math.max(x1,b.right);y1=Math.max(y1,b.bottom);});
  panX+=(r.left+r.width/2)-(x0+x1)/2;panY+=(r.top+r.height/2)-(y0+y1)/2;
  apply();
 };
 apply();
 setTimeout(()=>{
  const r=cw.getBoundingClientRect();
  const first=flow.nodes[0];
  scale=1;panX=r.width-first.x-280;panY=Math.max(60,r.height/2-first.y-80);
  apply();
 },60);
})();

/* اللوحة الجانبية */
(function(){
 const pal=$('palette');
 Object.entries(TYPES).forEach(([k,T])=>{
  const el=document.createElement('div');
  el.className='pitem';
  el.innerHTML=`<span class="pi" style="background:${T.c}">${T.i}</span><span><div class="pn">${T.n}</div><div class="pd">${T.d}</div></span>`;
  el.onclick=()=>addNode(k,sel);
  pal.insertBefore(el,pal.querySelector('.pal-hint'));
 });
})();

(function(){
 const mm=$('minimap');if(!mm)return;
 mm.addEventListener('click',ev=>{
  const rc=mm.getBoundingClientRect(),m=mm._map;if(!m)return;
  const wx=(ev.clientX-rc.left)/m.s+m.x0,wy=(ev.clientY-rc.top)/m.s+m.y0;
  const cwr=$('cwrap').getBoundingClientRect();
  panX=-(wx*scale)+cwr.width/2;panY=-(wy*scale)+cwr.height/2;
  $('canvas').style.transform=`translate(${panX}px,${panY}px) scale(${scale})`;
  updateMinimap();
 });
})();

$('savebtn').onclick=save;
$('delbtn').onclick=()=>{
 document.getElementById('dmname').textContent='«'+(flow.name||'فلو بدون اسم')+'»';
 document.getElementById('dmodal').classList.add('open');
};
$('dmno').onclick=()=>document.getElementById('dmodal').classList.remove('open');
$('dmodal').addEventListener('click',e=>{if(e.target.id==='dmodal')document.getElementById('dmodal').classList.remove('open');});
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.getElementById('dmodal').classList.remove('open');});
$('dmyes').onclick=()=>{
 try{
  if(flow.id&&String(flow.id).startsWith('f')){
   localStorage.removeItem('yorida-flow-'+flow.id);
   const ix=JSON.parse(localStorage.getItem('yorida-flows')||'[]').filter(x=>x.id!==flow.id);
   localStorage.setItem('yorida-flows',JSON.stringify(ix));
  }else{
   localStorage.removeItem(LS);
   const h=JSON.parse(localStorage.getItem('yorida-hidden-demo')||'[]');
   if(!h.includes('d1'))h.push('d1');
   localStorage.setItem('yorida-hidden-demo',JSON.stringify(h));
  }
 }catch(e){}
 location.href='flows.html';
};
$('pubsw').onclick=function(){
 setPub(!this.classList.contains('on'));
 toast(flow.published?'الفلو منشور الآن — اضغط حفظ':'الفلو مسودة — اضغط حفظ');
};
$('fname').addEventListener('input',()=>{flow.name=$('fname').value;});
if(localStorage.theme==='ytheme'){/* shared theme key used by inbox */ }
try{const th=localStorage.getItem('ytheme');if(th==='dark')document.body.classList.add('dark');}catch(e){}

load();
render();
try{$('zfit').click();}catch(e){}
