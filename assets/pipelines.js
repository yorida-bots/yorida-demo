/* يوريدا — المسارات (نفس كرزون: قائمة + إضافة بقوالب + لوحة مراحل داخلية) */
const $=id=>document.getElementById(id);
function toast(m){const t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(t._x);t._x=setTimeout(()=>t.classList.remove('show'),1900);}
const COLORS=['#1b6b58','#2e8a70','#b8860b','#c0392b','#4a6fa5','#7a4a8f','#3d8a8a'];
const TPLS=[
 {icon:'🤝',name:'مركز الفرص',desc:'يمكنك تخصيص المسار لاحقاً.',stages:['فرصة جديدة','تم التواصل','مؤهل','تم الحجز','مكتمل']},
 {icon:'🛟',name:'مركز الدعم',desc:'يمكنك تخصيص المسار لاحقاً.',stages:['بلاغ جديد','قيد المعالجة','بانتظار العميل','محلول']},
 {icon:'▦',name:'مسار مخصص',desc:'يمكنك تخصيص المسار لاحقاً.',stages:['المرحلة 1','المرحلة 2','المرحلة 3']},
];
let pipes=[
 {id:1,name:'مركز الفرص',stages:['فرصة جديدة','تم التواصل','مؤهل','تم الحجز','مكتمل'].map((n,i)=>({id:'s'+i,name:n,cards:[]}))},
 {id:2,name:'متابعة طلبات السطحة',stages:[
  {id:'a',name:'طلب جديد',cards:[{name:'أبو فهد',phone:'+966 55 234 8890',tag:'CTC-1042'},{name:'نورة العتيبي',phone:'+966 56 778 1204',tag:'CTC-1043'}]},
  {id:'b',name:'تم التواصل',cards:[{name:'خالد المطيري',phone:'+966 54 901 3327',tag:'CTC-1038'}]},
  {id:'c',name:'في الطريق',cards:[{name:'سطحة النرجس — أبو ريان',phone:'+966 50 611 4478',tag:'CTC-1035'}]},
  {id:'d',name:'تم التوصيل',cards:[{name:'م. سلطان',phone:'+966 53 802 9915',tag:'CTC-1029'}]},
 ]},
];
let cur=null, menuFor=null;
function cnt(p){return p.stages.reduce((a,s)=>a+s.cards.length,0);}
/* ——— القائمة ——— */
function renderList(){
 $('rows').innerHTML=pipes.map(p=>`<tr data-id="${p.id}">
   <td style="font-weight:800;">${p.name}</td>
   <td>${cnt(p)}</td>
   <td><button class="rowdots" data-id="${p.id}" style="border:none;background:transparent;color:var(--muted);font-size:17px;cursor:pointer;padding:2px 8px;">⋮</button></td>
 </tr>`).join('');
 $('rows').querySelectorAll('tr').forEach(tr=>tr.onclick=e=>{
   if(e.target.classList.contains('rowdots'))return;
   openBoard(pipes.find(p=>p.id==tr.dataset.id));
 });
 $('rows').querySelectorAll('.rowdots').forEach(b=>b.onclick=e=>{
   e.stopPropagation();
   menuFor=+b.dataset.id;
   const m=$('rowmenu');m.style.display='block';
   const r=b.getBoundingClientRect();
   m.style.top=(r.bottom+4)+'px';
   m.style.left=Math.max(8,(r.left-m.offsetWidth+r.width))+'px';
 });
}
document.addEventListener('click',e=>{if(!e.target.closest('#rowmenu'))$('rowmenu').style.display='none';});
$('rowmenu').querySelectorAll('button').forEach(b=>b.onclick=()=>{
 const p=pipes.find(x=>x.id===menuFor);$('rowmenu').style.display='none';
 if(b.dataset.act==='rename')renamePrompt(p);
 if(b.dataset.act==='dup'){const c=JSON.parse(JSON.stringify(p));c.id=Date.now();c.name=p.name+' (نسخة)';pipes.push(c);renderList();toast('نُسخ المسار');}
 if(b.dataset.act==='del'){pipes=pipes.filter(x=>x.id!==p.id);renderList();toast('حُذف المسار');}
});
/* ——— المودال العام ——— */
function openModal(title,bodyHTML,okLabel,onOk,hideRow){
 $('cmt').textContent=title;$('cmb').innerHTML=bodyHTML;
 $('cmodal').classList.add('open');
 const row=$('cmodal').querySelector('.row');row.style.display=hideRow?'none':'flex';
 $('cmok').textContent=okLabel||'تطبيق';
 $('cmok').onclick=()=>{if(onOk&&onOk()===false)return;$('cmodal').classList.remove('open');};
}
$('cmcancel').onclick=()=>$('cmodal').classList.remove('open');
$('cmodal').addEventListener('click',e=>{if(e.target.id==='cmodal')$('cmodal').classList.remove('open');});
function renamePrompt(p){
 openModal('إعادة تسمية المسار',`<label>اسم المسار</label><input id="rn" value="${p.name}">`,'حفظ',()=>{
  const v=$('rn').value.trim();if(!v)return false;
  p.name=v;renderList();if(cur===p){$('bname').textContent=v;}toast('حُفظ الاسم');
 });
 setTimeout(()=>$('rn').focus(),50);
}
/* ——— إضافة مسار (قوالب كرزون) ——— */
$('addbtn').onclick=()=>{
 openModal('إضافة جديد',TPLS.map((t,i)=>`<div class="tplcard" data-i="${i}">
   <span class="tic">${t.icon}</span>
   <span><div class="tn">${t.name}</div><div class="td">${t.desc}</div></span>
 </div>`).join(''),'',null,true);
 $('cmb').querySelectorAll('.tplcard').forEach(c=>c.onclick=()=>{
  const t=TPLS[+c.dataset.i];
  const p={id:Date.now(),name:t.name,stages:t.stages.map((n,i)=>({id:'s'+Date.now()+i,name:n,cards:[]}))};
  pipes.push(p);renderList();
  $('cmodal').classList.remove('open');
  toast('أُنشئ المسار «'+t.name+'»');
  openBoard(p);
 });
};
/* ——— اللوحة الداخلية ——— */
function openBoard(p){
 cur=p;$('listview').style.display='none';$('boardview').style.display='block';
 $('bname').textContent=p.name;
 renderBoard();
}
$('backbtn').onclick=()=>{$('boardview').style.display='none';$('listview').style.display='block';renderList();};
$('renameb').onclick=()=>renamePrompt(cur);
function renderBoard(){
 $('bcnt').textContent=cnt(cur)+' عميل';
 $('kanban').innerHTML=cur.stages.map((s,si)=>`<div class="kcol">
   <div class="kh"><span class="kdot" style="background:${COLORS[si%COLORS.length]}"></span><span class="kt">${s.name}</span><span class="kc">${s.cards.length}</span></div>
   <div class="kbody">${s.cards.map((c,ci)=>`<div class="kcard">
      <div class="kn"><span class="av">${c.name.trim()[0]||'؟'}</span>${c.name}</div>
      <div class="kp">${c.phone||''}</div>
      ${c.tag?`<span class="ktag">${c.tag}</span>`:''}
      <div class="kmove">
        ${si>0?`<button data-mv="l" data-s="${si}" data-c="${ci}">‹ نقل للسابق</button>`:''}
        ${si<cur.stages.length-1?`<button data-mv="r" data-s="${si}" data-c="${ci}">نقل للتالي ›</button>`:''}
      </div>
   </div>`).join('')}</div>
   <button class="kadd" data-s="${si}">+ إضافة عميل</button>
 </div>`).join('')+`<button class="knewcol" id="newcol">+ مرحلة جديدة</button>`;
 $('kanban').querySelectorAll('.kadd').forEach(b=>b.onclick=()=>{
  const si=+b.dataset.s;
  openModal('إضافة عميل إلى «'+cur.stages[si].name+'»',`<label>الاسم</label><input id="kcn" placeholder="اسم العميل"><label>الجوال</label><input id="kcp" placeholder="+966 5x xxx xxxx"><label>وسم / رقم طلب (اختياري)</label><input id="kct" placeholder="CTC-####">`,'إضافة',()=>{
   const n=$('kcn').value.trim();if(!n){toast('اكتب الاسم');return false;}
   cur.stages[si].cards.push({name:n,phone:$('kcp').value.trim(),tag:$('kct').value.trim()});
   renderBoard();toast('أُضيف العميل');
  });
  setTimeout(()=>$('kcn').focus(),50);
 });
 $('kanban').querySelectorAll('[data-mv]').forEach(b=>b.onclick=()=>{
  const si=+b.dataset.s,ci=+b.dataset.c;
  const card=cur.stages[si].cards.splice(ci,1)[0];
  cur.stages[si+(b.dataset.mv==='r'?1:-1)].cards.push(card);
  renderBoard();
 });
 $('newcol').onclick=()=>{
  openModal('مرحلة جديدة',`<label>اسم المرحلة</label><input id="ksn" placeholder="مثال: بانتظار الدفع">`,'إضافة',()=>{
   const v=$('ksn').value.trim();if(!v)return false;
   cur.stages.push({id:'s'+Date.now(),name:v,cards:[]});
   renderBoard();toast('أُضيفت المرحلة');
  });
  setTimeout(()=>$('ksn').focus(),50);
 };
}
renderList();
