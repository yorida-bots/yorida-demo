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
/* خريطة الحقول: تسمية عربية ← مفتاح داخلي */
const FIELD_MAP={'الاسم':'__name','المصدر':'__source','الوسوم':'__tags','معين إلى':'__assigned','الحي':'district','رقم الطلب':'order_no','نوع السيارة':'car_type'};
const FIELD_LABEL={district:'الحي',order_no:'رقم الطلب',car_type:'نوع السيارة',customer_name:'اسم العميل',booking_ref:'مرجع الحجز',total_fees:'إجمالي الرسوم'};
function fieldVal(c,key){
 if(key==='__name')return c.name;if(key==='__source')return c.source;if(key==='__tags')return c.tags.join('،');if(key==='__assigned')return c.assigned;
 return c.fields[key]??'';
}
function match(c){
 const q=$('q').value.trim();
 if(q&&!(c.name.includes(q)||c.phone.includes(q)))return false;
 for(const cd of conds){
  const v=String(fieldVal(c,FIELD_MAP[cd.field]??cd.field));
  const x=cd.value;
  if(cd.op==='يساوي'&&v!==x)return false;
  if(cd.op==='لا يساوي'&&v===x)return false;
  if(cd.op==='يحتوي'&&!v.includes(x))return false;
  if(cd.op==='له قيمة'&&!v.trim())return false;
  if(cd.op==='بلا قيمة'&&v.trim())return false;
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
let C_FIELDS=Object.keys(FIELD_MAP);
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
 else if(act==='field')openModal('تعيين حقل مخصص',`<label>الحقل</label><select id="mf">${FIELDS.map(f=>`<option value="${f}">${FIELD_LABEL[f]||f}</option>`).join('')}</select><label>القيمة</label><input id="mv" placeholder="القيمة …">`,()=>{const f=$('mf').value,v=$('mv').value;selArr.forEach(i=>contacts[i].fields[f]=v);toast(`عُيّن ${FIELD_LABEL[f]||f} لـ ${selArr.length} عميل`);sel.clear();render();});
 else if(act==='delete')openModal('حذف العميل',`<div style="font-size:13px;color:var(--muted);line-height:1.8">سيُحذف ${selArr.length} عميل من القائمة التجريبية. متأكد؟</div>`,()=>{contacts=contacts.filter((c,i)=>!sel.has(i));toast(`حُذف ${selArr.length} عميل`);sel.clear();render();});
 else if(act==='export')exportFlow(selArr);
 else if(act==='import'){$('csvfile').click();}
 else if(act==='more')toast('خيارات إضافية: دمج المكرر، تحديث آخر ظهور — قريباً في الديمو');
});
/* ——— التصدير: Excel أو CSV ——— */
function rowsFor(selArr){
 return selArr.map(i=>{const c=contacts[i];return {
  'الاسم':c.name,'الجوال':c.phone,'المصدر':c.source,'الوسوم':c.tags.join('|'),'معين إلى':c.assigned,'آخر ظهور':c.seen,'التاريخ':c.date,
  'الحي':c.fields.district||'','رقم الطلب':c.fields.order_no||'','نوع السيارة':c.fields.car_type||''};});
}
function exportFlow(selArr){
 openModal('تصدير البيانات',`<div style="font-size:12.5px;color:var(--muted);margin-bottom:10px">سيُصدَّر ${selArr.length} عميل بكل الحقول المخصصة. اختر صيغة الملف:</div>
 <div style="display:flex;gap:8px"><button class="btn" id="xxls" style="flex:1">⬇ ملف Excel (.xlsx)</button><button class="btn ghost" id="xcsv" style="flex:1">⬇ ملف CSV</button></div>`,()=>{});
 document.querySelector('#cmodal .row').style.display='none';
 $('xxls').onclick=()=>{
  const ws=XLSX.utils.json_to_sheet(rowsFor(selArr));
  const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,'جهات الاتصال');
  XLSX.writeFile(wb,'yorida-contacts.xlsx');
  $('cmodal').classList.remove('open');toast(`صُدّر ${selArr.length} عميل كملف Excel`);
 };
 $('xcsv').onclick=()=>{
  const rows=rowsFor(selArr),hdr=Object.keys(rows[0]||{});
  const csv=hdr.join(',')+'\n'+rows.map(r=>hdr.map(h=>`"${String(r[h]??'').replace(/"/g,'""')}"`).join(',')).join('\n');
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv'}));a.download='yorida-contacts.csv';a.click();
  $('cmodal').classList.remove('open');toast(`صُدّر ${selArr.length} عميل كملف CSV`);
 };
}
/* ——— الاستيراد: Excel/CSV مع مطابقة الأعمدة ——— */
const MAP_OPTS=[['ignore','تجاهل'],['name','الاسم'],['phone','الجوال'],['tags','الوسوم'],['assigned','معين إلى'],['district','الحي'],['order_no','رقم الطلب'],['car_type','نوع السيارة']];
function guessMap(h){
 const s=String(h).toLowerCase();
 if(/name|اسم/.test(s))return'name';
 if(/order|طلب/.test(s))return'order_no';
 if(/district|حي/.test(s))return'district';
 if(/car|سيارة/.test(s))return'car_type';
 if(/phone|mobile|جوال|هاتف/.test(s)||s==='رقم')return'phone';
 if(/tag|وسم/.test(s))return'tags';
 if(/assign|معين/.test(s))return'assigned';
 return'ignore';
}
$('csvfile').onchange=e=>{
 const f=e.target.files[0];if(!f)return;
 const r=new FileReader();
 r.onload=()=>{
  let data;
  try{
   const bytes=new Uint8Array(r.result);
   let wb;
   if(bytes[0]===0x50&&bytes[1]===0x4B){wb=XLSX.read(r.result,{type:'array'});}
   else{const txt=new TextDecoder('utf-8').decode(r.result).replace(/^\uFEFF/,'');wb=XLSX.read(txt,{type:'string'});}
   data=XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{defval:''});
  }catch(err){toast('تعذّر قراءة الملف — تأكد أنه Excel أو CSV');return;}
  if(!data.length){toast('الملف فارغ');return;}
  const cols=Object.keys(data[0]);
  openModal('استيراد جهات اتصال',`<div style="font-size:12.5px;color:var(--muted);margin-bottom:6px">وُجد ${data.length} صف في «${f.name}». طابق كل عمود مع حقله:</div>
   ${cols.map((c,ci)=>`<div style="display:flex;align-items:center;gap:8px;margin-top:8px"><span style="flex:1;font-size:12.5px;font-weight:800">${esc(c)}</span><select data-map="${ci}" style="flex:1">${MAP_OPTS.map(o=>`<option value="${o[0]}" ${guessMap(c)===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>`).join('')}
   <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border)"><label style="font-size:12px;font-weight:800;color:var(--muted)">وسم يُضاف لكل جهات الاتصال المستوردة <span style="color:var(--faint)">(اختياري)</span></label>
   <select id="imptag" style="width:100%;margin-top:6px"><option value="">بدون وسم</option>${TAGS.map(t=>`<option>${t}</option>`).join('')}<option value="__new">＋ وسم جديد…</option></select>
   <input id="imptagnew" placeholder="اسم الوسم الجديد" style="display:none;width:100%;margin-top:8px"></div>
   <div style="margin-top:10px"><label style="font-size:12px;font-weight:800;color:var(--muted)">تعيين قيمة حقل مخصص لكل المستوردين <span style="color:var(--faint)">(اختياري)</span></label>
   <div style="display:flex;gap:8px;margin-top:6px"><select id="impfield" style="flex:1"><option value="">بدون</option>${FIELDS.map(f=>`<option value="${f}">${FIELD_LABEL[f]||f}</option>`).join('')}<option value="__new">＋ حقل جديد…</option></select><input id="impfieldval" placeholder="القيمة" style="flex:1"></div>
   <input id="impfieldnew" placeholder="اسم الحقل الجديد (مثال: مصدر الحملة)" style="display:none;width:100%;margin-top:8px"></div>`,()=>{
   const mapping={};
   document.querySelectorAll('[data-map]').forEach(s=>mapping[cols[+s.dataset.map]]=s.value);
   if(!Object.values(mapping).includes('phone')&&!Object.values(mapping).includes('name')){toast('طابق عمود الجوال أو الاسم على الأقل');return;}
   let impTag=$('imptag')?$('imptag').value:'';
   if(impTag==='__new'){impTag=($('imptagnew').value||'').trim();if(!impTag){toast('اكتب اسم الوسم الجديد أو اختر «بدون وسم»');return;}}
   if(impTag&&!TAGS.includes(impTag))TAGS.push(impTag);
   let impF=$('impfield')?$('impfield').value:'',impFV='';
   if(impF){impFV=($('impfieldval').value||'').trim();if(!impFV){toast('اكتب قيمة الحقل أو اختر «بدون»');return;}}
   if(impF==='__new'){
    const lbl=($('impfieldnew').value||'').trim();if(!lbl){toast('اكتب اسم الحقل الجديد');return;}
    impF='f'+Date.now().toString(36);
    FIELDS.push(impF);FIELD_LABEL[impF]=lbl;FIELD_MAP[lbl]=impF;MAP_OPTS.push([impF,lbl]);if(!C_FIELDS.includes(lbl))C_FIELDS.push(lbl);
   }
   let added=0;
   data.forEach(row=>{
    const c={name:'',phone:'',source:'استيراد ملف',tags:[],assigned:'غير معيّن',seen:'—',date:new Date().toLocaleDateString('en-GB'),fields:{}};
    for(const col in mapping){
     const t=mapping[col],v=String(row[col]).trim();if(!v)continue;
     if(t==='name')c.name=v;
     else if(t==='phone')c.phone=v.replace(/[^0-9+]/g,'');
     else if(t==='tags')c.tags=v.split(/[|,،]/).map(x=>x.trim()).filter(Boolean);
     else if(t==='assigned')c.assigned=v;
     else if(t!=='ignore')c.fields[t]=v;
    }
    if(c.name||c.phone){if(!c.name)c.name='عميل '+c.phone.slice(-4);if(impTag&&!c.tags.includes(impTag))c.tags.push(impTag);if(impF&&impFV)c.fields[impF]=impFV;contacts.push(c);added++;}
   });
   toast(`استُورد ${added} عميل من الملف${impTag?` بوسم «${impTag}»`:''}${impF&&impFV?` — ${FIELD_LABEL[impF]||impF}: ${impFV}`:''}`);render();
  });
  $('imptag').onchange=()=>{const nw=$('imptag').value==='__new';$('imptagnew').style.display=nw?'block':'none';if(nw)$('imptagnew').focus();};
  $('impfield').onchange=()=>{const nw=$('impfield').value==='__new';$('impfieldnew').style.display=nw?'block':'none';if(nw)$('impfieldnew').focus();};
 };
 r.readAsArrayBuffer(f);e.target.value='';
};
$('addbtn').onclick=()=>openModal('إنشاء جهة اتصال جديدة',`<label>الجوال</label><input id="mp" placeholder="9665xxxxxxxx" style="direction:ltr;text-align:right"><label>البريد الإلكتروني <span style="color:var(--faint)">(اختياري)</span></label><input id="me" placeholder="email@example.com" style="direction:ltr;text-align:right"><label>الاسم الأول <span style="color:var(--faint)">(اختياري)</span></label><input id="mf" placeholder="الاسم الأول"><label>اسم العائلة <span style="color:var(--faint)">(اختياري)</span></label><input id="ml" placeholder="اسم العائلة"><label>الجنس</label><select id="mg"><option>غير معروف</option><option>ذكر</option><option>أنثى</option></select>`,()=>{
 const p=$('mp').value.trim();if(!p){toast('اكتب رقم الجوال أولاً');return;}
 const n=[$('mf').value.trim(),$('ml').value.trim()].filter(Boolean).join(' ')||'عميل '+p.slice(-4);
 contacts.unshift({name:n,phone:p,source:'إضافة يدوية',tags:[],assigned:'غير معيّن',seen:'الآن',date:new Date().toLocaleDateString('en-GB'),fields:{}});
 toast('أُضيف «'+n+'»');render();
});
/* استعادة صف أزرار المودال بعد نافذة التصدير */
new MutationObserver(()=>{const row=document.querySelector('#cmodal .row');if(row&&row.style.display==='none'&&!$('xxls'))row.style.display='';}).observe($('cmb'),{childList:true});
document.querySelector('#cmodal .row #cmok').textContent='متابعة';
$('checkall').onchange=()=>{const all=$('checkall').checked;contacts.forEach((c,i)=>{if(match(c)){all?sel.add(i):sel.delete(i);}});render();};
$('clearSel').onclick=()=>{sel.clear();render();};
renderConds();render();
