# -*- coding: utf-8 -*-
import re, glob, sys

# ---- 1. patch builder.js ----
p = "assets/builder.js"
s = open(p, encoding="utf8").read()
orig = s

# LTR constant after the state line
s = s.replace(
  "let flow,sel=null,scale=1,panX=0,panY=0,uidc=0;",
  "let flow,sel=null,scale=1,panX=0,panY=0,uidc=0;\nconst LTR=(document.documentElement.dir==='ltr');\nfunction demirror(f){const c=JSON.parse(JSON.stringify(f));c.nodes.forEach(n=>n.x=-n.x);return c;}",
  1)

# portPos: output anchor on right edge in LTR (kcond dot-anchored branch untouched)
s = s.replace(
  "  return{x:n.x,y:n.y+chip.offsetTop+chip.offsetHeight/2};}\n return{x:n.x,y:n.y+el.offsetHeight/2};",
  "  return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+chip.offsetTop+chip.offsetHeight/2};}\n return{x:n.x+(LTR?el.offsetWidth:0),y:n.y+el.offsetHeight/2};",
  1)

# inPos: inputs on left edge in LTR
s = s.replace(
  "function inPos(n){const el=nodeEl(n);return{x:n.x+(el?el.offsetWidth:260),y:n.y+(el?el.offsetHeight/2:40)};}",
  "function inPos(n){const el=nodeEl(n);return{x:n.x+(LTR?0:(el?el.offsetWidth:260)),y:n.y+(el?el.offsetHeight/2:40)};}",
  1)

# routeFor: direction flip
s = s.replace(
  " const t={x:b.x+bw,y:b.y+bh/2};\n const k=Math.max(50,Math.abs(p1.x-t.x)/2);\n return{d:`M ${p1.x} ${p1.y} C ${p1.x-k} ${p1.y}, ${t.x+k} ${t.y}, ${t.x} ${t.y}`};",
  " const t=LTR?{x:b.x,y:b.y+bh/2}:{x:b.x+bw,y:b.y+bh/2};\n const k=Math.max(50,Math.abs(p1.x-t.x)/2);\n const sgn=LTR?1:-1;\n return{d:`M ${p1.x} ${p1.y} C ${p1.x+sgn*k} ${p1.y}, ${t.x-sgn*k} ${t.y}, ${t.x} ${t.y}`};",
  1)

# temp drag path: direction flip
s = s.replace(
  "  tp.setAttribute('d',`M ${p1.x} ${p1.y} C ${p1.x-dx} ${p1.y}, ${mx+dx} ${my}, ${mx} ${my}`);",
  "  const sgn=LTR?1:-1;\n  tp.setAttribute('d',`M ${p1.x} ${p1.y} C ${p1.x+sgn*dx} ${p1.y}, ${mx-sgn*dx} ${my}, ${mx} ${my}`);",
  1)

# addNode: place new node on the flow side
s = s.replace(
  " let nx=(a?a.x-320:600),ny=(a?a.y:380);",
  " let nx=(a?a.x+(LTR?320:-320):600),ny=(a?a.y:380);",
  1)

# mirror nodes after load (covers all 4 load paths; insert before the closing of the load block)
s = s.replace(
  " flow=JSON.parse(JSON.stringify(SAMPLE));",
  " flow=JSON.parse(JSON.stringify(SAMPLE));\n if(LTR)flow.nodes.forEach(n=>n.x=-n.x);",
  1)

# save: persist canonical (RTL) coordinates
s = s.replace(
  "  localStorage.setItem('yorida-flow-'+flow.id,JSON.stringify(flow));",
  "  localStorage.setItem('yorida-flow-'+flow.id,JSON.stringify(LTR?demirror(flow):flow));",
  1)
s = s.replace(
  "}else{try{localStorage.setItem(LS,JSON.stringify(flow));}catch(e){}toast('تم الحفظ ✓');}",
  "}else{try{localStorage.setItem(LS,JSON.stringify(LTR?demirror(flow):flow));}catch(e){}toast('تم الحفظ ✓');}",
  1)

# initial view: anchor first block toward the reading side
s = s.replace(
  " scale=0.85;panX=r.width*0.60-first.x*scale;panY=r.height/2-(first.y+60)*scale;",
  " scale=0.85;panX=r.width*(LTR?0.28:0.60)-first.x*scale;panY=r.height/2-(first.y+60)*scale;",
  1)

assert s != orig, "builder.js unchanged!"
changed = sum(1 for a,b in zip([orig],[s]) if a!=b)
open(p,"w",encoding="utf8").write(s)
print("builder.js patched")

# ---- 2. inject lang.js into every html page + bump builder.js version ----
TAG = '<script src="assets/lang.js?v=1"></script>'
for f in glob.glob("*.html"):
    h = open(f, encoding="utf8").read()
    o = h
    if "assets/lang.js" not in h:
        m = re.search(r'(<meta name="viewport"[^>]*>)', h)
        if m:
            h = h.replace(m.group(1), m.group(1) + "\n" + TAG, 1)
        else:
            h = h.replace("<head>", "<head>\n" + TAG, 1)
    if f == "builder.html":
        h = h.replace("assets/builder.js?v=32", "assets/builder.js?v=33")
    if h != o:
        open(f,"w",encoding="utf8").write(h)
        print("patched", f)
print("done")
