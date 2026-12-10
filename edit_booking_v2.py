import sys

s = open('assets/builder.js').read()

# 1. baseFor: editable schedule defaults
old = "booking:{service:'داخل المركز',days_ahead:'5',slot:'30',_v3:1},"
new = "booking:{service:'داخل المركز',days_ahead:'5',slot:'30',days:'0,1,2,3,4,5,6',from:'10',to:'19',_v3:1},"
assert s.count(old) == 1, 'baseFor anchor'
s = s.replace(old, new)

# 2. preview: schedule from block settings
old = """  case 'booking':return `<div class="kcondbox">\U0001F4C5 ${esc(d.service||'داخل المركز')} — ${esc(d.days_ahead||'5')} أيام · كل ${esc(d.slot||'30')} دقيقة</div><div class="dim" style="font-size:11px;margin-top:5px;line-height:1.7">السبت–الخميس 10 ص – 7 م · الجمعة 2 – 10 م<br>يُحفظ في {{booking_day}} و {{booking_time}}</div>`;"""
new = """  case 'booking':{const h=x=>{const v=+x||0;const ap=v<12?'ص':'م';const hh=v%12||12;return hh+':00 '+ap;};return `<div class="kcondbox">\U0001F4C5 ${esc(d.service||'داخل المركز')} — ${esc(d.days_ahead||'5')} أيام · كل ${esc(d.slot||'30')} دقيقة</div><div class="dim" style="font-size:11px;margin-top:5px;line-height:1.7">من ${h(d.from||'10')} إلى ${h(d.to||'19')}<br>يُحفظ في {{booking_day}} و {{booking_time}}</div>`;}"""
assert s.count(old) == 1, 'preview anchor'
s = s.replace(old, new)

# 3. editor: replace old booking editor with editable version
start = s.index(" if(n.type==='booking'){")
end = s.index(" if(n.type==='condition'){", start)
assert 0 < start < end, 'editor anchors'
new_ed = """ if(n.type==='booking'){
  const ARW=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
  const daysSet=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',');
  const hrs=Array.from({length:24},(_,h)=>{const ap=h<12?'ص':'م';const hh=h%12||12;return [String(h),hh+':00 '+ap];});
  const dayStyle='font-size:11.5px;font-weight:700;background:var(--panel2);border:1px solid var(--border);border-radius:9px;padding:5px 9px;display:inline-flex;align-items:center;gap:5px;cursor:pointer;margin:2px;';
  f+=fld('اسم الخدمة',`<input data-k="service" value="${esc(d.service||'داخل المركز')}" placeholder="داخل المركز">`);
  f+=fld('عدد الأيام المعروضة',`<select data-k="days_ahead">${['3','5','7'].map(x=>`<option ${x===(d.days_ahead||'5')?'selected':''}>${x}</option>`).join('')}</select>`);
  f+=`<div class="efield"><label>أيام العمل</label><div style="display:flex;flex-wrap:wrap;">${ARW.map((w,i)=>`<label style="${dayStyle}"><input type="checkbox" data-bday="${i}" ${daysSet.includes(String(i))?'checked':''}> ${w}</label>`).join('')}</div></div>`;
  f+=`<div class="efield"><label>الأوقات المتاحة</label><div class="eoptrow"><select data-k="from">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.from||'10')?'selected':''}>${l}</option>`).join('')}</select><span class="dim">إلى</span><select data-k="to">${hrs.map(([v,l])=>`<option value="${v}" ${v===(d.to||'19')?'selected':''}>${l}</option>`).join('')}</select></div></div>`;
  f+=fld('الفاصل بين المواعيد',`<select data-k="slot">${[['30','٣٠ دقيقة'],['60','٦٠ دقيقة']].map(([v,l])=>`<option value="${v}" ${v===(d.slot||'30')?'selected':''}>${l}</option>`).join('')}</select>`);
  f+=`<div class="fnote">بعض المواعيد تظهر «محجوزة» كبيانات تجريبية. يحفظ اليوم في {{booking_day}} والوقت في {{booking_time}}.</div>`;
 }
"""
s = s[:start] + new_ed + s[end:]

# 4. bindEdit: day checkbox handler
old = " const wf=$('wfield');if(wf)wf.onchange=()=>{snap();n.d.field=wf.value;rerender();};"
new = old + "\n p.querySelectorAll('[data-bday]').forEach(cb=>cb.onchange=()=>{snap();const arr=(n.d.days==null?'0,1,2,3,4,5,6':String(n.d.days)).split(',').filter(x=>x!=='');const k=cb.dataset.bday;const ix=arr.indexOf(k);if(cb.checked&&ix<0)arr.push(k);if(!cb.checked&&ix>=0)arr.splice(ix,1);n.d.days=arr.sort().join(',');rerender();});"
assert s.count(old) == 1, 'bindEdit anchor'
s = s.replace(old, new)

open('assets/builder.js', 'w').write(s)
print('builder ok')

e = open('assets/engine.js').read()

old = """ const now=new Date();const days=[];
 for(let i=0;days.length<daysN&&i<14;i++)days.push(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i));"""
new = """ const allowed=(d.days==null?'0,1,2,3,4,5,6':String(d.days)).split(',').filter(x=>x!=='').map(Number);
 const now=new Date();const days=[];
 for(let i=0;days.length<daysN&&i<21;i++){const dt=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i);if(!allowed.length||allowed.includes(dt.getDay()))days.push(dt);}
 if(!days.length)for(let i=0;i<daysN;i++)days.push(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i));"""
assert e.count(old) == 1, 'days anchor'
e = e.replace(old, new)

old = " const fri=day.getDay()===5;const startM=fri?14*60:10*60,endM=fri?22*60:19*60;"
new = " const startM=(parseInt(d.from)||10)*60,endM=(parseInt(d.to)||19)*60;"
assert e.count(old) == 1, 'hours anchor'
e = e.replace(old, new)

open('assets/engine.js', 'w').write(e)
print('engine ok')
