/* يوريدا — جهات الاتصال (بنية كرزون، وظائف حقيقية على بيانات تجريبية) */
const WA='<svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
const ADMINS=['غير معيّن','إبراهيم','فريق المندوبين','سارة (خدمة العملاء)'];
const TAGS=['عميل جديد','بلاغ سطحة','VIP','متابعة'];
const FIELDS=['district','order_no','car_type','customer_name','booking_ref','total_fees'];
let contacts=[
 {name:'سعود العنزي',phone:'966541112233',source:'رسالة واردة',tags:['بلاغ سطحة'],assigned:'إبراهيم',seen:'قبل 4 دقائق',date:'10/12/2026',fields:{district:'النرجس',order_no:'CTC-1426'}},
 {name:'أم محمد',phone:'966559998877',source:'رسالة واردة',tags:['عميل جديد'],assigned:'غير معيّن',seen:'قبل 9 دقائق',date:'10/12/2026',fields:{district:'العارض'}},
 {name:'خالد الدوسري',phone:'966501234567',source:'رسالة جماعية',tags:['VIP'],assigned:'سارة (خدمة العملاء)',seen:'قبل ساعة',date:'09/12/2026',fields:{district:'الياسمين',order_no:'CTC-1398'}},
 {name:'ريم الشمري',phone:'966567654321',source:'صفحة هبوط',tags:[],assigned:'غير معيّن',seen:'قبل ساعتين',date:'09/12/2026',fields:{district:'العارض'}},
 {name:'فهد القحطاني',phone:'966533344455',source:'رسالة واردة',tags:['بلاغ سطحة','متابعة'],assigned:'فريق المندوبين',seen:'أمس',date:'08/12/2026',fields:{district:'الملقا',car_type:'متوسطة (SUV)'}},
 {name:'نورة العتيبي',phone:'966544455566',source:'QR كود',tags:['عميل جديد'],assigned:'غير معيّن',seen:'أمس',date:'08/12/2026',fields:{}},
 {name:'عبدالله المطيري',phone:'966577788899',source:'رسالة واردة',tags:[],assigned:'إبراهيم',seen:'قبل يومين',date:'07/12/2026',fields:{district:'الروضة'}},
 {name:'لمى السبيعي',phone:'966588899900',source:'رسالة جماعية',tags:['متابعة'],assigned:'سارة (خدمة العملاء)',seen:'قبل 3 أيام',date:'06/12/2026',fields:{district:'النرجس'}},
];
let sel=new Set(), conds=[];
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;');
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1800);}
function match(c){
 const q=$('q').value.trim();
 if(q&&!(c.name.includes(q)||c.phone.includes(q)))return false;
 for(const cd of conds){
  const v=cd.field==='الاسم'?c.name:cd.field==='المصدر'?c.source:cd.field==='الوسوم'?c.tags.join('،'):cd.field==='معين إلى'?c.assigned:(c.fields[cd.field]??'');
  const x=cd.value;
  if(cd.op==='يساوي'&&v!==x)return false;
  if(cd.op==='لا يساوي'&&v===x)return false;
  if(cd.op==='يحتوي'&&!String(v).includes(x))return false;
  if(cd.op==='له قيمة'&&!String(v).trim())return false;
  if(cd.op==='بلا قيمة'&&String(v).trim())return false;
 }
 return true;
}
function render(){
 const rows=contacts.map((c,i)=>({c,i})).filter(o=>match(o.c));
 $('rows').innerHTML=rows.map(o=>{const c=o.c;return `<tr data-i="${o.i}" class="${sel.has(o.i)?'sel':''}">
  <td><input type="checkbox" data-chk="${o.i}" ${sel.has(o.i)?'checked':''}></td>
  <td><div class="cname"><div class="cav">${esc(c.name[0]||'؟')}<span class="wa">${WA}</span></div><div class="cnm"><div class="nm">${esc(c.name)}</div><div class="ph">${esc(c.phone)}</div></div></div></td>
  <td><span class="srcchip">${esc(c.source)}</span></td>
  <td>${c.tags.map(t=>`<span class="chip" style="margin-left:4px">${esc(t)}</span>`).join('')||'<span class="dimc">—</span>'}</td>
  <td><select class="asgselect" data-asg="${o.i}">${ADMINS.map(a=>`<option ${a===c.assigned?'selected':''}>${a}</option>`).join('')}</select></td>
  <td class="dimc">${esc(c.seen)}</td><td class="dimc">${esc(c.date)}</td></tr>`;}).join('')||'<tr><td colspan="7" style="text-align:center;color:var(--faint);padding:26px">لا نتائج مطابقة</td></tr>';
 $('total').textContent=`الإجمالي ${contacts.length} عميل (تجريبي)`;
 $('selcount').textContent=`محدد ${sel.size} من ${contacts.length}`;
 $('selbar').classList.toggle('show',sel.size>0);
 $('actsbtn').disabled=sel.size===0;
 $('checkall').checked=rows.length>0&&rows.every(o=>sel.has(o.i));
 document.querySelectorAll('[data-chk]').forEach(ch=>ch.onchange=()=>{ch.checked?sel.add(+ch.dataset.chk):sel.delete(+ch.dataset.chk);render();});
 document.querySelectorAll('[data-asg]').forEach(s=>s.onchange=()=>{contacts[+s.dataset.asg].assigned=s.value;toast('عُيّنت المحادثة إلى '+s.value);render();});
 document.querySelectorAll('#rows tr').forEach(tr=>tr.onclick=e=>{if(e.target.closest('input,select'))return;const i=+tr.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);render();});
}
/* ——— الفلترة ——— */
const C_FIELDS=['الاسم','المصدر','الوسوم','معين إلى','district','order_no','car_type'];
const C_OPS=['يحتوي','يساوي','لا يساوي','له قيمة','بلا قيمة'];
function renderConds(){
 $('conds').innerHTML=conds.map((cd,i)=>`<div class="fcond">
  <select data-cf="${i}">${C_FIELDS.map(f=>`<option ${f===cd.field?'selected':''}>${f}</option>`).join('')}</select>
  <select data-co="${i}">${C_OPS.map(o=>`<option ${o===cd.op?'selected':''}>${o}</option>`).join('')}</select>
  <input data-cv="${i}" value="${esc(cd.value)}" placeholder="القيمة …" ${['له قيمة','بلا قيمة'].includes(cd.op)?'disabled':''}>
  <button class="x" data-cx="${i}">✕</button></div>`).join('');
 document.querySelectorAll('[data-cf]').forEach(s=>s.onchange=()=>{conds[+s.dataset.cf].field=s.value;render();});
 document.querySelectorAll('[data-co]').forEach(s=>s.onchange=()=>{conds[+s.dataset.co].op=s.value;renderConds();render();});
 document.querySelectorAll('[data-cv]').forEach(inp=>inp.oninput=()=>{conds[+inp.dataset.cv].value=inp.value;render();});
 document.querySelectorAll('[data-cx]').forEach(b=>b.onclick=()=>{conds.splice(+b.dataset.cx,1);renderConds();render();});
}
$('addcond').onclick=()=>{conds.push({field:'الاسم',op:'يحتوي',value:''});renderConds();};
$('filterbtn').onclick=()=>{$('fpanel').classList.toggle('open');};
$('q').oninput=render;
/* ——— الإجراءات ——— */
const menu=$('actsmenu');
$('actsbtn').onclick=e=>{e.stopPropagation();menu.classList.toggle('open');};
document.addEventListener('click',e=>{if(!e.target.closest('.ddwrap'))menu.classList.remove('open');});
function openModal(title,bodyHtml,onOk){
 $('cmt').textContent=title;$('cmb').innerHTML=bodyHtml;
 $('cmodal').classList.add('open');
 $('cmok').onclick=()=>{onOk();$('cmodal').classList.remove('open');};
 $('cmcancel').onclick=()=>$('cmodal').classList.remove('open');
}
menu.querySelectorAll('button').forEach(b=>b.onclick=()=>{
 menu.classList.remove('open');
 const act=b.dataset.act, selArr=[...sel];
 if(act==='assign')openModal('تعيين المحادثة لأدمن',`<label>الأدمن</label><select id="mv">${ADMINS.filter(a=>a!=='غير معيّن').map(a=>`<option>${a}</option>`).join('')}</select>`,()=>{selArr.forEach(i=>contacts[i].assigned=$('mv').value);toast(`عُيّن ${selArr.length} عميل إلى ${$('mv')?$('mv').value:''}`);sel.clear();render();});
 else if(act==='tag')openModal('إضافة وسم',`<label>الوسم</label><select id="mv">${TAGS.map(t=>`<option>${t}</option>`).join('')}</select>`,()=>{const t=$('mv').value;selArr.forEach(i=>{if(!contacts[i].tags.includes(t))contacts[i].tags.push(t);});toast(`أُضيف وسم «${t}» إلى ${selArr.length} عميل`);sel.clear();render();});
 else if(act==='field')openModal('تعيين حقل مخصص',`<label>الحقل</label><select id="mf">${FIELDS.map(f=>`<option>${f}</option>`).join('')}</select><label>القيمة</label><input id="mv" placeholder="القيمة …">`,()=>{const f=$('mf').value,v=$('mv').value;selArr.forEach(i=>contacts[i].fields[f]=v);toast(`عُيّن ${f} لـ ${selArr.length} عميل`);sel.clear();render();});
 else if(act==='delete')openModal('حذف العميل',`<div style="font-size:13px;color:var(--muted);line-height:1.8">سيُحذف ${selArr.length} عميل من القائمة التجريبية. متأكد؟</div>`,()=>{contacts=contacts.filter((c,i)=>!sel.has(i));toast(`حُذف ${selArr.length} عميل`);sel.clear();render();});
 else if(act==='export'){
  const hdr='name,phone,source,tags,assigned,last_seen,date\n';
  const csv=hdr+selArr.map(i=>{const c=contacts[i];return [c.name,c.phone,c.source,c.tags.join('|'),c.assigned,c.seen,c.date].map(x=>`"${String(x).replace(/"/g,'""')}"`).join(',');}).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='yorida-contacts.csv';a.click();
  toast(`صُدّر ${selArr.length} عميل كملف CSV`);
 }else if(act==='import'){$('csvfile').click();}
 else if(act==='more')toast('خيارات إضافية: دمج المكرر، تحديث آخر ظهور — قريباً في الديمو');
});
$('csvfile').onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 const r=new FileReader();
 r.onload=()=>{
  const lines=String(r.result).split(/\r?\n/).filter(Boolean);
  let added=0;
  lines.slice(1).forEach(l=>{const p=l.split(',').map(x=>x.replace(/^"|"$/g,'').trim());if(p[0]){contacts.push({name:p[0],phone:p[1]||'',source:p[2]||'استيراد CSV',tags:p[3]?p[3].split('|'):[],assigned:p[4]||'غير معيّن',seen:p[5]||'—',date:p[6]||new Date().toLocaleDateString('en-GB'),fields:{}});added++;}});
  toast(`استُورد ${added} عميل من الملف`);render();
 };
 r.readAsText(f);e.target.value='';
};
$('addbtn').onclick=()=>openModal('إنشاء جهة اتصال جديدة',`<label>الجوال</label><input id="mp" placeholder="9665xxxxxxxx" style="direction:ltr;text-align:right"><label>البريد الإلكتروني <span style="color:var(--faint)">(اختياري)</span></label><input id="me" placeholder="email@example.com" style="direction:ltr;text-align:right"><label>الاسم الأول <span style="color:var(--faint)">(اختياري)</span></label><input id="mf" placeholder="الاسم الأول"><label>اسم العائلة <span style="color:var(--faint)">(اختياري)</span></label><input id="ml" placeholder="اسم العائلة"><label>الجنس</label><select id="mg"><option>غير معروف</option><option>ذكر</option><option>أنثى</option></select>`,()=>{
 const p=$('mp').value.trim();if(!p){toast('اكتب رقم الجوال أولاً');return;}
 const n=[$('mf').value.trim(),$('ml').value.trim()].filter(Boolean).join(' ')||'عميل '+p.slice(-4);
 contacts.unshift({name:n,phone:p,source:'إضافة يدوية',tags:[],assigned:'غير معيّن',seen:'الآن',date:new Date().toLocaleDateString('en-GB'),fields:{}});
 toast('أُضيف «'+n+'»');render();
});
document.querySelector('#cmodal .row #cmok').textContent='متابعة';
$('checkall').onchange=()=>{const all=$('checkall').checked;contacts.forEach((c,i)=>{if(match(c)){all?sel.add(i):sel.delete(i);}});render();};
$('clearSel').onclick=()=>{sel.clear();render();};
renderConds();render();
