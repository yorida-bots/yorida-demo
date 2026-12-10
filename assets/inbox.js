/* يوريدا — منطق صندوق المحادثات (عرض تجريبي ببيانات وهمية) */
const TAGS={green:'tg-green',purple:'tg-purple',amber:'tg-amber',red:'tg-red'};
const DB={
 contacts:[
  {id:1,name:"سعود العنزي",online:true,lastSeen:"",tags:[["عميل متكرر","green"],["متابعة فني","amber"]],assignee:"بوت يوريدا",
   card:[["اسم المالك","سعود العنزي"],["رقم البلاغ","CTC-1042","ltr"],["الحي","الملقا"],["الخدمة","سطحة داخل الرياض"],["الجوال","0556 218 904","ltr"],["وزن السيارة","خفيفة (سيدان)"],["سنة الصنع","2021"]],
   photos:["صورة السيارة","الموقع","الاستمارة"],
   timeline:[["طلب جديد CTC-1042","اليوم 14:02"],["آخر طلب سابق CTC-0987","قبل 3 أسابيع"],["انضم للمنصة","مارس 2026"]],
   notes:[["سارة","العميل يفضّل التواصل صباحاً."]]},
  {id:2,name:"أم محمد",online:false,lastSeen:"13:40",tags:[["عميل جديد","purple"]],assignee:"بوت يوريدا",
   card:[["اسم المالك","أم محمد"],["رقم البلاغ","CTC-1041","ltr"],["الحي","النرجس"],["الخدمة","سطحة داخل الرياض"],["الجوال","0504 772 318","ltr"],["وزن السيارة","متوسطة (SUV)"],["سنة الصنع","2019"]],
   photos:["صورة السيارة","الموقع"],
   timeline:[["طلب جديد CTC-1041","اليوم 13:58"],["انضم للمنصة","اليوم"]],notes:[]},
  {id:3,name:"خالد الدوسري",online:false,lastSeen:"13:25",tags:[],assignee:"سارة",
   card:[["اسم المالك","خالد الدوسري"],["رقم البلاغ","CTC-1038","ltr"],["الحي","حطين"],["الخدمة","سطحة خارج الرياض"],["الجوال","0551 930 466","ltr"],["وزن السيارة","خفيفة (سيدان)"],["سنة الصنع","2023"]],
   photos:["صورة السيارة"],
   timeline:[["إعادة جدولة الحجز","اليوم 13:20"],["طلب جديد CTC-1038","أمس"]],notes:[]},
  {id:4,name:"ريم الشمري",online:false,lastSeen:"12:58",tags:[["استفسار","purple"]],assignee:"بوت يوريدا",
   card:[["اسم المالك","ريم الشمري"],["رقم البلاغ","CTC-1035","ltr"],["الحي","العقيق"],["الخدمة","استفسار تغطية"],["الجوال","0567 114 802","ltr"]],
   photos:[],timeline:[["استفسار عن التغطية","اليوم 12:58"]],notes:[]},
  {id:5,name:"فهد المطيري",online:false,lastSeen:"11:45",tags:[],assignee:"سارة",
   card:[["اسم المالك","فهد المطيري"],["رقم البلاغ","CTC-1029","ltr"],["الحي","الياسمين"],["الخدمة","سطحة داخل الرياض"],["الجوال","0533 608 127","ltr"],["وزن السيارة","ثقيلة (بيك اب)"],["سنة الصنع","2017"]],
   photos:["صورة السيارة","الموقع"],
   timeline:[["تم الحل - وصل الفني","اليوم 11:45"],["طلب جديد CTC-1029","اليوم 10:15"]],
   notes:[["سارة","سيارة ثقيلة، يحتاج سطحة مجهزة."]]}
 ],
 convos:[
  {id:1,cid:1,ch:"wa",status:"open",unread:1,msgs:[
    {dir:"in",body:"السلام عليكم، حجزت عندكم اليوم الساعة ٢ والفني للحين ما وصل",time:"14:02"},
    {dir:"out",body:"وعليكم السلام، أعتذر منك. أتحقق من موقع الفني الحين وأرد عليك فوراً",time:"14:03",by:"بوت يوريدا"},
    {type:"note",body:"تأكدت من المندوب: الفني تأخر بسبب الزحام على طريق الملك فهد، يوصل خلال ١٥ دقيقة.",time:"14:03",by:"سارة"},
    {dir:"in",body:"طيب بسرعة لو سمحت، عندي مشوار",time:"14:04"}],
   smart:["الفني في الطريق إليك، يوصل خلال ١٥ دقيقة بإذن الله.","نعتذر منك عن التأخير، تم تصعيد طلبك للمشرف.","تحب أحوّل طلبك لموظف مختص يكلمك مباشرة؟"]},
  {id:2,cid:2,ch:"wa",status:"open",unread:2,msgs:[
    {dir:"in",body:"السلام عليكم",time:"13:58"},
    {dir:"in",body:"كم المبلغ المطلوب؟",time:"14:01"}],
   smart:["وعليكم السلام ورحمة الله، حياك الله.","سطحة داخل الرياض تبدأ من 150 ريال حسب المسافة.","ممكن رقم البلاغ عشان أخدمك أسرع؟"]},
  {id:3,cid:3,ch:"wa",status:"pending",unread:0,msgs:[
    {dir:"in",body:"أبغى أغير موعد الحجز لبكرة",time:"13:19"},
    {dir:"out",body:"تم، حجزك بكرة الساعة ١٠ صباحاً",time:"13:20",by:"سارة"}],
   smart:["تأكيد: حجزك بكرة الساعة ١٠ صباحاً في حطين.","نرسل لك تذكير قبل الموعد بساعة."]},
  {id:4,cid:4,ch:"ig",status:"open",unread:0,msgs:[
    {dir:"in",body:"هل تغطون حي العارض؟",time:"12:58"}],
   smart:["نعم نغطي حي العارض وجميع أحياء شمال الرياض.","التغطية تشمل الرياض كاملة حالياً."]},
  {id:5,cid:5,ch:"ms",status:"solved",unread:0,msgs:[
    {dir:"out",body:"وصل الفني لموقعك، بالتوفيق",time:"11:40",by:"بوت يوريدا"},
    {dir:"in",body:"شكراً لكم، وصل الفني",time:"11:45"}],
   smart:["العفو، سعداء بخدمتك! تقييمك يهمنا."]}
 ]
};
/* تأثير إجراءات المحاكي (تحويل إلى مقروءة / ملاحظات البلوكات) على الوارد */
try{
 if(localStorage.getItem('yorida_markread')==='1')DB.convos.forEach(c=>c.unread=0);
 const sn=JSON.parse(localStorage.getItem('yorida_sim_notes')||'[]');
 if(sn.length){const ct=DB.contacts.find(c=>c.id===1);sn.forEach(n=>ct.notes.push(['بوت الفلو',n.text]));}
}catch(e){}
const CANNED=[["ترحيب","وعليكم السلام {{name}}، حياك الله. كيف أقدر أخدمك اليوم؟"],["تأكيد حجز","تم تأكيد حجزك يا {{name}}، ورقم البلاغ {{order}} وصلك برسالة. الفني بيتواصل معك قبل الوصول."],["الأسعار","أسعارنا: سطحة داخل الرياض من 150 ريال، وخارجها حسب المسافة."],["رابط التتبع","هذا رابط تتبع الفني مباشرة لبلاغك {{order}}، ويوضح وقت الوصول المتوقع."],["شكر وختام","شكراً لتواصلك معنا يا {{name}}، وسعداء بخدمتك في أي وقت."]];
function fillVars(t){if(cur==null)return t;const c=DB.convos.find(x=>x.id===cur);const ct=DB.contacts.find(x=>x.id===c.cid);
 const first=ct.name.trim().split(/\s+/)[0];const orow=(ct.card||[]).find(r=>/بلاغ|طلب|order/i.test(r[0]));
 const ord=orow?orow[1]:('CTC-'+(1020+ct.id));
 return t.replace(/\{\{name\}\}/g,first).replace(/\{\{order\}\}/g,ord);}
const CH={wa:{n:'واتساب',c:'#25d366',g:'✆'},ig:{n:'إنستغرام',c:'#e1306c',g:'◎'},ms:{n:'ماسنجر',c:'#0084ff',g:'✉'}};
let chF='all';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const AV=[["#1b6b58","#2e8a70"],["#7440b8","#9a63d8"],["#a06a10","#cf9227"],["#c03d2e","#e06a58"],["#2463b8","#4a8ad8"]];
const avStyle=id=>`background:linear-gradient(135deg,${AV[(id-1)%5][0]},${AV[(id-1)%5][1]});`;
const initials=n=>{const p=n.trim().split(/\s+/);return p.length>1?p[0][0]+' '+p[1][0]:n.slice(0,2);};
const nowT=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
let cur=null,filter='all',notemode=false,railF='all',hbF='all';

function checkSnooze(){DB.convos.forEach(c=>{if(c.status==='snoozed'&&c.snoozeUntil&&c.snoozeUntil<=Date.now()){c.status='open';c.snoozeUntil=0;c.msgs.push({type:'note',body:'انتهت مدة التأجيل — عادت المحادثة مفتوحة.',time:nowT(),by:'النظام'});}});}
checkSnooze();
function list(){return DB.convos.map(c=>{const ct=DB.contacts.find(x=>x.id===c.cid);const m=c.msgs[c.msgs.length-1];
 return{id:c.id,name:ct.name,online:ct.online,time:m.time,unread:c.unread,status:c.status,ch:c.ch,assignee:ct.assignee,lastDir:m.dir||'note',snoozeUntil:c.snoozeUntil||0,
  last:m.type==='note'?'🔒 ملاحظة داخلية':m.body,tags:ct.tags,card:ct.card};}).sort((a,b)=>b.time.localeCompare(a.time));}

function renderList(q=''){
 let L=list();
 if(chF!=='all')L=L.filter(c=>c.ch===chF);
 if(railF==='mine')L=L.filter(c=>c.assignee==='أنت');
 if(railF==='unassigned')L=L.filter(c=>!c.assignee||c.assignee==='غير معيّن');
 if(railF==='unreplied')L=L.filter(c=>c.lastDir==='in');
 if(railF==='followup')L=L.filter(c=>c.tags.some(t=>t[0]==='متابعة'));
 if(railF==='unread')L=L.filter(c=>c.unread>0);
 if(railF==='team_support')L=L.filter(c=>c.assignee==='سارة');
 if(railF==='team_field')L=L.filter(c=>c.assignee==='فريق المندوبين');
 if(railF==='saved_open')L=L.filter(c=>c.status==='open');
 if(hbF==='bot')L=L.filter(c=>c.assignee==='بوت يوريدا');
 if(hbF==='human')L=L.filter(c=>c.assignee!=='بوت يوريدا');
 if(filter==='unread')L=L.filter(c=>c.unread>0);
 if(filter==='pending')L=L.filter(c=>c.status==='pending');
 if(filter==='snoozed')L=L.filter(c=>c.status==='snoozed');else L=L.filter(c=>c.status!=='snoozed');
 if(filter==='solved')L=L.filter(c=>c.status==='solved');
 if(q){const qd=q.replace(/[^0-9+]/g,'');L=L.filter(c=>c.name.includes(q)||c.last.includes(q)||(qd&&(c.card||[]).some(r=>r[0]==='الجوال'&&r[1].replace(/[^0-9+]/g,'').includes(qd))));}
function snzLeft(c){const ms=(c.snoozeUntil||0)-Date.now();if(ms<=0)return'';const h=Math.floor(ms/36e5),d=Math.floor(ms/864e5),m=Math.ceil(ms/6e4);
 if(d>=1)return d+' يوم';if(h>=1)return h+' س';return m+' د';}
function waitChip(c){if(c.lastDir!=='in'||c.status==='solved'||c.status==='snoozed')return'';
 const p=(c.time||'').split(':');if(p.length<2)return'';const now=new Date();let w=now.getHours()*60+now.getMinutes()-(+p[0])*60-(+p[1]);if(w<0)w+=1440;
 return `<span class="ctag ${w>=15?'tg-red':'tg-amber'}">⏱ ينتظر ${w>=60?Math.floor(w/60)+' س':w+' د'}</span>`;}
 $('convs').innerHTML=L.map(c=>`<div class="conv ${c.unread?'un':''} ${c.id===cur?'on':''}" data-id="${c.id}">
   <div class="avt" style="${avStyle(c.id)}">${esc(initials(c.name))}<span class="chan" style="background:${CH[c.ch].c};">${CH[c.ch].g}</span></div>
   <div class="cinfo">
     <div class="crow"><span class="cname">${esc(c.name)}</span><span class="ctime">${c.time}</span></div>
     <div class="clast">${esc(c.last)}</div>
     <div class="cfoot">${c.tags.slice(0,2).map(t=>`<span class="ctag ${TAGS[t[1]]}">${esc(t[0])}</span>`).join('')}${c.status==='solved'?'<span class="ctag tg-green">تم الحل ✓</span>':''}${c.status==='pending'?'<span class="ctag tg-amber">بانتظار العميل</span>':''}${c.status==='snoozed'?`<span class="ctag tg-purple">⏸ مؤجلة ${snzLeft(c)}</span>`:''}${waitChip(c)}${c.unread?`<span class="ubadge">${c.unread}</span>`:''}</div>
   </div></div>`).join('');
 $('noresult').style.display=L.length?'none':'flex';
 $('convs').querySelectorAll('.conv').forEach(el=>el.onclick=()=>openConv(+el.dataset.id));
 const n=list().reduce((s,c)=>s+c.unread,0);
 $('count').textContent=n?n+' جديدة':'';
 const L0=list();
 const counts={all:L0.length,mine:L0.filter(c=>c.assignee==='أنت').length,unassigned:L0.filter(c=>!c.assignee||c.assignee==='غير معيّن').length,unreplied:L0.filter(c=>c.lastDir==='in').length,followup:L0.filter(c=>c.tags.some(t=>t[0]==='متابعة')).length,unread:L0.filter(c=>c.unread>0).length};
 document.querySelectorAll('[data-rc]').forEach(el=>el.textContent=counts[el.dataset.rc]??'');
}

function openConv(id,user){
 cur=id;document.querySelector('.shell').classList.remove('chatclosed');$('kpane').classList.remove('show');const c=DB.convos.find(x=>x.id===id);c.unread=0;
 const ct=DB.contacts.find(x=>x.id===c.cid);
 $('chav').innerHTML=esc(initials(ct.name));$('chav').setAttribute('style',avStyle(ct.id));
 $('chnm').textContent=ct.name;
 $('chst').innerHTML=(ct.online?'<span class="on"></span> متصل الآن':'آخر ظهور '+ct.lastSeen)+' <span class="wchip">'+CH[c.ch].n+'</span>'+(ct.assignee?` <span style="color:var(--faint)">• مسندة إلى: ${esc(ct.assignee)}</span>`:'');
 $('solvebtn').style.display=c.status==='solved'?'none':'';
 $('snzbtn').textContent=c.status==='snoozed'?'▶ إنهاء التأجيل':'⏸ تأجيل';
 const SP={solved:['محلولة','sp-solved'],snoozed:['مؤجلة','sp-snz'],pending:['بانتظار العميل','sp-pend']};
 const sp=SP[c.status]||['مفتوحة','sp-open'];const spEl=$('stpill');spEl.textContent=sp[0];spEl.className='stpill '+sp[1];
 $('msgs').innerHTML='<div class="day">اليوم • محادثة عبر '+CH[c.ch].n+'</div>'+c.msgs.map(m=>{
   if(m.type==='note')return `<div class="note"><div class="nh">🔒 ملاحظة داخلية • ${esc(m.by||'فريق')} <span style="margin-right:auto;font-weight:400;">${m.time}</span></div>${esc(m.body)}</div>`;
   if(m.dir==='out')return `<div class="bub out">${esc(m.body)}<div class="meta">${m.by?esc(m.by)+' • ':''}${m.time} <span>✓✓</span></div></div>`;
   return `<div class="bub in">${esc(m.body)}<div class="meta">${m.time}</div></div>`;}).join('');
 $('msgs').scrollTop=$('msgs').scrollHeight;
 $('smart').innerHTML='<span class="sl">✨ ردود ذكية</span>'+c.smart.map(s=>`<button>${esc(s)}</button>`).join('');
 $('smart').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('cinput').value=b.textContent;$('cinput').focus();});
 renderCard(ct);
 renderList($('q').value.trim());
 if(user&&innerWidth<1024)$('cpane').classList.add('mob');
}

function renderCard(ct){
 $('kav').innerHTML=esc(initials(ct.name));$('kav').setAttribute('style',avStyle(ct.id));
 $('kn').textContent=ct.name;
 const ph=ct.card.find(r=>r[0]==='الجوال');$('kph').textContent=ph?ph[1]:'';
 $('ktags').innerHTML=ct.tags.map(t=>`<span class="ctag ${TAGS[t[1]]}">${esc(t[0])}</span>`).join('');
 $('krows').innerHTML=ct.card.map((r,ri)=>`<div class="krow"><span class="k">${esc(r[0])}</span><span class="v ${r[2]||''}">${esc(r[1])}</span><button class="ked" data-kr="${ri}" title="تعديل" style="border:0;background:none;cursor:pointer;color:var(--faint);font-size:12px;padding:2px 4px;opacity:.7">✏️</button></div>`).join('');
 if(!$('krows').__kedBound){$('krows').__kedBound=1;$('krows').addEventListener('click',e=>{const b=e.target.closest('.ked');if(!b)return;const ri=+b.dataset.kr,cur=ct.card[ri];const nv=prompt('تعديل «'+cur[0]+'» — تُحفظ القيمة في بطاقة العميل ويستخدمها البوت في الردود:',cur[1]);if(nv===null)return;ct.card[ri][1]=nv.trim()||cur[1];openChat(ct.id);toast('حُدّث «'+cur[0]+'» — سيستخدم البوت القيمة الجديدة');});}
 $('kphotossec').style.display=ct.photos.length?'':'none';
 $('kphotos').innerHTML=ct.photos.map(p=>`<span class="kph">📎 ${esc(p)}</span>`).join('');
 $('ktl').innerHTML=ct.timeline.map(t=>`<div class="tli"><span class="dotc"></span><div><div class="tt">${esc(t[0])}</div><div class="td">${esc(t[1])}</div></div></div>`).join('');
 renderNotes(ct);
}
function renderNotes(ct){
 $('knotes').innerHTML=ct.notes.map(n=>`<div class="note" style="max-width:100%;margin:0 0 8px;"><div class="nh">🔒 ${esc(n[0])}</div>${esc(n[1])}</div>`).join('')||'<div style="font-size:11.5px;color:var(--faint);margin-bottom:8px;">لا توجد ملاحظات بعد</div>';
}

function send(){
 const v=$('cinput').value.trim();if(!v||!cur)return;
 const c=DB.convos.find(x=>x.id===cur);
 if(notemode){c.msgs.push({type:'note',body:v,time:nowT(),by:'أنت'});}
 else{c.msgs.push({dir:'out',body:v,time:nowT(),by:'أنت'});}
 $('cinput').value='';openConv(cur,false);
}

document.querySelectorAll('.ksech').forEach(h=>h.addEventListener('click',()=>{
 const sec=document.getElementById(h.dataset.sec);if(!sec)return;
 sec.classList.toggle('collapsed');
 const b=h.querySelector('.kshowbtn');if(b)b.textContent=sec.classList.contains('collapsed')?'إظهار':'إخفاء';
}));
$('sendbtn').onclick=send;
let cannedQ=null;
function renderCanned(){
 const q=(cannedQ||'').trim();
 const L=CANNED.map((c,i)=>({c,i})).filter(x=>!q||x.c[0].includes(q)||x.c[1].includes(q));
 $('canned').innerHTML=L.length?L.map(x=>`<button data-ci="${x.i}"><span class="cb">${esc(x.c[0])}</span><br>${esc(fillVars(x.c[1]))}</button>`).join(''):'<div style="padding:12px;text-align:center;color:var(--faint);font-size:12px">لا توجد ردود مطابقة</div>';
 $('canned').querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+b.dataset.ci;$('cinput').value=fillVars(CANNED[i][1]);cannedQ=null;$('canned').classList.remove('open');$('cinput').focus();});
 return L;
}
$('cinput').addEventListener('keydown',e=>{
 if(e.key==='Tab'&&$('canned').classList.contains('open')){e.preventDefault();const L=renderCanned();if(L.length){$('cinput').value=fillVars(L[0].c[1]);cannedQ=null;$('canned').classList.remove('open');}return;}
 if(e.key==='Enter'){if($('canned').classList.contains('open')){const L=renderCanned();if(L.length){$('cinput').value=fillVars(L[0].c[1]);cannedQ=null;$('canned').classList.remove('open');return;}}send();}
 if(e.key==='/'){cannedQ='';$('canned').classList.add('open');renderCanned();}});
$('cinput').addEventListener('input',()=>{const v=$('cinput').value;const p=v.lastIndexOf('/');
 if(p<0){cannedQ=null;$('canned').classList.remove('open');return;}
 cannedQ=v.slice(p+1);$('canned').classList.add('open');renderCanned();});
$('cannedbtn').onclick=e=>{e.stopPropagation();cannedQ='';$('canned').classList.toggle('open');renderCanned();};
document.addEventListener('click',e=>{if(!e.target.closest('.cwrap'))$('canned').classList.remove('open');});

/* ——— قائمة الإرسال: مستند / قالب / فلو / خطوة ——— */
const INBOX_TPLS=[
 {name:'otp_',body:'*{{1}}* هو كود التحقق الخاص بك. للحفاظ على أمانك، لا تشارك هذا الكود مع أي شخص.'},
 {name:'booking_confirm',body:'تم تأكيد حجزك رقم {{1}} يوم {{2}}. ننتظرك!'},
 {name:'appointment_reminder',body:'تذكير: موعدك {{1}} الساعة {{2}}.'}];
const INBOX_FLOWS=[
 {name:'حجز سطحة الرياض',steps:[['بداية الفلو','trigger'],['رسالة الترحيب','msg'],['اختيار الخدمة','msg'],['سؤال الحي','msg'],['شرط التغطية','condition'],['نوع السيارة','msg'],['إنشاء البلاغ وإشعار المشرفين','actions'],['تحويل لموظف','actions']]},
 {name:'البوت الرئيسي',steps:[['بداية الفلو','trigger'],['القائمة الرئيسية','msg'],['استفسار عن الأسعار','msg'],['التحدث مع موظف','actions']]},
 {name:'تأكيد الطلب',steps:[['بداية الفلو','trigger'],['رسالة التأكيد','msg'],['انتظار رد العميل','followup']]},
 {name:'معلومات الدفع',steps:[['بداية الفلو','trigger'],['طرق الدفع','msg'],['إرسال رابط الدفع','msg']]},
 {name:'تست رمز الطلب',steps:[['بداية الفلو','trigger'],['طلب رمز الطلب','msg'],['التحقق من الرمز','condition']]}];
const STEP_ICON={trigger:'⚡',msg:'💬',condition:'🔀',actions:'🧩',followup:'⏳'};
let smTab='flows',smFlow=null;
function smRender(){
 const q=($('smsearch').value||'').trim();
 const L=$('smlist');
 if(smTab==='flows'){
  L.innerHTML=INBOX_FLOWS.filter(f=>!q||f.name.includes(q)).map((f,i)=>`<div class="smrow" data-flow="${i}"><span class="smic">🔁</span><span>${esc(f.name)}</span><span class="smact">➤</span></div>`).join('')||'<div style="padding:20px;text-align:center;color:var(--faint);font-size:12px">لا نتائج</div>';
  L.querySelectorAll('[data-flow]').forEach(r=>r.onclick=()=>{const f=INBOX_FLOWS[+r.dataset.flow];pushOut(`🔁 أُرسل للعميل فلو «${f.name}» — يبدأ التنفيذ عنده تلقائياً.`);smClose();toast('أُرسل فلو '+f.name);});
 }else if(smTab==='tpl'){
  L.innerHTML=INBOX_TPLS.filter(t=>!q||t.name.includes(q)).map((t,i)=>`<div class="smrow" data-tpl="${i}"><span class="smic">📋</span><span>${esc(t.name)}<div class="smtype">${esc(t.body.slice(0,45))}…</div></span><span class="smact">➤</span></div>`).join('');
  L.querySelectorAll('[data-tpl]').forEach(r=>r.onclick=()=>{const t=INBOX_TPLS[+r.dataset.tpl];pushOut(t.body.replace(/\{\{\d+\}\}/g,'—'));smClose();toast('أُرسل قالب '+t.name);});
 }else{
  if(!smFlow){
   L.innerHTML=INBOX_FLOWS.filter(f=>!q||f.name.includes(q)).map((f,i)=>`<div class="smrow" data-flow="${i}"><span class="smic">🔁</span><span>${esc(f.name)}</span><span class="smact">«</span></div>`).join('');
   L.querySelectorAll('[data-flow]').forEach(r=>r.onclick=()=>{smFlow=INBOX_FLOWS[+r.dataset.flow];smRender();});
  }else{
   L.innerHTML=`<button class="smback2" id="smback2">→ رجوع لقائمة الفلوهات</button>`+smFlow.steps.map((s,i)=>`<div class="smrow" data-step="${i}"><span class="smic">${STEP_ICON[s[1]]||'▫️'}</span><span>${esc(s[0])}<div class="smtype">${esc(smFlow.name)}</div></span><span class="smact">➤</span></div>`).join('');
   $('smback2').onclick=()=>{smFlow=null;smRender();};
   L.querySelectorAll('[data-step]').forEach(r=>r.onclick=()=>{const s=smFlow.steps[+r.dataset.step];pushOut(`↪️ أُرسلت خطوة «${s[0]}» من فلو «${smFlow.name}» للعميل.`);smClose();toast('أُرسلت الخطوة');});
  }
 }
}
function pushOut(body){if(cur==null){toast('اختر محادثة أولاً');return;}const c=DB.convos.find(x=>x.id===cur);c.msgs.push({dir:'out',body,time:nowT(),by:'أنت'});c.unread=0;openConv(cur,false);}
function smOpen(tab){smTab=tab;smFlow=null;$('smsearch').value='';document.querySelectorAll('.smtabs button').forEach(b=>b.classList.toggle('on',b.dataset.st===tab));smRender();$('smback').classList.add('open');}
function smClose(){$('smback').classList.remove('open');}
$('sendmenubtn').onclick=e=>{e.stopPropagation();$('sendmenu').classList.toggle('open');};
document.addEventListener('click',e=>{if(!e.target.closest('#sendmenu')&&!e.target.closest('#sendmenubtn'))$('sendmenu').classList.remove('open');});
$('sendmenu').querySelectorAll('button').forEach(b=>b.onclick=()=>{$('sendmenu').classList.remove('open');const m=b.dataset.sm;if(m==='doc')$('attachin').click();else if(m==='tpl')smOpen('tpl');else if(m==='flow')smOpen('flows');else smOpen('step');});
$('attachbtn').onclick=()=>$('attachin').click();
$('attachin').onchange=()=>{const f=$('attachin').files[0];if(!f)return;pushOut('📎 مستند مرفق: '+f.name);toast('أُرسل المستند');$('attachin').value='';};
document.querySelectorAll('.smtabs button').forEach(b=>b.onclick=()=>{smTab=b.dataset.st;smFlow=null;document.querySelectorAll('.smtabs button').forEach(x=>x.classList.toggle('on',x===b));smRender();});
$('smcancel').onclick=smClose;
$('smback').addEventListener('click',e=>{if(e.target===$('smback'))smClose();});
$('smsearch').addEventListener('input',smRender);

$('modereply').onclick=()=>{notemode=false;$('modereply').classList.add('on');$('modenote').classList.remove('on');$('sendbtn').classList.remove('notemode');$('sendbtn').textContent='إرسال';$('cinput').placeholder='اكتب ردك هنا... ( / للردود الجاهزة )';};
$('modenote').onclick=()=>{notemode=true;$('modenote').classList.add('on');$('modereply').classList.remove('on');$('sendbtn').classList.add('notemode');$('sendbtn').textContent='حفظ الملاحظة';$('cinput').placeholder='ملاحظة داخلية لا يراها العميل...';};

$('chans').querySelectorAll('button').forEach(b=>b.onclick=()=>{
 $('chans').querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 chF=b.dataset.ch;renderList($('q').value.trim());});
$('tabs').querySelectorAll('button').forEach(b=>b.onclick=()=>{
 $('tabs').querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
 filter=b.dataset.f;renderList($('q').value.trim());});
$('q').addEventListener('input',()=>renderList($('q').value.trim()));
$('backbtn').onclick=()=>{
 if(innerWidth<1024){$('cpane').classList.remove('mob');}
 else{document.querySelector('.shell').classList.add('chatclosed');}};
$('cardbtn').onclick=()=>{
 if(innerWidth<1024){$('kpane').classList.add('mob');}
 else if(innerWidth<=1400){$('kpane').classList.toggle('show');}
 else{$('kpane').style.display=$('kpane').style.display==='none'?'':'none';}};
$('kback').onclick=()=>{
 $('kpane').classList.remove('mob','show');
 if(innerWidth>1400)$('kpane').style.display='none';
};
$('solvebtn').onclick=()=>{const c=DB.convos.find(x=>x.id===cur);c.status='solved';
 c.msgs.push({type:'note',body:'تم إغلاق المحادثة وحلّها.',time:nowT(),by:'أنت'});openConv(cur,false);};
$('assignbtn').onclick=()=>{const ct=DB.contacts.find(x=>x.id===DB.convos.find(c=>c.id===cur).cid);
 ct.assignee=ct.assignee==='بوت يوريدا'?'سارة':'بوت يوريدا';openConv(cur,false);};
$('kedbtn').onclick=()=>{const ct=DB.contacts.find(x=>x.id===DB.convos.find(c=>c.id===cur).cid);
 $('keditin').value=ct.name;$('keditrow').classList.add('open');$('keditin').focus();};
function saveName(){const v=$('keditin').value.trim();if(!v)return;
 const ct=DB.contacts.find(x=>x.id===DB.convos.find(c=>c.id===cur).cid);
 ct.name=v;$('keditrow').classList.remove('open');openConv(cur,false);}
$('keditsave').onclick=saveName;
$('keditin').addEventListener('keydown',e=>{if(e.key==='Enter')saveName();if(e.key==='Escape')$('keditrow').classList.remove('open');});
$('knotesave').onclick=()=>{const v=$('knotein').value.trim();if(!v)return;
 const ct=DB.contacts.find(x=>x.id===DB.convos.find(c=>c.id===cur).cid);
 ct.notes.push(['أنت',v]);$('knotein').value='';renderNotes(ct);};

/* شريط فلاتر كرزون */
document.querySelectorAll('.ritem[data-r]').forEach(el=>el.onclick=()=>{
 document.querySelectorAll('.ritem[data-r]').forEach(x=>x.classList.remove('on'));
 el.classList.add('on');railF=el.dataset.r;renderList($('q').value.trim());});
$('rteams').onclick=()=>{const s=$('teamsub');s.style.display=s.style.display==='none'?'block':'none';};
$('rsaved').onclick=()=>{const s=$('savedsub');s.style.display=s.style.display==='none'?'block':'none';};
$('hb').querySelectorAll('button').forEach(b=>b.onclick=()=>{
 const was=b.classList.contains('on');
 $('hb').querySelectorAll('button').forEach(x=>x.classList.remove('on'));
 if(!was){b.classList.add('on');hbF=b.dataset.h;}else hbF='all';
 renderList($('q').value.trim());});
$('notifbtn').onclick=()=>{const b=$('notifbtn');if(b.classList.contains('on'))return;
 try{if('Notification' in window&&Notification.permission==='default')Notification.requestPermission();}catch(e){}
 b.classList.add('on');b.textContent='الإشعارات مفعّلة ✓';};
$('availbtn').onclick=()=>{const b=$('availbtn');b.classList.toggle('away');
 b.innerHTML='<span class="adot"></span>'+(b.classList.contains('away')?'غير متاح':'متاح');};

/* المظهر */
const applyT=t=>{document.body.classList.toggle('dark',t==='dark');try{localStorage.setItem('ytheme',t)}catch(e){}};
$('themebtn').onclick=()=>applyT(document.body.classList.contains('dark')?'light':'dark');
let t0='light';try{t0=localStorage.getItem('ytheme')||'light'}catch(e){}
applyT(t0);

/* التأجيل (snooze) */
$('snzbtn').onclick=e=>{e.stopPropagation();if(cur==null)return;
 const c=DB.convos.find(x=>x.id===cur);
 if(c.status==='snoozed'){c.status='open';c.snoozeUntil=0;c.msgs.push({type:'note',body:'أُنهي التأجيل يدوياً — المحادثة مفتوحة.',time:nowT(),by:'أنت'});openConv(cur,false);return;}
 $('snzmenu').classList.toggle('open');};
document.querySelectorAll('#snzmenu button').forEach(b=>b.onclick=()=>{
 const ms=+b.dataset.ms;const c=DB.convos.find(x=>x.id===cur);if(!c)return;
 c.status='snoozed';c.snoozeUntil=Date.now()+ms;c.unread=0;
 c.msgs.push({type:'note',body:'⏸ أُجّلت المحادثة ('+b.textContent+') — تعود مفتوحة تلقائياً.',time:nowT(),by:'أنت'});
 $('snzmenu').classList.remove('open');openConv(cur,false);toast('أُجّلت المحادثة');});
document.addEventListener('click',e=>{if(!e.target.closest('#snzmenu')&&!e.target.closest('#snzbtn'))$('snzmenu').classList.remove('open');});

renderList();
openConv(1);
