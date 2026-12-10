/* يوريدا — محرك تشغيل الفلو + محاكي المحادثة (يشغّل البلوكات فعلياً داخل الديمو) */
(function(){
const CSS=`
.simwrap{position:fixed;inset:0;z-index:60;display:none;}
.simwrap.open{display:block;}
.simback{position:absolute;inset:0;background:rgba(20,16,12,.45);}
.sim{position:absolute;top:0;bottom:0;left:0;width:430px;max-width:96vw;background:var(--bg);border-right:1px solid var(--border);box-shadow:8px 0 34px rgba(0,0,0,.18);display:flex;flex-direction:column;}
.sim-h{display:flex;align-items:center;gap:8px;padding:12px 14px;background:var(--panel);border-bottom:1px solid var(--border);}
.sim-h .t{font-size:14px;font-weight:800;flex:1;}
.sim-h .s{font-size:10.5px;color:var(--muted);}
.sim-h button{border:1px solid var(--border);background:var(--panel2);color:var(--text);border-radius:10px;padding:6px 10px;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit;}
.sim-h button.primary{background:var(--accent);border-color:var(--accent);color:#fff;}
.sim-contact{background:var(--panel);border-bottom:1px solid var(--border);padding:10px 14px;font-size:11.5px;}
.sim-contact .h{font-weight:800;font-size:11px;color:var(--accent-softtext);margin-bottom:6px;}
.sim-contact .kv{display:flex;flex-wrap:wrap;gap:5px;}
.sim-contact .pill{background:var(--panel2);border:1px solid var(--border);border-radius:9px;padding:3px 8px;font-size:10.5px;}
.sim-contact .pill b{color:var(--accent);}
.sim-contact .pill.tagp{background:var(--accent-soft);color:var(--accent-softtext);border-color:transparent;}
.sim-log{border-bottom:1px solid var(--border);background:var(--panel);}
.sim-log summary{cursor:pointer;padding:8px 14px;font-size:11px;font-weight:800;color:var(--muted);list-style:none;}
.sim-log summary:before{content:'▸ ';}
.sim-log[open] summary:before{content:'▾ ';}
.sim-log .lbody{max-height:150px;overflow-y:auto;padding:0 14px 10px;display:flex;flex-direction:column;gap:4px;}
.sim-log .li{font-size:10.5px;display:flex;gap:6px;align-items:baseline;color:var(--muted);}
.sim-log .li b{color:var(--text);}
.sim-log .li .ok{color:#2e8a57;}.sim-log .li .br{color:#b7791f;}.sim-log .li .er{color:#c03d2e;}
.sim-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px;background:radial-gradient(700px 340px at 20% 0%,var(--accent-soft),transparent),var(--bg);}
.bub{max-width:82%;border-radius:14px;padding:9px 12px;font-size:13px;line-height:1.75;white-space:pre-wrap;word-break:break-word;box-shadow:var(--shadow);}
.bub.bot{background:var(--panel);border:1px solid var(--border);border-bottom-right-radius:4px;align-self:flex-start;}
.bub.me{background:var(--accent);color:#fff;border-bottom-left-radius:4px;align-self:flex-end;}
body.dark .bub.me{color:#101c18;}
.bub.sys{background:var(--panel2);border:1px dashed var(--border);color:var(--muted);font-size:11px;align-self:center;text-align:center;max-width:92%;box-shadow:none;}
.bub .media{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--muted);margin-top:5px;direction:ltr;justify-content:flex-end;}
.bub .opts{display:flex;flex-direction:column;gap:5px;margin-top:8px;}
.bub .optbtn{border:1px solid var(--accent);color:var(--accent);background:transparent;border-radius:10px;padding:7px 10px;font-size:12px;font-weight:700;cursor:pointer;font-family:inherit;text-align:center;}
.bub .optbtn:hover{background:var(--accent-soft);}
.bub .optbtn:disabled{opacity:.4;cursor:default;}
.bub .optbtn.picked{background:var(--accent);color:#fff;}
.sim-typing{align-self:flex-start;display:flex;gap:4px;padding:10px 12px;background:var(--panel);border:1px solid var(--border);border-radius:14px;}
.sim-typing i{width:6px;height:6px;border-radius:50%;background:var(--faint);animation:stb 1s infinite;}
.sim-typing i:nth-child(2){animation-delay:.15s}.sim-typing i:nth-child(3){animation-delay:.3s}
@keyframes stb{0%,60%,100%{transform:none;opacity:.5}30%{transform:translateY(-4px);opacity:1}}
.sim-in{display:flex;gap:8px;padding:10px 12px;background:var(--panel);border-top:1px solid var(--border);}
.sim-in input{flex:1;background:var(--panel2);border:1px solid var(--border);border-radius:12px;padding:10px 13px;font-size:13px;color:var(--text);outline:none;font-family:inherit;}
.sim-in input:disabled{opacity:.5;}
.sim-in button{background:var(--accent);color:#fff;border:none;border-radius:12px;padding:0 16px;font-size:13px;font-weight:800;cursor:pointer;font-family:inherit;}
.sim-in button:disabled{opacity:.5;}
.sim-waitchip{display:flex;align-items:center;gap:8px;}
.sim-waitchip button{border:1px solid var(--border);background:transparent;color:var(--muted);border-radius:8px;padding:2px 8px;font-size:10px;cursor:pointer;font-family:inherit;}
`;
const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
const wrap=document.createElement('div');wrap.className='simwrap';wrap.id='simwrap';
wrap.innerHTML=`
<div class="simback" id="simback"></div>
<div class="sim">
  <div class="sim-h">
    <div><div class="t">محاكي الفلو</div><div class="s" id="simflow"></div></div>
    <button id="simrestart">↺ إعادة التشغيل</button>
    <button id="simclose">✕</button>
  </div>
  <div class="sim-contact"><div class="h">بطاقة العميل التجريبي — تتحدث لحظياً أثناء التنفيذ</div><div class="kv" id="simkv"></div></div>
  <details class="sim-log" open><summary>سجل التنفيذ خطوة بخطوة</summary><div class="lbody" id="simlog"></div></details>
  <div class="sim-msgs" id="simmsgs"></div>
  <div class="sim-in"><input id="siminput" placeholder="اكتب رد العميل …" disabled><button id="simsend" disabled>إرسال</button></div>
</div>`;
document.body.appendChild(wrap);
const $=id=>document.getElementById(id);
const msgs=$('simmsgs'),logEl=$('simlog'),kv=$('simkv'),inp=$('siminput'),sendBtn=$('simsend');
function esc(s){return String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');}
function scrollEnd(){msgs.scrollTop=msgs.scrollHeight;}
/* ——— حالة العميل التجريبي ——— */
let S=null, running=false, pending=null;
function newState(){return{fields:{customer_name:'عميل تجريبي',phone:'9665xxxxxxxx'},tags:[],assigned:'غير معيّن',flags:[],notes:[],lastInput:'',lastInputType:'نص'};}
function renderKV(){
 const pills=[];
 pills.push(`<span class="pill">👤 <b>${esc(S.fields.customer_name)}</b></span>`);
 pills.push(`<span class="pill">التعيين: <b>${esc(S.assigned)}</b></span>`);
 Object.keys(S.fields).forEach(k=>{if(['customer_name','phone'].includes(k))return;const v=S.fields[k];if(v!==''&&v!=null)pills.push(`<span class="pill">${esc(k)} = <b>${esc(v)}</b></span>`);});
 S.tags.forEach(t=>pills.push(`<span class="pill tagp">🏷 ${esc(t)}</span>`));
 S.flags.forEach(f=>pills.push(`<span class="pill tagp">${esc(f)}</span>`));
 kv.innerHTML=pills.join('')||'<span class="pill">لا بيانات بعد</span>';
}
let runT0=0,stepN=0;
function log(name,result,cls){
 const t=new Date().toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const elap=runT0?((performance.now()-runT0)/1000):0;
 const li=document.createElement('div');li.className='li';
 li.innerHTML=`<span>${cls==='er'?'✖':cls==='br'?'⑂':'✔'}</span><span><span style="opacity:.55;font-size:10px;font-weight:700">#${++stepN}</span> <b>${esc(name)}</b>${result?` — ${result}`:''}</span><span style="margin-right:auto;white-space:nowrap"><span style="opacity:.6;font-size:10px">+${elap.toFixed(1)}s</span> ${t}</span>`;
 li.querySelector('span').className=cls||'ok';
 logEl.appendChild(li);logEl.scrollTop=logEl.scrollHeight;
}
function sys(text){const b=document.createElement('div');b.className='bub sys';b.innerHTML=text;msgs.appendChild(b);scrollEnd();}
function botBub(html){const b=document.createElement('div');b.className='bub bot';b.innerHTML=html;msgs.appendChild(b);scrollEnd();return b;}
function meBub(text){const b=document.createElement('div');b.className='bub me';b.textContent=text;msgs.appendChild(b);scrollEnd();}
function typing(ms){const t=document.createElement('div');t.className='sim-typing';t.innerHTML='<i></i><i></i><i></i>';msgs.appendChild(t);scrollEnd();return new Promise(r=>setTimeout(()=>{t.remove();r();},ms));}
function interp(s){return String(s??'').replace(/\{\{\s*([\w.]+)\s*\}\}/g,(m,k)=>{const v=S.fields[k];return v!=null&&v!==''?String(v):m;});}
function waitUser(){return new Promise(res=>{pending=res;inp.disabled=false;sendBtn.disabled=false;inp.focus();});}
function kwAny(){try{return(JSON.parse(localStorage.getItem('yorida-keywords')||'[]')).some(k=>k.on!==false&&k.kw);}catch(e){return false;}}
function kwMatch(text){let kws=[];try{kws=JSON.parse(localStorage.getItem('yorida-keywords')||'[]');}catch(e){}const t=text.toLowerCase();return kws.find(k=>k.on!==false&&k.kw&&t.includes(String(k.kw).toLowerCase()));}
function fireInput(text){S.lastInput=text;S.lastInputType='نص';S.fields['آخر إدخال من العميل']=text;const kw=kwMatch(text);meBub(text);if(kw){running=false;if(pending){const r=pending;pending=null;r('');}log('كلمة مفتاحية',esc(kw.kw),'br');if(kw.type==='text'){botBub(esc(kw.val));sys('↩️ رد تلقائي عبر الكلمة المفتاحية «'+esc(kw.kw)+'».');}else{sys('🔁 الكلمة المفتاحية «'+esc(kw.kw)+'» بدأت فلو «'+esc(kw.val)+'».');const st=flow.nodes.find(n=>n.type==='start');if(st&&kw.val===(flow.name||'')){running=true;runFrom(st.id);}else botBub('(محاكاة) يبدأ الآن فلو «'+esc(kw.val)+'» عند العميل.');}inp.value='';if(!running){const ka=kwAny();inp.disabled=!ka;sendBtn.disabled=!ka;}return;}if(pending){const r=pending;pending=null;inp.disabled=true;sendBtn.disabled=true;inp.value='';r(text);}else{sys('وصلت رسالة من العميل خارج خطوة انتظار — تُسجّل في «آخر إدخال من العميل».');}}
sendBtn.onclick=()=>{const v=inp.value.trim();if(v)fireInput(v);};
inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();sendBtn.click();}});
/* ——— تقييم الشروط ——— */
function fieldVal(f){
 if(f==='آخر إدخال من العميل')return S.lastInput;
 if(f==='الاسم الكامل')return S.fields.customer_name||'';
 if(f==='مشترك بالرسائل الجماعية')return S.flags.includes('مشترك بالجماعية')?'نعم':'لا';
 if(f==='متابعة')return S.flags.includes('متابعة')?'نعم':'لا';
 if(f==='محظور')return S.flags.includes('محظور')?'نعم':'لا';
 if(f==='القناة الحالية')return 'WhatsApp';
 return S.fields[f]??'';
}
function evalCond(c){
 const v=String(fieldVal(c.field)??''), x=String(c.value??'');
 const nv=parseFloat(v), nx=parseFloat(x), nums=!isNaN(nv)&&!isNaN(nx)&&v.trim()!==''&&x.trim()!=='';
 switch(c.op){
  case 'يساوي':return v===x;
  case 'لا يساوي':return v!==x;
  case 'له قيمة':return v.trim()!=='';
  case 'بلا قيمة':return v.trim()==='';
  case 'أكبر من':return nums&&nv>nx;
  case 'أصغر من':return nums&&nv<nx;
  case 'أكبر أو يساوي':return nums&&nv>=nx;
  case 'أصغر أو يساوي':return nums&&nv<=nx;
  case 'يحتوي':return v.includes(x);
  case 'لا يحتوي':return !v.includes(x);
  case 'يبدأ بـ':return v.startsWith(x);
  case 'ينتهي بـ':return v.endsWith(x);
  default:return v===x;
 }
}
/* ——— مسارات الحواف ——— */
function nextOf(id,port){
 const es=flow.edges.filter(e=>e.f===id);
 let e=es.find(e=>port!=null&&e.o===port);
 if(!e)e=es.find(e=>e.o==null);
 if(!e&&port==null&&es.length)e=es[0];
 return e?e.t:null;
}
/* ——— تنفيذ بلوك رسالة ——— */
function validateReply(type,text){
 switch(type){
  case 'رقم':return /^-?\d+(\.\d+)?$/.test(text.trim());
  case 'بريد إلكتروني':return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text.trim());
  case 'رقم جوال':return /^\+?\d{8,15}$/.test(text.replace(/[\s-]/g,''));
  case 'رابط':return /^https?:\/\/.+/.test(text.trim());
  default:return true;
 }
}
async function execMsg(n){
 const d=n.d||{}, items=(d.items||[]).length?d.items:[{kind:'text',body:''}];
 for(const it of items){
  if(!running)return null;
  if(it.kind==='text'){
   await typing(500);
   const html=esc(interp(it.body||''))+(it.src?`<div class="media">🔗 ${esc(it.src)}</div>`:'');
   const b=botBub(html||'<span style="color:var(--faint)">رسالة فارغة</span>');
   const btns=(it.buttons||[]).filter(x=>(x.label||'').trim());
   if(btns.length){
    const box=document.createElement('div');box.className='opts';b.appendChild(box);
    const port=await new Promise(res=>{
     btns.forEach((x,i)=>{
      const bn=document.createElement('button');bn.className='optbtn';bn.textContent=interp(x.label);
      bn.onclick=()=>{box.querySelectorAll('.optbtn').forEach(o=>o.disabled=true);bn.classList.add('picked');meBub(interp(x.label));if(x.action==='url'&&x.url)sys(`فتح رابط الزر: ${esc(x.url)}`);if(x.action==='phone'&&x.phone)sys(`اتصال بالرقم: ${esc(x.phone)}`);res(i);};
      box.appendChild(bn);
     });
    });
    return port;
   }
  }else if(it.kind==='options'){
   await typing(400);
   const b=botBub(esc(interp(it.body||'اختر:')));
   const box=document.createElement('div');box.className='opts';b.appendChild(box);
   const opts=(it.options||[]).filter(o=>(o||'').trim());
   const port=await new Promise(res=>{
    opts.forEach((o,i)=>{
     const bn=document.createElement('button');bn.className='optbtn';bn.textContent=interp(o);
     bn.onclick=()=>{box.querySelectorAll('.optbtn').forEach(x=>x.disabled=true);bn.classList.add('picked');res(i);};
     box.appendChild(bn);
    });
   });
   meBub(interp(opts[port]||''));
   S.lastInput=opts[port]||'';S.fields['آخر إدخال من العميل']=S.lastInput;
   return port;
  }else if(it.kind==='userdata'){
   await typing(400);
   botBub(esc(interp(it.body||'…')));
   for(;;){
    const ans=await waitUser();
    if(!running)return null;
    if(!validateReply(it.replytype||'نص',ans)){botBub(esc(interp(it.retry||'المدخل غير صحيح، حاول مرة أخرى')));continue;}
    if(it.field){S.fields[it.field]=ans;renderKV();log('حفظ إدخال',`<b>${esc(it.field)}</b> = «${esc(ans)}»`);}
    break;
   }
  }else if(it.kind==='template'){
   await typing(500);
   let body=esc(it.name||'قالب');
   try{const tpl=(typeof TPLS!=='undefined'?TPLS:[]).find(t=>t.name===it.name);if(tpl){body=esc(tpl.body);(tpl.params?[]:(it.params||[])).forEach(p=>{body=body.replace('{{'+p.from+'}}',esc(interp(p.to||'')));});(it.params||[]).forEach(p=>{body=body.replace('{{'+p.from+'}}',esc(interp(p.to||'')));});}}catch(e){}
   botBub(`<div style="font-size:10px;color:var(--faint);margin-bottom:3px">رسالة قالب: ${esc(it.name||'')}</div>${body}`);
  }else if(it.kind==='typing'){await typing(1200);
  }else{
   await typing(400);
   const names={image:'صورة',video:'فيديو',audio:'مقطع صوتي',file:'ملف',gif:'GIF',upload_video:'رفع فيديو',fb_video:'فيديو فيسبوع',notifreq:'طلب الإشعارات',headline:'عنوان رئيسي',button:'زر',line:'سطر فاصل',spacing:'مسافة',code:'كود',card:'بطاقة',carousel:'كاروسيل',catalog:'عرض الكتالوج',products:'إرسال منتجات',location:'موقع',waflows:'WhatsApp Flows',reqcall:'طلب الاتصال بالمستخدم',reqperm:'طلب إذن الاتصال'};
   botBub(`<div class="media" style="margin:0">📎 ${names[it.kind]||it.kind}${it.src?` — ${esc(it.src)}`:''}</div>${it.body?esc(interp(it.body)):''}`);
  }
 }
 return undefined;
}
/* ——— تنفيذ بلوك إجراءات ——— */
function jp(obj,path){try{return String(path).replace(/^\$\.?/,'').split('.').filter(Boolean).reduce((o,k)=>o==null?o:o[k],obj);}catch(e){return undefined;}}
async function doApi(a){
 const url=interp(a.url||''), method=a.method||'GET';
 if(!url){return 'بدون رابط — تخطّى';}
 const ctrl=new AbortController();const to=setTimeout(()=>ctrl.abort(),6000);
 try{
  const opt={method,signal:ctrl.signal,headers:{}};
  if(!['GET','DELETE'].includes(method)){opt.headers['Content-Type']='application/json';opt.body=interp(a.body||'{}');}
  const r=await fetch(url,opt);clearTimeout(to);
  const txt=await r.text();let data=null;try{data=JSON.parse(txt);}catch(e){data=txt;}
  (a.map||[]).forEach(m=>{const v=jp(data,m.jp);if(v!=null&&m.field){S.fields[m.field]=String(typeof v==='object'?JSON.stringify(v):v);}});
  renderKV();
  return `<b>طلب حقيقي</b> ${method} ${esc(url.slice(0,60))} → HTTP ${r.status}${(a.map||[]).length?'، وحُفظت الحقول':''}`;
 }catch(e){
  clearTimeout(to);
  (a.map||[]).forEach(m=>{if(m.field&&S.fields[m.field]==null)S.fields[m.field]='CTC-'+Math.floor(1000+Math.random()*9000);});
  renderKV();
  return `<b>محاكاة</b> (تعذّر الطلب الحقيقي: CORS/شبكة) ${method} ${esc(url.slice(0,60))} — عبّأ الحقول المرتبطة بقيم تجريبية`;
 }
}
async function execActions(n){
 for(const a of (n.d.items||[])){
  if(!running)return;
  switch(a.kind){
   case 'setfield':{const op=a.op||'تعيين إلى',f=a.field||'',v=interp(a.value||'');
    let out=v;
    const cur=S.fields[f]||'';
    if(op==='إلحاق في النهاية')out=cur+v;
    else if(op==='إلحاق في البداية')out=v+cur;
    else if(op==='مسح الحقل')out='';
    else if(op==='زيادة بمقدار')out=String((parseFloat(cur)||0)+(parseFloat(v)||0));
    else if(op==='إنقاص بمقدار')out=String((parseFloat(cur)||0)-(parseFloat(v)||0));
    else if(op==='صيغة حسابية'){try{out=String(Function('x','return('+v.replace(/[^0-9+\-*/(). x]/g,'').replace(/x/g,'(parseFloat(x)||0)')+')')(cur));}catch(e){out=v;}}
    S.fields[f]=out;renderKV();
    log('تعيين حقل',`<b>${esc(f)}</b> ${esc(op)} → «${esc(out)}»`);break;}
   case 'clearfield':S.fields[a.field||'']='';renderKV();log('مسح حقل',`<b>${esc(a.field||'')}</b>`);break;
   case 'add_tag':{const t=interp(a.tag||'');if(t&&!S.tags.includes(t))S.tags.push(t);renderKV();log('إضافة وسم',`🏷 ${esc(t)}`);break;}
   case 'remove_tag':S.tags=S.tags.filter(t=>t!==interp(a.tag||''));renderKV();log('إزالة وسم',esc(interp(a.tag||'')));break;
   case 'assign_admin':S.assigned=interp(a.admin||a.to||'أدمن');renderKV();log('تعيين المحادثة',`إلى <b>${esc(S.assigned)}</b>`);break;
   case 'round_robin':S.assigned='توزيع تناوبي → مندوب #1';renderKV();log('توزيع بالتناوب',esc(S.assigned));break;
   case 'unassign':S.assigned='غير معيّن';renderKV();log('إلغاء التعيين');break;
   case 'transfer_human':S.assigned=interp(a.to||'فريق الدعم');renderKV();sys(`حُوّلت المحادثة إلى <b>${esc(S.assigned)}</b> — يكمل الرد موظف.`);log('تحويل لموظف',esc(S.assigned));break;
   case 'transfer_bot':sys('عادت المحادثة إلى البوت.');log('تحويل للبوت');break;
   case 'add_note':{const t=interp(a.text||'');S.notes.push(t);try{const k='yorida_sim_notes';const arr=JSON.parse(localStorage.getItem(k)||'[]');arr.push({text:t,at:Date.now()});localStorage.setItem(k,JSON.stringify(arr));}catch(e){}log('ملاحظة',esc(t)+' — تظهر في الوارد');break;}
   case 'delete_note':{const t=interp(a.text||'');let removed=null;if(t){const i=S.notes.findIndex(n=>n.includes(t));if(i>-1)removed=S.notes.splice(i,1)[0];}else removed=S.notes.pop();try{const k='yorida_sim_notes';const arr=JSON.parse(localStorage.getItem(k)||'[]');let ri=-1;if(t)ri=arr.findIndex(n=>n.text.includes(t));if(ri<0)ri=arr.length-1;if(ri>-1)arr.splice(ri,1);localStorage.setItem(k,JSON.stringify(arr));}catch(e){}log('حذف ملاحظة',removed?esc(removed)+' — أُزيلت من الوارد':'لا توجد ملاحظات');break;}
   case 'mark_read':try{localStorage.setItem('yorida_markread','1');}catch(e){}sys('✉️ عُلّمت المحادثة كمقروءة — عداد «غير مقروء» في الوارد صار صفر.');log('مقروءة','تصفير عداد الوارد');break;
   case 'json_data':{if(a.field)S.fields[a.field]='{…بيانات JSON تجريبية…}';renderKV();log('جلب JSON',esc(a.url||'')+' → {{'+esc(a.field||'')+'}} (محاكاة)','br');break;}
   case 'execute_js':log('تنفيذ JavaScript','نُفّذ الكود (محاكاة آمنة)');break;
   case 'mark_followup':if(!S.flags.includes('متابعة'))S.flags.push('متابعة');renderKV();log('علامة متابعة','أُضيفت');break;
   case 'unmark_followup':S.flags=S.flags.filter(f=>f!=='متابعة');renderKV();log('علامة متابعة','أُزالت');break;
   case 'archive':sys('أُرشفت المحادثة.');log('أرشفة');break;
   case 'unarchive':sys('أُلغيت أرشفة المحادثة.');log('إلغاء أرشفة');break;
   case 'block':if(!S.flags.includes('محظور'))S.flags.push('محظور');renderKV();log('حظر العميل');break;
   case 'unblock':S.flags=S.flags.filter(f=>f!=='محظور');renderKV();log('إلغاء الحظر');break;
   case 'notify':sys(`🔔 إشعار للمشرفين: ${esc(interp(a.text||''))}`);log('إشعار المشرفين',esc(interp(a.text||'')));break;
   case 'api':log('طلب API خارجي',await doApi(a));break;
   case 'sheets':sys('أُضيف صف في Google Sheets (محاكاة — بلا ربط فعلي).');log('Google Sheets','محاكاة','br');break;
   case 'subscribe':if(!S.flags.includes('مشترك بالجماعية'))S.flags.push('مشترك بالجماعية');renderKV();log('اشتراك بالجماعية');break;
   case 'unsubscribe':S.flags=S.flags.filter(f=>f!=='مشترك بالجماعية');renderKV();log('إلغاء الاشتراك بالجماعية');break;
   case 'delete_contact':sys('حُذف العميل التجريبي (محاكاة).');log('حذف العميل','محاكاة','br');break;
   case 'goto_flow':sys(`نُقل العميل إلى فلو «${esc(a.flow||'')}» (محاكاة التسليم — الفلو الآخر غير محمّل هنا).`);log('تشغيل فلو آخر',esc(a.flow||''),'br');break;
   case 'goto_step':{const nn=(flow.nodes||[]).find(x=>x.id===a.step);log('الانتقال لخطوة أخرى',nn?esc(nodeTitle(nn)):'حسب مسار الحواف','br');break;}
   case 'cancel_input':if(pending){const r=pending;pending=null;inp.disabled=true;sendBtn.disabled=true;r('');}log('إلغاء انتظار الإدخال');break;
   case 'format_date':{const d=new Date();const v=d.toLocaleDateString('ar-SA');if(a.field)S.fields[a.field]=v;renderKV();log('تنسيق تاريخ',v);break;}
   case 'random':{const v=String(Math.floor(1000+Math.random()*9000));if(a.field)S.fields[a.field]=v;renderKV();log('رقم عشوائي',v);break;}
   case 'char_count':{const v=String(S.lastInput.length);if(a.field)S.fields[a.field]=v;renderKV();log('عدّاد أحرف',v);break;}
   case 'pipelines':sys(`أُضيفت بطاقة «${esc(interp(a.deal||'')||'عميل جديد')}» في مسار <b>${esc(a.board||'المسار الرئيسي')}</b> (محاكاة).`);log('المسارات',esc(a.board||''),'br');break;
   case 'log_event':log('حدث مخصص',`<b>${esc(interp(a.event||''))}</b> — يظهر في التحليلات`,'br');break;
   case 'email_verified':log('البريد','عُيّن كموثّق ✓');break;
   case 'email_optin':if(!S.flags.includes('مشترك بالبريد'))S.flags.push('مشترك بالبريد');renderKV();log('البريد','Opt-In');break;
   case 'email_optout':S.flags=S.flags.filter(f=>f!=='مشترك بالبريد');renderKV();log('البريد','Opt-Out');break;
   case 'phone_verified':log('الجوال','عُيّن كموثّق ✓');break;
   case 'hangup':sys('📞 أُنهيت المكالمة.');log('المكالمات','إنهاء');break;
   case 'transfer_call':sys(`📞 حُوّلت المكالمة إلى <b>${esc(interp(a.to||'')||'الموظف المناوب')}</b>.`);log('المكالمات','تحويل');break;
   case 'call_recording':log('المكالمات','بدء التسجيل ⏺');break;
   case 'call_settings':log('المكالمات','تحديث الإعدادات');break;
   case 'trigger_zapier':case 'trigger_make':case 'trigger_pabbly':{const svc=a.kind==='trigger_zapier'?'Zapier':a.kind==='trigger_make'?'Make':'Pabbly';log('تشغيل '+svc,esc(a.hook||'')+' (محاكاة — بلا ربط فعلي)','br');break;}
   case 'appointment':sys(`📆 فُتحت جدولة الموعد «${esc(interp(a.service||'')||'حجز موعد')}» للعميل (محاكاة).`);log('جدولة موعد',esc(a.service||''));break;
   case 'questionnaires':sys(`📋 أُرسل الاستبيان «${esc(interp(a.q||'')||'تقييم الخدمة')}» (محاكاة).`);log('استبيان',esc(a.q||''));break;
   case 'find_locations':{if(a.field)S.fields[a.field]='فرع النرجس — 2.3 كم';renderKV();log('مواقع قريبة','فرع النرجس — 2.3 كم');break;}
   case 'external_step':sys(`🌐 فُتحت خطوة خارجية ${esc(a.url||'')} (محاكاة).`);log('خطوة خارجية',esc(a.url||''),'br');break;
   default:log(a.kind,'نوع غير معروف','er');
  }
 }
}
/* ——— الانتظار والمتابعة ——— */
const UNIT_SEC={'ثوانٍ':1,'دقائق':60,'ساعات':3600,'أيام':86400,'ثانية':1,'دقيقة':60,'ساعة':3600,'يوم':86400};
function scaledMs(val,unit){const real=(parseFloat(val)||1)*(UNIT_SEC[unit]||1);return{real,ms:Math.min(4000,Math.max(900,real*120))};}
async function execWait(n){
 const d=n.d||{};const{real,ms}=scaledMs(d.val,d.unit);
 await new Promise(res=>{
  const b=document.createElement('div');b.className='bub sys';
  b.innerHTML=`<span class="sim-waitchip">⏱ انتظار ${esc(d.val||'')} ${esc(d.unit||'')} (الحقيقي: ${real} ثانية — يُختصر في المحاكي) <button>تخطي</button></span>`;
  msgs.appendChild(b);scrollEnd();
  const t=setTimeout(()=>{b.remove();res();},ms);
  b.querySelector('button').onclick=()=>{clearTimeout(t);b.remove();res();};
 });
 log('انتظار',`${esc(d.val||'')} ${esc(d.unit||'')} — اكتمل`);
}
async function execFollowup(n){
 const d=n.d||{};const{real,ms}=scaledMs(d.after,d.unit);
 const replied=await new Promise(res=>{
  const b=document.createElement('div');b.className='bub sys';
  b.innerHTML=`<span class="sim-waitchip">⏳ بانتظار رد العميل ${esc(d.after||'')} ${esc(d.unit||'')} — لو ردّ الآن تُلغى المتابعة <button>محاكاة انتهاء المدة</button></span>`;
  msgs.appendChild(b);scrollEnd();
  const t=setTimeout(()=>{b.remove();res(false);},ms);
  const prev=pending;
  pending=(txt)=>{clearTimeout(t);b.remove();pending=prev;res(true);};
  inp.disabled=false;sendBtn.disabled=false;
  b.querySelector('button').onclick=()=>{clearTimeout(t);b.remove();pending=prev;res(false);};
 });
 if(replied){log('متابعة','ردّ العميل قبل انتهاء المدة — أُلغيت المتابعة','br');sys('ردّ العميل في الوقت المناسب — لن تُرسل رسالة المتابعة.');}
 else log('متابعة',`لم يردّ العميل خلال ${esc(d.after||'')} ${esc(d.unit||'')} — تُرسل المتابعة`);
}
/* ——— بلوك حجز الموعد ——— */
const AR_DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const AR_MONTHS=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
function arDay(dt){return AR_DAYS[dt.getDay()]+' '+dt.getDate()+' '+AR_MONTHS[dt.getMonth()];}
function fmtT(mins){const h=Math.floor(mins/60),m=mins%60;const ap=h<12?'ص':'م';let hh=h%12;if(hh===0)hh=12;return hh+':'+String(m).padStart(2,'0')+' '+ap;}
async function execBooking(n){
 const d=n.d||{};const daysN=parseInt(d.days_ahead)||5;const slot=parseInt(d.slot)||30;const svc=(d.service||'داخل المركز').trim();
 await typing(500);
 const allowed=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',').filter(x=>x!=='').map(Number);
 const excl=new Set(String(d.excl||'').split(',').map(x=>x.trim()).filter(Boolean));
 const ymd=dt=>dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
 const now=new Date();const days=[];
 let i0=0,skipWhy='';
 if((d.start||'today')==='tomorrow'){i0=1;skipWhy='بداية العرض: من الغد — اليوم الحالي لا يظهر للعميل';}
 else if(d.cutoff!==''&&d.cutoff!=null&&!isNaN(parseInt(d.cutoff))&&now.getHours()>=parseInt(d.cutoff)){i0=1;skipWhy=`وقت القطع: تجاوزنا الساعة ${d.cutoff}:00 — يُحسب اليوم كأنه يوم جديد ويبدأ العرض من الغد`;}
 for(let i=i0;days.length<daysN&&i<i0+21;i++){const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if((!allowed.length||allowed.includes(dt.getDay()))&&!excl.has(ymd(dt)))days.push(dt);}
 if(!days.length)for(let i=i0;i<i0+daysN;i++)days.push(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i));
 if(skipWhy)log('حجز موعد',skipWhy,'br');
 if(excl.size){const hit=[...excl].some(x=>{const t=new Date(x+'T12:00:00');return !isNaN(t);});if(hit)log('حجز موعد','أيام مستثناة بتواريخ محددة لا تظهر في القائمة','br');}
 const b1=botBub(`📅 <b>${esc(svc)}</b> — اختر اليوم المناسب لموعدك:`);
 const box1=document.createElement('div');box1.className='opts';b1.appendChild(box1);
 const dayIdx=await new Promise(res=>{
  days.forEach((dt,i)=>{const bn=document.createElement('button');bn.className='optbtn';bn.textContent=arDay(dt);
   bn.onclick=()=>{box1.querySelectorAll('.optbtn').forEach(o=>o.disabled=true);bn.classList.add('picked');res(i);};
   box1.appendChild(bn);});
 });
 if(!running)return;
 const day=days[dayIdx];const dayStr=arDay(day);meBub(dayStr);
 log('حجز موعد',`العميل اختار اليوم: ${esc(dayStr)}`);
 const startM=(parseInt(d.from)||10)*60,endM=(parseInt(d.to)||19)*60;
 const cap=parseInt(d.cap)||2;
 let counts={};try{counts=JSON.parse(localStorage.getItem('yorida-booking-counts')||'{}');}catch(e){}
 const ck=ts=>svc+'|'+dayStr+'|'+ts;
 const seed=m=>((day.getDate()+day.getMonth()*31+m/slot)%(cap+1));
 await typing(400);
 const b2=botBub(`🕐 الأوقات المتاحة يوم <b>${esc(dayStr)}</b>:`);
 const box2=document.createElement('div');box2.className='opts';box2.style.display='grid';box2.style.gridTemplateColumns='repeat(3,1fr)';b2.appendChild(box2);
 const tsel=await new Promise(res=>{
  let shown=0;
  const isToday=ymd(day)===ymd(new Date());const nowM=new Date().getHours()*60+new Date().getMinutes();
  for(let m=startM;m<endM;m+=slot){
   if(isToday&&m<=nowM)continue;
   const t=fmtT(m);const taken=seed(m)+(counts[ck(t)]||0);
   if(taken>=cap)continue;
   shown++;
   const bn=document.createElement('button');bn.className='optbtn';bn.textContent=t+' · متبقي '+(cap-taken);
   bn.onclick=()=>{box2.querySelectorAll('.optbtn').forEach(o=>o.disabled=true);bn.classList.add('picked');res(m);};
   box2.appendChild(bn);
  }
  if(!shown){box2.innerHTML='<div style="grid-column:1/-1;font-size:12px;color:var(--muted);padding:6px">لا توجد أوقات متاحة في هذا اليوم — اكتملت كل المواعيد.</div>';}
 });
 if(!running)return;
 const timeStr=fmtT(tsel);meBub(timeStr);
 const before=seed(tsel)+(counts[ck(timeStr)]||0);
 counts[ck(timeStr)]=(counts[ck(timeStr)]||0)+1;
 try{localStorage.setItem('yorida-booking-counts',JSON.stringify(counts));}catch(e){}
 const total=before+1;
 S.fields['booking_day']=dayStr;S.fields['booking_time']=timeStr;renderKV();
 log('حجز موعد',`حُفظ <b>{{booking_day}}</b> = ${esc(dayStr)} · <b>{{booking_time}}</b> = ${esc(timeStr)} — الحجز ${total} من ${cap} لهذا الموعد`);
 if(total>=cap)log('حجز موعد','اكتمل عدد هذا الموعد — سيُخفى تلقائياً من قائمة العملاء','br');
 await typing(400);
 botBub(`✅ تم حجز موعدك: <b>${esc(dayStr)}</b> — <b>${esc(timeStr)}</b><br><span style="font-size:11px;color:var(--muted)">${esc(svc)} · الحجز ${total} من أصل ${cap} لهذا الموعد</span>`);
}
async function execDayPick(n){
 const d=n.d||{};const daysN=parseInt(d.days_ahead)||5;const svc=(d.service||'داخل المركز').trim();
 await typing(500);
 const allowed=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',').filter(x=>x!=='').map(Number);
 const excl=new Set(String(d.excl||'').split(',').map(x=>x.trim()).filter(Boolean));
 const ymd=dt=>dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
 const now=new Date();const days=[];
 let i0=0,skipWhy='';
 if((d.start||'today')==='tomorrow'){i0=1;skipWhy='بداية العرض: من الغد — اليوم الحالي لا يظهر للعميل';}
 else if(d.cutoff!==''&&d.cutoff!=null&&!isNaN(parseInt(d.cutoff))&&now.getHours()>=parseInt(d.cutoff)){i0=1;skipWhy=`وقت القطع: تجاوزنا الساعة ${d.cutoff}:00 — يُحسب اليوم كيوم جديد ويبدأ العرض من الغد`;}
 for(let i=i0;days.length<daysN&&i<i0+21;i++){const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if((!allowed.length||allowed.includes(dt.getDay()))&&!excl.has(ymd(dt)))days.push(dt);}
 if(!days.length)for(let i=i0;i<i0+daysN;i++)days.push(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i));
 if(skipWhy)log('اختيار اليوم',skipWhy,'br');
 if(excl.size)log('اختيار اليوم','أيام مستثناة بتواريخ محددة لا تظهر في القائمة','br');
 const b1=botBub(`🗓 <b>${esc(svc)}</b> — اختر اليوم المناسب لموعدك:`);
 const box1=document.createElement('div');box1.className='opts';b1.appendChild(box1);
 const dayIdx=await new Promise(res=>{
  days.forEach((dt,i)=>{const bn=document.createElement('button');bn.className='optbtn';bn.textContent=arDay(dt);
   bn.onclick=()=>{box1.querySelectorAll('.optbtn').forEach(o=>o.disabled=true);bn.classList.add('picked');res(i);};
   box1.appendChild(bn);});
 });
 if(!running)return;
 const day=days[dayIdx];const dayStr=arDay(day);meBub(dayStr);
 S.fields['booking_day']=dayStr;S.fields['booking_date']=ymd(day);renderKV();
 log('اختيار اليوم',`العميل اختار: ${esc(dayStr)} — حُفظ <b>{{booking_day}}</b> = ${esc(dayStr)} · <b>{{booking_date}}</b> = ${ymd(day)}`);
 await typing(400);
 botBub(`✅ اخترت يوم <b>${esc(dayStr)}</b>`);
}
async function execTimePick(n){
 const d=n.d||{};const slot=parseInt(d.slot)||30;const cap=parseInt(d.cap)||2;
 const dayStr=(S.fields['booking_day']||'').trim();const dayDate=(S.fields['booking_date']||'').trim();
 if(!dayStr)log('اختيار الوقت','تنبيه: {{booking_day}} فارغ — ضع بلوك "اختيار اليوم" قبل هذا البلوك. سيعرض أوقات اليوم الحالي.','er');
 const startM=(parseInt(d.from)||10)*60,endM=(parseInt(d.to)||19)*60;
 const ymd=dt=>dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');
 const today=ymd(new Date());const isToday=!dayDate||dayDate===today;
 const dd=dayDate?new Date(dayDate+'T12:00:00'):new Date();
 let counts={};try{counts=JSON.parse(localStorage.getItem('yorida-booking-counts')||'{}');}catch(e){}
 const ck=ts=>(dayStr||today)+'|'+ts;
 const seed=m=>(((isNaN(dd.getDate())?1:dd.getDate())+dd.getMonth()*31+m/slot)%(cap+1));
 const nowD=new Date();const nowM=nowD.getHours()*60+nowD.getMinutes();
 if(isToday)log('اختيار الوقت','اليوم المختار هو اليوم الحالي — الأوقات الماضية لا تظهر للعميل','br');
 await typing(400);
 const b2=botBub(`🕐 الأوقات المتاحة يوم <b>${esc(dayStr||'اليوم الحالي')}</b>:`);
 const box2=document.createElement('div');box2.className='opts';box2.style.display='grid';box2.style.gridTemplateColumns='repeat(3,1fr)';b2.appendChild(box2);
 const tsel=await new Promise(res=>{
  let shown=0;
  for(let m=startM;m<endM;m+=slot){
   if(isToday&&m<=nowM)continue;
   const t=fmtT(m);const taken=seed(m)+(counts[ck(t)]||0);
   if(taken>=cap)continue;
   shown++;
   const bn=document.createElement('button');bn.className='optbtn';bn.textContent=t+' · متبقي '+(cap-taken);
   bn.onclick=()=>{box2.querySelectorAll('.optbtn').forEach(o=>o.disabled=true);bn.classList.add('picked');res(m);};
   box2.appendChild(bn);
  }
  if(!shown){box2.innerHTML='<div style="grid-column:1/-1;font-size:12px;color:var(--muted);padding:6px">لا توجد أوقات متاحة في هذا اليوم — اكتملت كل المواعيد.</div>';}
 });
 if(!running)return;
 const timeStr=fmtT(tsel);meBub(timeStr);
 const before=seed(tsel)+(counts[ck(timeStr)]||0);
 counts[ck(timeStr)]=(counts[ck(timeStr)]||0)+1;
 try{localStorage.setItem('yorida-booking-counts',JSON.stringify(counts));}catch(e){}
 const total=before+1;
 S.fields['booking_time']=timeStr;renderKV();
 log('اختيار الوقت',`حُفظ <b>{{booking_time}}</b> = ${esc(timeStr)} — الحجز ${total} من ${cap} لهذا الموعد`);
 if(total>=cap)log('اختيار الوقت','اكتمل عدد هذا الموعد — سيُخفى تلقائياً من قائمة العملاء','br');
 await typing(400);
 botBub(`✅ تم حجز موعدك: <b>${esc(dayStr||'')}</b> — <b>${esc(timeStr)}</b><br><span style="font-size:11px;color:var(--muted)">الحجز ${total} من أصل ${cap} لهذا الموعد</span>`);
}
/* ——— الحلقة الرئيسية ——— */
async function runFrom(id){
 let cur=id, hops=0;
 while(cur&&running){
  if(++hops>250){sys('أُوقف التنفيذ: تجاوز 250 خطوة (حلقة محتملة في الفلو).');log('إيقاف حماية','حلقة محتملة','er');break;}
  const n=flow.nodes.find(x=>x.id===cur);
  if(!n)break;
  const T=(typeof TYPES!=='undefined'?TYPES[n.type]:null)||{n:n.type};
  let port=null;
  switch(n.type){
   case 'start':log('بداية الفلو',esc(n.d.trigger||'أول رسالة'));cur=nextOf(cur);continue;
   case 'note':cur=nextOf(cur);continue;
   case 'msg':{
    const r=await execMsg(n);
    if(!running)return;
    log('إرسال رسالة',(n.d.channel||'WhatsApp')+(r!=null?` — اختار العميل الخيار ${r+1}`:''));
    cur=nextOf(cur,r===null?null:(r===undefined?null:r));
    continue;
   }
   case 'setvar':{
    const d=n.d||{};const name=(d.varname||'').trim();const nw=new Date();const pd=x=>String(x).padStart(2,'0');
    const fd=dt=>dt.getFullYear()+'-'+pd(dt.getMonth()+1)+'-'+pd(dt.getDate());let v='';
    switch(d.expr){
     case 'now':v=fd(nw)+' '+pd(nw.getHours())+':'+pd(nw.getMinutes());break;
     case 'today':v=fd(nw);break;
     case 'tomorrow':v=fd(new Date(nw.getTime()+864e5));break;
     case 'yesterday':v=fd(new Date(nw.getTime()-864e5));break;
     case 'random_id':v='id-'+Math.random().toString(36).slice(2,10);break;
     case 'contact_name':v='سعود العنزي';break;
     case 'contact_phone':v='+966500000000';break;
     default:v=interp(d.value||'');
    }
    if(name){S.fields[name]=v;renderKV();}
    log('تعيين متغير',`<b>{{${esc(name||'؟')}}}</b> = ${esc(v)}`,'br');
    cur=nextOf(cur);continue;
   }
   case 'condition':{
    const conds=n.d.conds||[];
    const res=conds.length?(n.d.all?conds.every(evalCond):conds.some(evalCond)):true;
    log('شرط',conds.map(c=>`${esc(c.field)} ${esc(c.op)} «${esc(c.value||'')}»`).join(n.d.all?' AND ':' OR ')+` → <b>${res?'تحقق ✓':'لم يتحقق ✗'}</b>`,'br');
    cur=nextOf(cur,res?0:1);continue;
   }
   case 'wait':await execWait(n);cur=nextOf(cur);continue;
   case 'followup':await execFollowup(n);cur=nextOf(cur);continue;
   case 'split':{
    const vs=n.d.variants||[{pct:100}];
    let r=Math.random()*100, idx=vs.length-1, acc=0;
    for(let i=0;i<vs.length;i++){acc+=+vs[i].pct||0;if(r<acc){idx=i;break;}}
    log('توزيع عشوائي',`سحب عشوائي → المسار ${idx+1} (${+vs[idx].pct||0}%)`,'br');
    cur=nextOf(cur,idx);continue;
   }
   case 'booking':await execBooking(n);if(!running)return;cur=nextOf(cur);continue;
   case 'daypick':await execDayPick(n);if(!running)return;cur=nextOf(cur);continue;
   case 'timepick':await execTimePick(n);if(!running)return;cur=nextOf(cur);continue;
   case 'actions':await execActions(n);cur=nextOf(cur);continue;
   case 'email':{
    const d=n.d||{};
    sys(`✉️ <b>بريد مُرسل (محاكاة)</b><br>من: ${esc(interp(d.from||''))} — إلى: ${esc(interp(d.to||''))}<br>الموضوع: ${esc(interp(d.subject||''))}${d.headline?`<br>العنوان: ${esc(interp(d.headline))}`:''}`);
    log('إرسال بريد','محاكاة — لا يوجد خادم بريد في الديمو','br');
    cur=nextOf(cur);continue;
   }
   case 'landing':{
    sys(`🌐 <b>صفحة هبوط</b> مرتبطة بالفلو — في النسخة الحقيقية تُنشر برابط عام.<br><a href="landing.html" style="color:var(--accent)">فتح المعاينة التجريبية ↗</a>`);
    log('صفحة هبوط','رابط معاينة تجريبي','br');
    cur=nextOf(cur);continue;
   }
   case 'startflow':{
    const fname=(n.d.flow||'').trim();
    if(fname&&fname===flow.name){log('تشغيل فلو',`«${esc(fname)}» هو الفلو الحالي — أُعيد من البداية`,'br');cur=(flow.nodes.find(x=>x.type==='start')||{}).id;continue;}
    sys(`🔁 نُقل العميل إلى فلو «${esc(fname||'؟')}» — محاكاة التسليم (الفلو الآخر غير محمّل في هذه الصفحة).`);
    log('تشغيل فلو',esc(fname||''),'br');
    cur=nextOf(cur);continue;
   }
   default:log(T.n,'نوع غير قابل للتنفيذ بعد','er');cur=nextOf(cur);continue;
  }
 }
 if(running){sys('<b>انتهى الفلو</b> — اضغط «إعادة التشغيل» للتجربة من جديد.');log('اكتمل التنفيذ',`${stepN} خطوة خلال ${((performance.now()-runT0)/1000).toFixed(1)} ث ✓`);}
 running=false;const ka=kwAny();inp.disabled=!ka;sendBtn.disabled=!ka;if(ka)inp.placeholder='اكتب رد العميل أو كلمة مفتاحية…';
}
/* ——— الفتح والإغلاق ——— */
function openSim(){
 if(typeof flow==='undefined'||!flow||!(flow.nodes||[]).length){toast('الفلو فارغ — أضف بلوكات أولاً');return;}
 if(!flow.nodes.some(n=>n.type==='start')){toast('أضف بلوك «بداية الفلو» أولاً');return;}
 $('simflow').textContent=flow.name||'فلو تجريبي';
 wrap.classList.add('open');
 startRun();
}
function startRun(){
 running=false;if(pending){const r=pending;pending=null;r('');}
 msgs.innerHTML='';logEl.innerHTML='';S=newState();renderKV();
 inp.value='';inp.disabled=true;sendBtn.disabled=true;
 running=true;runT0=performance.now();stepN=0;
 sys(`بدأت المحاكاة — المحفز: <b>${esc((flow.nodes.find(n=>n.type==='start').d.trigger)||'أول رسالة')}</b>`);
 const stNode=flow.nodes.find(n=>n.type==='start');
 runFrom(stNode.id);
}
function closeSim(){running=false;if(pending){const r=pending;pending=null;r('');}wrap.classList.remove('open');}
$('simrestart').onclick=startRun;
$('simclose').onclick=closeSim;
$('simback').onclick=closeSim;
window.openFlowSimulator=openSim;
const btn=document.getElementById('simbtn');
if(btn)btn.onclick=openSim;
})();
