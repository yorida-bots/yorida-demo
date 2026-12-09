/* يوريدا — الرسائل الجماعية: معالج إرسال بخطوات كرزون نفسها + جدول بحالات كرزون */
const WA='<svg viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),2000);}
/* جهات الاتصال التجريبية المشتركة للاستهداف */
const CONTACTS=[
 {name:'سعود العنزي',tags:['بلاغ سطحة'],fields:{district:'النرجس',order_no:'CTC-1426'}},
 {name:'أم محمد',tags:['عميل جديد'],fields:{district:'العارض'}},
 {name:'خالد الدوسري',tags:['VIP'],fields:{district:'الياسمين',order_no:'CTC-1398'}},
 {name:'ريم الشمري',tags:[],fields:{district:'العارض'}},
 {name:'فهد القحطاني',tags:['بلاغ سطحة','متابعة'],fields:{district:'الملقا',car_type:'متوسطة (SUV)'}},
 {name:'نورة العتيبي',tags:['عميل جديد'],fields:{}},
 {name:'عبدالله المطيري',tags:[],fields:{district:'الروضة'}},
 {name:'لمى السبيعي',tags:['متابعة'],fields:{district:'النرجس'}},
];
const FLOWS=['حجز سطحة الرياض','البوت الرئيسي','تأكيد الطلب','معلومات الدفع','تم الانتهاء','تست رمز الطلب'];
let campaigns=[
 {name:'مطالبات نجم الحوادث - broadcast',status:'sent',aud:8,sent:8,del:8,seen:6,clicked:2,failed:0,date:'قبل يومين'},
 {name:'عرض السطحة الأسبوعي',status:'sent',aud:8,sent:8,del:7,seen:6,clicked:2,failed:1,date:'08/12/2026'},
 {name:'تذكير بموعد الصيانة',status:'sent',aud:5,sent:5,del:5,seen:3,clicked:1,failed:0,date:'06/12/2026'},
 {name:'رسالة ترحيب للعملاء الجدد',status:'sent',aud:8,sent:8,del:6,seen:5,clicked:0,failed:2,date:'04/12/2026'},
];
function pct(a,b){return a?Math.round(b/a*100)+'%':'----';}
function render(){
 $('rows').innerHTML=campaigns.map(c=>`<tr>
  <td><div class="bcname"><span class="wai">${WA}</span>${esc(c.name)}</div></td>
  <td>${c.status==='sent'?`<span class="stat-chip sent">✓ مُرسلة</span>`
    :c.status==='sched'?`<span class="stat-chip sched">🕓 مجدولة — ${esc(c.when)}</span>`
    :`<span class="stat-chip pend">قيد الإرسال <span class="num">${c.prog}%</span></span><div class="prog"><i style="width:${c.prog}%"></i></div>`}</td>
  <td><span class="num">${c.aud}</span></td>
  <td><span class="num">${c.sent}</span></td>
  <td><span class="num">${c.del}</span> <span class="dimc">${pct(c.sent,c.del)}</span></td>
  <td><span class="num">${c.seen}</span> <span class="dimc">${pct(c.del,c.seen)}</span></td>
  <td><span class="num">${c.clicked}</span> <span class="dimc">${pct(c.seen,c.clicked)}</span></td>
  <td><span class="num">${c.failed||0}</span></td>
  <td class="dimc">${esc(c.date)}</td>
 </tr>`).join('');
 $('total').textContent=`الإجمالي ${campaigns.length} حملة (تجريبي)`;
}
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
  c.failed=Math.max(c.failed||0,Math.round(c.aud*0.06*(c.prog/100)));
  if(c.prog>=100){c.status='sent';c.sent=c.aud;c.del=Math.round(c.aud*0.95);c.seen=Math.round(c.del*0.8);c.clicked=Math.round(c.seen*0.35);toast(`اكتمل إرسال «${c.name}»`);}
 });
 if(changed)render();
}
setInterval(tick,1400);
/* ——— معالج الإرسال (خطوات كرزون) ——— */
let W=null;
function wizReset(){W={step:1,channel:null,wtype:null,flow:'',when:'now',sched:'',notif:'قياسي',conds:[],anyall:'كل',subject:'',body:'',from:'info@yorida.chat'};}
const CH_DESC={
 wa:{t:'WhatsApp',d:'',icon:`<span class="ic" style="background:#25D366">${WA}</span>`},
 email:{t:'البريد الإلكتروني',d:'أرسل بريداً إلكترونياً — يُرسل فقط للعملاء الذين لديهم بريد مسجل ووافقوا على استقبال الرسائل.',icon:`<span class="ic" style="background:var(--panel2);color:var(--muted)">✉️</span>`},
 omni:{t:'Omnichannel',d:'أرسل فلواً لكل جهات الاتصال — يمكن أن يرسل رسائل أو ينفّذ إجراءات.',icon:`<span class="ic" style="background:var(--panel2)">⚛️</span>`},
};
function receiversCount(){
 return CONTACTS.filter(c=>{
  for(const cd of W.conds){
   const v=cd.field==='الاسم'?c.name:cd.field==='الوسوم'?c.tags.join('،'):(c.fields[cd.field]??'');
   const x=cd.value;
   const ok=cd.op==='يساوي'?v===x:cd.op==='لا يساوي'?v!==x:cd.op==='يحتوي'?String(v).includes(x):cd.op==='له قيمة'&&String(v).trim()!==''?true:cd.op==='بلا قيمة'?!String(v).trim():false;
   if(W.anyall==='كل'&&!ok)return false;
  }
  if(W.anyall==='أي'&&W.conds.length){
   return W.conds.some(cd=>{
    const v=cd.field==='الاسم'?c.name:cd.field==='الوسوم'?c.tags.join('،'):(c.fields[cd.field]??'');
    const x=cd.value;
    return cd.op==='يساوي'?v===x:cd.op==='لا يساوي'?v!==x:cd.op==='يحتوي'?String(v).includes(x):cd.op==='له قيمة'?String(v).trim()!=='':!String(v).trim();
   });
  }
  return true;
 }).length;
}
function wizRender(){
 const b=$('wbody');
 $('wreceivers').textContent=receiversCount();
 $('wsend').disabled=true;
 if(W.step===1){
  b.innerHTML=`<div class="wiz-title">اختر القناة</div>`+['wa','email','omni'].map(k=>`
   <div class="chcard">${CH_DESC[k].icon}<div><div class="tt">${CH_DESC[k].t}</div>${CH_DESC[k].d?`<div class="ds">${CH_DESC[k].d}</div>`:''}</div><button class="btn" data-ch="${k}">متابعة</button></div>`).join('');
  b.querySelectorAll('[data-ch]').forEach(x=>x.onclick=()=>{W.channel=x.dataset.ch;W.step=(W.channel==='wa')?2:3;wizRender();});
 }else if(W.step===2){
  b.innerHTML=`<div class="wiz-title">رسالة واتساب</div>
   <div class="chcard">${CH_DESC.wa.icon}<div><div class="tt">رسالة قالب</div><div class="ds">أرسل رسالة قالب واتساب معتمدة لجهات اتصالك</div></div><button class="btn" data-wt="tpl">متابعة</button></div>
   <div class="chcard">${CH_DESC.wa.icon}<div><div class="tt">العملاء النشطون خلال 24 ساعة</div><div class="ds">يمكن أن تحتوي عروضاً ترويجية، وتُرسل فقط لمن راسل البوت خلال آخر 24 ساعة.</div></div><button class="btn" data-wt="active24">متابعة</button></div>`;
  b.querySelectorAll('[data-wt]').forEach(x=>x.onclick=()=>{W.wtype=x.dataset.wt;W.step=3;wizRender();});
 }else{
  const typeCard=W.channel==='wa'
   ?`<div class="chcard selx">${CH_DESC.wa.icon}<div><div class="tt">${W.wtype==='tpl'?'رسالة قالب':'العملاء النشطون خلال 24 ساعة'}</div><div class="ds">${W.wtype==='tpl'?'أرسل رسالة قالب واتساب معتمدة لجهات اتصالك':'تُرسل فقط لمن راسل البوت خلال آخر 24 ساعة.'}</div></div><button class="xbtn" id="wclear">✕</button></div>`
   :`<div class="chcard selx">${CH_DESC[W.channel].icon}<div><div class="tt">${CH_DESC[W.channel].t}</div></div><button class="xbtn" id="wclear">✕</button></div>`;
  const msgCard=W.channel==='email'
   ?`<div class="wizcard"><div class="lbl">من</div><input id="wfrom" value="${esc(W.from)}" style="direction:ltr;text-align:right"></div>
     <div class="wizcard"><div class="lbl">موضوع البريد</div><input id="wsubject" value="${esc(W.subject)}" placeholder="موضوع الرسالة …"></div>
     <div class="wizcard"><div class="lbl">نص البريد</div><textarea id="wbodytext" rows="4" placeholder="اكتب نص البريد …">${esc(W.body)}</textarea></div>`
   :`<div class="wizcard"><div class="lbl">الفلو المراد إرساله</div><div class="flowpick"><input id="wflow" placeholder="اختر الفلو …" value="${esc(W.flow)}" autocomplete="off"><div class="flowlist" id="wflowlist"></div></div></div>`;
  b.innerHTML=typeCard+msgCard+`
   <div class="wizcard"><div class="lbl">متى يُرسل؟</div><select id="wwhen">
     <option value="now" ${W.when==='now'?'selected':''}>الآن</option>
     <option value="sched_tz" ${W.when==='sched_tz'?'selected':''}>جدولة لوقت لاحق (بتوقيت العميل)</option>
     <option value="sched_all" ${W.when==='sched_all'?'selected':''}>جدولة لوقت لاحق (للجميع معاً)</option>
   </select><div id="wschedwrap" style="margin-top:10px;display:${W.when==='now'?'none':'block'}"><input type="datetime-local" id="wsched" value="${esc(W.sched)}"></div></div>
   <div class="wizcard"><div class="lbl">الإشعارات</div><select id="wnotif">
     <option ${W.notif==='قياسي'?'selected':''}>قياسي (صوت واهتزاز وشاشة الإشعارات)</option>
     <option ${W.notif==='صامت'?'selected':''}>صامت (شاشة الإشعارات فقط)</option>
     <option ${W.notif==='بدون'?'selected':''}>بدون إشعار</option>
   </select></div>
   <div class="tgt-h">الاستهداف (اختياري)</div>
   <div class="tgt-box">
     <div class="fh">فقط العملاء المطابقون لـ <button class="anyall" id="wanyall">${W.anyall}</button> الشروط التالية:</div>
     <div id="wconds"></div>
     <button class="addcond" id="waddcond">+ شرط</button>
   </div>`;
  $('wclear').onclick=()=>{W.step=1;W.channel=null;W.wtype=null;wizRender();};
  const fl=$('wflow');
  if(fl){
   const list=$('wflowlist');
   const draw=()=>{const q=fl.value.trim();list.innerHTML=FLOWS.filter(f=>!q||f.includes(q)).map(f=>`<button type="button">${f}</button>`).join('')||'<button type="button" disabled style="color:var(--faint)">لا نتائج</button>';list.querySelectorAll('button').forEach(x=>x.onmousedown=()=>{W.flow=x.textContent;fl.value=W.flow;list.classList.remove('open');validate();});};
   fl.onfocus=()=>{draw();list.classList.add('open');};
   fl.oninput=()=>{W.flow=fl.value;draw();list.classList.add('open');validate();};
   fl.onblur=()=>setTimeout(()=>list.classList.remove('open'),150);
  }
  const subj=$('wsubject'),btx=$('wbodytext'),frm=$('wfrom');
  if(subj){subj.oninput=()=>{W.subject=subj.value;validate();};btx.oninput=()=>{W.body=btx.value;validate();};frm.oninput=()=>{W.from=frm.value;};}
  $('wwhen').onchange=e=>{W.when=e.target.value;$('wschedwrap').style.display=W.when==='now'?'none':'block';validate();};
  const sch=$('wsched');if(sch)sch.oninput=()=>{W.sched=sch.value;validate();};
  $('wnotif').onchange=e=>{W.notif=e.target.value.split(' ')[0];};
  $('wanyall').onclick=()=>{W.anyall=W.anyall==='كل'?'أي':'كل';wizRender();};
  renderWConds();
  $('waddcond').onclick=()=>{W.conds.push({field:'الوسوم',op:'يحتوي',value:''});renderWConds();validate();};
  validate();
 }
}
const W_FIELDS=['الاسم','الوسوم','district','order_no','car_type'];
const W_OPS=['يحتوي','يساوي','لا يساوي','له قيمة','بلا قيمة'];
function renderWConds(){
 $('wconds').innerHTML=W.conds.map((cd,i)=>`<div class="fcond">
  <select data-cf="${i}">${W_FIELDS.map(f=>`<option ${f===cd.field?'selected':''}>${f}</option>`).join('')}</select>
  <select data-co="${i}">${W_OPS.map(o=>`<option ${o===cd.op?'selected':''}>${o}</option>`).join('')}</select>
  <input data-cv="${i}" value="${esc(cd.value)}" placeholder="القيمة …" ${['له قيمة','بلا قيمة'].includes(cd.op)?'disabled':''}>
  <button class="x" data-cx="${i}">✕</button></div>`).join('');
 $('wreceivers').textContent=receiversCount();
 document.querySelectorAll('[data-cf]').forEach(s=>s.onchange=()=>{W.conds[+s.dataset.cf].field=s.value;renderWConds();});
 document.querySelectorAll('[data-co]').forEach(s=>s.onchange=()=>{W.conds[+s.dataset.co].op=s.value;renderWConds();});
 document.querySelectorAll('[data-cv]').forEach(inp=>inp.oninput=()=>{W.conds[+inp.dataset.cv].value=inp.value;$('wreceivers').textContent=receiversCount();});
 document.querySelectorAll('[data-cx]').forEach(x=>x.onclick=()=>{W.conds.splice(+x.dataset.cx,1);renderWConds();});
}
function validate(){
 if(W.step!==3)return;
 let ok=false;
 if(W.channel==='email')ok=W.subject.trim()!==''&&W.body.trim()!=='';
 else ok=FLOWS.includes(W.flow);
 if(W.when!=='now'&&!W.sched)ok=false;
 $('wsend').disabled=!ok;
}
$('sendbtn').onclick=()=>{wizReset();$('wiz').classList.add('open');wizRender();};
$('wcancel').onclick=()=>$('wiz').classList.remove('open');
$('wsend').onclick=()=>{
 const aud=receiversCount();
 const chName=W.channel==='wa'?(W.wtype==='tpl'?'قالب واتساب':'نشطون 24س'):W.channel==='email'?'بريد':'Omnichannel';
 const label=W.channel==='email'?`${W.subject} — بريد`:`${W.flow} — ${chName}`;
 if(W.when==='now'){
  campaigns.unshift({name:label,status:'pend',aud,prog:4,sent:0,del:0,seen:0,clicked:0,failed:0,date:'الآن'});
  toast('بدأ الإرسال — تابع التقدم لحظياً');
 }else{
  campaigns.unshift({name:label,status:'sched',aud,when:new Date(W.sched).toLocaleString('ar-SA',{dateStyle:'short',timeStyle:'short'}),sent:0,del:0,seen:0,clicked:0,failed:0,date:'مجدولة'});
  toast('جُدولت الحملة بنجاح');
 }
 $('wiz').classList.remove('open');render();
};
render();
