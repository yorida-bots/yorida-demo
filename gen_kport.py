# -*- coding: utf-8 -*-
import re

# ============ builder.html CSS ============
p = "builder.html"
s = open(p, encoding="utf8").read()
orig = s

def rep(old, new, cnt=1):
    global s
    assert old in s, "NOT FOUND: " + old[:70]
    s = s.replace(old, new, cnt)

# --- node card: Karzoun measured ---
rep(".node{position:absolute;width:260px;background:#fff;border:none;border-radius:15px;box-shadow:0 1px 5px rgba(0,0,0,.15);cursor:grab;transition:box-shadow .15s;user-select:none;}",
    ".node{position:absolute;width:330px;max-width:330px;min-height:100px;background:rgba(255,255,255,.9);border:none;border-radius:15px;box-shadow:0 1px 5px rgba(0,0,0,.15);cursor:grab;transition:box-shadow .15s;user-select:none;padding-bottom:6px;}")
# --- header: measured (all types) ---
rep(".node .nhead{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:10px 12px 6px;position:relative;direction:ltr;}",
    ".node .nhead{display:flex;align-items:center;justify-content:flex-start;gap:8px;padding:4.8px 0 4.8px 2px;position:relative;direction:ltr;background:#fff;border-radius:15px 15px 0 0;}")
rep(".node .ni{width:19px;height:19px;background:none!important;display:flex;align-items:center;justify-content:center;flex-shrink:0;}",
    ".node .ni{width:34px;height:27px;background:none!important;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-left:25px;}")
rep(".node .nt{font-size:15px;font-weight:700;color:#303133;letter-spacing:.1px;}",
    ".node .nt{font-size:18px;font-weight:700;color:#777;padding:8px;letter-spacing:0;}")
# --- body: measured content column ---
rep(".node .nbody{padding:6px 14px 10px;font-size:14px;line-height:1.55;color:var(--text);word-break:break-word;}",
    ".node .nbody{padding:0;font-size:15px;line-height:20px;color:#303133;word-break:break-word;text-align:center;}")
# --- message bubble: measured ---
rep(".bub2{background:#e3e6eb;border-radius:15px 15px 0 0;padding:9px 12px;margin-bottom:6px;font-size:13.5px;line-height:1.55;}",
    ".bub2{background:#e3e6eb;border-radius:15px;padding:8px 10px;margin:0 auto 6px;width:280px;box-sizing:border-box;font-size:14px;line-height:20px;color:rgba(0,0,0,.7);text-align:start;}")
# --- button pill: measured ---
rep(".bpill{display:block;background:#e4e6e7;border-radius:6px;padding:7px 10px;margin:5px 0;font-size:13px;font-weight:600;text-align:center;color:#333;}",
    ".bpill{display:block;background:#e4e6e7;border-radius:6px;min-height:30px;padding:8px 0;margin:8px auto;width:246px;max-width:100%;box-sizing:border-box;font-size:15px;font-weight:540;text-align:center;color:#000;}")
# --- quick-reply button rows: measured ---
rep(".btnsbox{background:#f2f4f5;border-radius:0 0 15px 15px;padding:6px 8px;margin:-6px 0 6px;}",
    ".btnsbox{background:none;padding:0 12px;margin:0;box-sizing:border-box;}")
rep(".node .opt.btnrow{background:#e4e6e7;border-radius:6px;padding:7px 10px;margin:4px 0;font-size:13px;font-weight:600;justify-content:center;color:#333;}",
    ".node .opt.btnrow{background:none;padding:0;margin:8px 0 0;justify-content:flex-end;}")
rep(".node .opt.btnrow .odot{position:absolute;left:-7px;top:50%;margin:-6.5px 0 0 0;}",
    ".node .opt.btnrow .odot{position:static;margin:0;}\n.btpill{flex:1;background:#e4e6e7;border-radius:6px;min-height:30px;padding:8px 0;box-sizing:border-box;font-size:15px;font-weight:540;color:#000;text-align:center;margin-right:8px;}")
# --- output rows: measured ---
rep(".node .opt{display:flex;align-items:center;gap:7px;font-size:13.5px;font-weight:600;padding:3px 0 3px 7px;margin:3px 0 0 -14px;position:relative;direction:ltr;}",
    ".node .opt{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:400;color:#303133;padding:0;margin:24px 0 0 0;position:relative;direction:ltr;justify-content:flex-end;}")
rep(".node .opt .odot{width:13px;height:13px;border-radius:50%;border:2px solid #8492a6;background:#fff;flex-shrink:0;margin-left:-7px;}",
    ".node .opt .odot{width:16px;height:16px;border-radius:8px;border:2px solid #8492a6;background:#fff;flex-shrink:0;margin:0 10px 0 0;box-sizing:border-box;}")
rep(".node .opt.aout{margin:4px 0 0;padding:0;}",
    ".node .opt.aout{margin:8px 0 0;padding:0;}")
rep(".node .opt.aout .odot{margin-left:-17px;}",
    ".node .opt.aout .odot{margin:0 10px 0 0;}")
# --- condition rows: LTR-native base (Karzoun physical values) ---
rep(".node .opt.kcondrow,.node .opt.kcondno{margin:0;padding:24px 24px 24px 0;direction:rtl;display:flex;align-items:center;gap:0;font-weight:400;font-size:15px;color:#303133;}",
    ".node .opt.kcondrow,.node .opt.kcondno{margin:0;padding:24px 0 24px 24px;direction:ltr;display:flex;align-items:center;gap:0;font-weight:400;font-size:15px;color:#303133;justify-content:flex-start;}")
rep(".kout{width:26px;flex-shrink:0;direction:ltr;text-align:right;}",
    ".kout{width:26px;flex-shrink:0;direction:ltr;text-align:left;}")
rep(".kdescr{flex:1;min-width:0;font-size:15px;color:#303133;line-height:20px;text-align:left;margin-left:16px;}",
    ".kdescr{flex:1;min-width:0;font-size:15px;color:#303133;line-height:20px;text-align:right;margin-right:16px;}")
rep(".node.t-condition .nbody{padding:0 0 0 30px;font-size:15px;}",
    ".node.t-condition .nbody{padding:0 30px 0 0;font-size:15px;}")
# --- ports: LTR base ---
rep(".port.out{left:-7px;top:50%;margin-top:-6px;}",
    ".port.out{right:-7px;left:auto;top:50%;margin-top:-6px;}")
rep(".port.in{right:-12px;top:50%;margin-top:-12px;width:24px;height:24px;background:transparent;border:none;}",
    ".port.in{left:-12px;right:auto;top:50%;margin-top:-12px;width:24px;height:24px;background:transparent;border:none;}")
rep(".node.t-start .port.out{left:-7px;}",
    ".node.t-start .port.out{right:-7px;left:auto;}")
# --- start pill: measured ---
rep(".node.t-start{width:auto;min-width:140px;border-radius:25px;}",
    ".node.t-start{width:auto;min-width:0;min-height:0;max-width:none;background:#fff;border:1px solid #eee;border-radius:20px;box-shadow:none;padding-bottom:0;}")
rep(".node.t-start .nhead{padding:9px 18px;justify-content:center;}",
    ".node.t-start .nhead{padding:4px 16px 4px 3.2px;height:34px;justify-content:center;background:#fff;border-radius:20px;gap:0;}\n.node.t-start .nhead .ni{width:30px;height:24px;margin-left:0;margin-right:8px;}\n.node.t-start .nhead .nt{font-size:15.2px;font-weight:400;color:#303133;padding:0;}")
# --- API dashed box + notify: measured ---
rep(".node .opt.condwrap{padding:0;margin-top:0;}",
    ".node .opt.condwrap{padding:0;margin-top:0;}\n.kbd{border:2px dashed #e0e6ed;border-radius:15px;padding:8px;width:280px;margin:0 auto;text-align:center;box-sizing:border-box;}\n.kbdup{color:#303133;display:block;margin-bottom:2px;}\n.kbdup svg{display:inline-block;}\n.kbdtitle{font-size:15px;color:#303133;}\n.kact{padding:16px 0;text-align:center;}\n.kdescr2{font-size:15px;color:#303133;margin-bottom:8px;display:flex;align-items:center;justify-content:center;gap:8px;}\n.ksub{font-size:15.2px;color:#303133;}")

open(p, "w", encoding="utf8").write(s)
print("builder.html patched", len(orig), "->", len(s))

# ============ builder.js ============
p = "assets/builder.js"
s = open(p, encoding="utf8").read()

def repj(old, new, cnt=1):
    global s
    assert old in s, "JS NOT FOUND: " + old[:70]
    s = s.replace(old, new, cnt)

# API action: Karzoun structure (dashed box, cloud icon, title, Success/Failed rows inside)
repj("""  case 'api':return `<div class="ibox apibox"><b>طلب API خارجي</b><div class="dim" style="direction:ltr;text-align:left;font-size:11px">${esc(it.method||'GET')} ${esc(it.url||'')}</div><div class="opt aout" data-o="0"><span class="odot" style="border-color:#008000"></span><span class="dim" style="font-size:12px">نجاح</span></div><div class="opt aout" data-o="1"><span class="odot" style="border-color:#ff0000"></span><span class="dim" style="font-size:12px">فشل</span></div></div>`;""",
     """  case 'api':return `<div class="kbd"><span class="kbdup"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16l-4-4-4 4"/><path d="M12 12v9"/><path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3"/></svg></span><span class="kbdtitle">طلب API خارجي</span><div class="opt aout" data-o="0"><span>نجاح</span><span class="odot" style="border-color:#008000"></span></div><div class="opt aout" data-o="1"><span>فشل</span><span class="odot" style="border-color:#ff0000"></span></div></div>`;""")
# notify action: Karzoun structure
repj("""  case 'notify':return `<div class="ibox"><b>إشعار المشرفين</b><div class="dim" style="font-size:11px">${esc(it.text||'')}</div></div>`;""",
     """  case 'notify':return `<div class="kact"><div class="kdescr2"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg><span>إشعار المشرفين</span></div><div class="ksub">${esc(it.text||'')}</div></div>`;""")
# output rows: DOM order [text][odot] (Karzoun LTR)
repj("""opts=`<div class="opt cont" data-o="-1"><span class="odot" style="border-color:#8492a6"></span><span>متابعة</span></div>`;""",
     """opts=`<div class="opt cont" data-o="-1"><span>متابعة</span><span class="odot" style="border-color:#8492a6"></span></div>`;""", 3)
repj("""   if(tpl)opts=`<div class="opt" data-o="0"><span class="dim" style="font-size:12px">تم التسليم</span><span class="odot" style="border-color:#008000"></span></div><div class="opt" data-o="1"><span class="dim" style="font-size:12px">فشل الإرسال</span><span class="odot" style="border-color:#ff0000"></span></div><div class="opt cont" data-o="-1"><span class="odot" style="border-color:#8492a6"></span><span>متابعة</span></div>`;""",
     """   if(tpl)opts=`<div class="opt" data-o="0" style="margin-top:8px"><span>تم التسليم</span><span class="odot" style="border-color:#008000"></span></div><div class="opt" data-o="1" style="margin-top:8px"><span>فشل الإرسال</span><span class="odot" style="border-color:#ff0000"></span></div><div class="opt cont" data-o="-1"><span>متابعة</span><span class="odot" style="border-color:#8492a6"></span></div>`;""")
repj("""   else opts=`<div class="btnsbox">`+multi.map(o=>`<div class="opt btnrow" data-o="${o.o}"><span class="odot"></span>${esc(o.label)}</div>`).join('')+`</div>`;""",
     """   else opts=`<div class="btnsbox">`+multi.map(o=>`<div class="opt btnrow" data-o="${o.o}"><span class="btpill">${esc(o.label)}</span><span class="odot"></span></div>`).join('')+`</div>`;""")
repj("""   opts=multi.map(o=>`<div class="opt" data-o="${o.o}"><span style="font-size:12px;font-weight:600">${esc(o.label)}</span><span class="odot" style="border-color:${SPLIT_COLORS[o.o%SPLIT_COLORS.length]};background:${SPLIT_COLORS[o.o%SPLIT_COLORS.length]}"></span></div>`).join('');""",
     """   opts=multi.map(o=>`<div class="opt" data-o="${o.o}"><span>${esc(o.label)}</span><span class="odot" style="border-color:${SPLIT_COLORS[o.o%SPLIT_COLORS.length]}"></span></div>`).join('');""")
# portPos: dot-center anchoring for every odot chip
repj(""" if(chip){
  if(chip.classList.contains('kcondrow')||chip.classList.contains('kcondno')){const dot=chip.querySelector('.odot');if(dot)return{x:n.x+chip.offsetLeft+dot.offsetLeft,y:n.y+chip.offsetTop+dot.offsetTop+dot.offsetHeight/2};}
  return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+chip.offsetTop+chip.offsetHeight/2};}""",
     """ if(chip){
  const dot=chip.querySelector('.odot');
  if(dot)return{x:n.x+chip.offsetLeft+dot.offsetLeft+dot.offsetWidth/2,y:n.y+chip.offsetTop+dot.offsetTop+dot.offsetHeight/2};
  return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+chip.offsetTop+chip.offsetHeight/2};}""")

open(p, "w", encoding="utf8").write(s)
print("builder.js patched")

# ============ lang.js injected CSS: base is now LTR; add RTL overrides ============
p = "assets/lang.js"
s = open(p, encoding="utf8").read()
old_css_start = s.index("st.textContent=`")
old_css_end = s.index("`;", old_css_start)
new_css = """st.textContent=`
html[dir=ltr] .sidebar{border-left:none;border-right:1px solid var(--border);}
html[dir=ltr] .pubtoggle{margin-right:0;margin-left:auto;}
html[dir=ltr] .switch:after{right:auto;left:2px;}
html[dir=ltr] .switch.on:after{transform:translateX(18px);}
html[dir=ltr] .brand .bname,html[dir=ltr] .btop .fname{letter-spacing:0;}
html[dir=ltr] input,html[dir=ltr] textarea{letter-spacing:0;}
`;"""
s = s[:old_css_start] + new_css + s[old_css_end+2:]
# RTL overrides: injected when lang is ar
rtl_marker = "function boot(){"
rtl_fn = """function injectRTL(){
 if(lang!=='ar')return;
 const st=document.createElement('style');
 st.id='yrtl';
 st.textContent=`
html[dir=rtl] .node .opt{flex-direction:row-reverse;justify-content:flex-start;}
html[dir=rtl] .node .opt .odot{margin:0 0 0 10px;}
html[dir=rtl] .node .opt.btnrow{flex-direction:row;}
html[dir=rtl] .btpill{margin-right:0;margin-left:8px;}
html[dir=rtl] .node .opt.kcondrow,html[dir=rtl] .node .opt.kcondno{direction:rtl;padding:24px 24px 24px 0;}
html[dir=rtl] .kout{text-align:right;}
html[dir=rtl] .kdescr{text-align:left;margin-right:0;margin-left:16px;}
html[dir=rtl] .node.t-condition .nbody{padding:0 0 0 30px;}
html[dir=rtl] .node .ni{margin-left:0;margin-right:25px;}
html[dir=rtl] .node.t-start .nhead .ni{margin-right:0;margin-left:8px;}
html[dir=rtl] .port.out{left:-7px;right:auto;}
html[dir=rtl] .port.in{right:-12px;left:auto;}
`;
 document.head.appendChild(st);
}
function boot(){
 injectRTL();
"""
s = s.replace("function boot(){\n injectLTR();", rtl_fn + " injectLTR();", 1)
open(p, "w", encoding="utf8").write(s)
print("lang.js patched")
