# Builds src/js/programmes.js from VUT's curriculum pages (run tools/programmes.sh, which downloads them) for 2026/27.
# What to read comes from tools/programmes.json: each programme's page id and Slovak name, and its specialisations,
# each a list of specialisation pages read together (FAST and FCH split a specialisation into a common first year or two
# and the branch's later years: BPC-SIS "Stavební inženýrství" (year 1) + "Pozemní stavby" (year 2) + "Pozemní stavby (TZB)"
# (year 3)). Czech and English names come from VUT's programme lists (list-cs.html, list-en.html), unless the json names one.
# usage: python3 -I tools/programmes.py <downloaded pages dir> <programmes.json> <out.js>
import re,html,json,sys,math
V,CFG,OUT=sys.argv[1:4]
cfg=json.load(open(CFG,encoding='utf-8'))
# shortcut: kolokvium is tracked as course credit, as on FSI and FEKT
UK={"zá":"Cr","zk":"Ex","zá,zk":"Cr+Ex","kl":"ClCr","kol":"Cr"}
# shortcut: a whole-year course ("celoroční semestr": BPC-APS studios, FCH's thesis topic) sits in the summer, where it ends
SLOT={"zimní":"W","letní":"S","celoroční":"S"}
def text(x): return re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',x))).strip()
def read(p): return open(V+'/'+p,encoding='utf-8').read()
def names(path):
    d={}
    for kind,i,t in re.findall(r'(program|programme|obor|branch)/(\d+)" class="b-(?:programme|branch)__link">(.*?)</a>',read(path),re.S):d[int(i)]=text(t)
    return d
NCS,NEN=names('list-cs.html'),names('list-en.html')
def nm(i,lang):
    o=cfg.get("names",{}).get(str(i),{})
    return o.get(lang) or {"cs":NCS,"en":NEN}[lang][i]
def tables(path):
    s=read(path); rows=[]
    for cap,body in re.findall(r'<table><caption>(.*?)</caption>(.*?)</table>',s,re.S):
        cap=html.unescape(cap.strip())
        m=re.match(r'(\d|Libovolný)\.? ročník, (zimní|letní|celoroční) semestr',cap)
        if not m: raise SystemExit('caption? %r in %s'%(cap,path))
        slot=("*" if m.group(1)=="Libovolný" else m.group(1))+SLOT[m.group(2)]
        for tr in re.findall(r'<tr>(.*?)</tr>',body,re.S):
            tds=re.findall(r'<td[^>]*>(.*?)</td>',tr,re.S)
            if len(tds)<9: continue
            t=[text(x) for x in tds]
            # shortcut: 0-credit rows with no ending ("-": FCH's school-maths refreshers, thesis topic) are left out
            if t[6]=="-" and t[3]=="0": continue
            if t[6] not in UK: raise SystemExit('ending? %r in %s'%(t[6],path))
            i=re.search(r'predmety/detail/(\d+)',tr)
            rows.append(dict(slot=slot,c=t[0],cs=t[1],id=int(i.group(1)),cr=int(t[3]),pov=t[4],t=UK[t[6]],g=t[8]))
    # the groups: name, what they need (credits "5 kr - 21 kr" / "5 kr", or courses "1" / "2 - 3"), their courses. A name
    # can repeat with other courses and minimums (FCH's "A" once per year), so a group is keyed by name and row
    groups=[]; j=s.find('Všechny skupiny volitelných předmětů')
    if j>0:
        part=s[j:s.find('</table>',j)]
        heads=[h for h in (text(x) for x in re.findall(r'<th[^>]*>(.*?)</th>',part,re.S)) if h in ('Sk.','Počet kreditů','Počet předm.','Předměty')]
        for tr in re.findall(r'<tr>\s*(<td.*?)</tr>',part,re.S):
            tds=re.findall(r'<td[^>]*>(.*?)</td>',tr,re.S); row=dict(zip(heads,[text(x) for x in tds]))
            codes=re.findall(r'<span class="bold">([^<(]+?)(?: \(\d+ kr\))?</span>',tds[-1])
            kr=re.match(r'(\d+) kr',row.get('Počet kreditů','')); n=re.match(r'(\d+)',row.get('Počet předm.',''))
            # shortcut: a group marked "nekontroluje se" (not checked) needs nothing: its courses are listed as optional
            need={"kr":int(kr.group(1))} if kr else {"c":int(n.group(1))} if n else None
            if need is None and 'nekontroluje' not in str(row): raise SystemExit('group row? %r in %s'%(row,path))
            groups.append(dict(name=row['Sk.'],need=need,codes=set(codes)))
    return rows,groups
def length(path):
    m=re.search(r'Standardní doba studia\s*([\d.]+)\s*(?:rok|let)',text(read(path)))
    return float(m.group(1))
progs={}; allnames={}; report=[]; bad=0
for p in cfg["progs"]:
    pid=p["id"]; full=nm(pid,"cs"); m=re.match(r'(.*) \((.+)\)$',full); a=m.group(2)
    n=[re.sub(r' \(.+\)$','',nm(pid,"en")),p["sk"],m.group(1).strip()]
    ln=length('p%d.html'%pid); years=math.ceil(ln)
    o={"a":a,"id":pid,"n":n,"sem1":p.get("sem1",cfg["sem1"]),"years":years,"total":round(ln*60),"C":{},"cat":{},"groups":{}}
    specs=p.get("specs") or [{"key":None,"pages":[]}]
    if p.get("specs"): o["specs"]={sp["key"]:{"a":sp.get("a",sp["key"]),"id":sp["pages"][-1],"n":[sp.get("en") or nm(sp["pages"][-1],"en"),sp["sk"],sp.get("cs") or nm(sp["pages"][-1],"cs")]} for sp in specs}
    dups={}  # specialisation -> codes compulsory in two semesters, for the check
    for sp in specs:
        sk=sp["key"]; compAt={}; pages=[('p%d.html'%pid,'e%d.html'%pid)] if not sp["pages"] else [('o%d.html'%i,'eo%d.html'%i) for i in sp["pages"]]
        nums={}  # FAST names its groups by id (5643): shown as PV 1, PV 2 … in the order they come
        # a group name can repeat, on one page or on two of the specialisation's pages (FCH's "A" once a year: CHTP has
        # year 1 on 18375 and years 2-3 on 18374), so the count runs over all of them, and a row looks its group up there
        # too (CHTP's group B is listed on the year-1 page only)
        seen={}; pgs=[(cp,ep)+tables(cp) for cp,ep in pages]; groups=[g for cp,ep,rows,gs in pgs for g in gs]
        for g in groups:
            k=g["name"]; seen[k]=seen.get(k,0)+1
            if re.fullmatch(r'\d{3,}',k): k="PV %d"%(nums.setdefault(k,len(nums)+1))
            if seen[g["name"]]>1: k+=" (%d)"%seen[g["name"]]
            g["key"]=k
        for cp,ep,rows,_ in pgs:
            en={int(i):text(t) for i,t in re.findall(r'detail/(\d+)">(.*?)</a>',read(ep))}
            # an English-taught twin (FCH BA_ACH next to BC_ACH, FAST BHA102-A next to BHA102) listed as compulsory in the
            # same semester as its Czech course is for students taught in English: optional here, so credits aren't counted twice
            comp={(r['slot'],r['c']) for r in rows if r['pov']=="Povinný"}
            twin=lambda c:re.sub(r'^BA_','BC_',re.sub(r'-A$','',c))
            for r in rows:
                if r['pov']=="Povinný" and twin(r['c'])!=r['c'] and (r['slot'],twin(r['c'])) in comp: r['pov']="Volitelný"
            for r in rows:
                # VUT's English page links a course without an English title with an empty name: the Czech one stands in
                info=[r['id'],r['cr'],r['t'],r['cs'],en.get(r['id']) or r['cs']]
                # a code keeps its first row in PROG_NAMES; a row with another course id, credits or ending carries its own
                # (ÚSI's SSANJ: 1 credit in EID, 3 in REI; FaVU's 13DPZ: one course in the winter, another in the summer)
                ov=tuple(info) if allnames.setdefault(r['c'],info)[:3]!=info[:3] else None
                kind="C" if r['pov']=="Povinný" else "T" if r['pov']=="Povinně volitelný" else "E" if r['pov']=="Volitelný" else None
                if not kind: raise SystemExit('kind? %r in %s'%(r['pov'],cp))
                g=None
                if kind=="T":
                    # a PV row is in the group its own Sk. column names, of those with that name (FCH's "A" once a year) in
                    # the one whose list names the course; a list alone can name a course for several semesters (FaVU's
                    # VSDH1: "3. semestr" in 2W, "7. semestr" in 4W). A compulsory or optional row stays what its plan says
                    g=next((x for x in groups if x["name"]==r['g'] and r['c'] in x["codes"]),None) or next((x for x in groups if x["name"]==r['g']),None) or next((x for x in groups if r['c'] in x["codes"]),None)
                    if not (g and g["need"]): kind="E"
                if kind=="C":
                    # a code compulsory twice for one specialisation (FAST BPC-SIS E/MI: BHA104 in 2S on the common page 18223
                    # and in 3S on the branch page 18218) is one course: the later page's semester stays, the check names it
                    if r['c'] in compAt and compAt[r['c']][0]!=r['slot']:
                        was,key=compAt[r['c']]; o["C"][was][key].discard(sk); dups.setdefault(sk,[]).append("%s %s→%s"%(r['c'],was,r['slot']))
                    compAt[r['c']]=(r['slot'],(r['c'],ov))
                    o["C"].setdefault(r['slot'],{}).setdefault((r['c'],ov),set()).add(sk)
                else:
                    o["cat"].setdefault(r['slot'],{}).setdefault((r['c'],kind,g["key"] if kind=="T" else None,ov),set()).add(sk)
                    if kind=="T": o["groups"][(sk or "")+"|"+g["key"]]=g["need"]
    spk=[sp["key"] for sp in specs]
    o["C"]={s:[[c,"" if len(x)==len(spk) else " ".join(sorted(x))]+([list(v)] if v else []) for (c,v),x in cs.items() if x] for s,cs in sorted(o["C"].items())}
    o["cat"]={s:[[c,k,g,"" if len(x)==len(spk) else " ".join(sorted(x))]+([list(v)] if v else []) for (c,k,g,v),x in rs.items()] for s,rs in sorted(o["cat"].items())}
    progs[p["key"]]=o
    # checks: every specialisation has compulsory courses in every semester of the programme (else a page is missing
    # from its list: fatal), and its compulsory credits plus PV minimums against the programme's total (reported)
    for sk in spk:
        has=lambda s:any(not x or sk in x.split() for c,x,*v in o["C"].get(s,[]))
        miss=[y+h for y in map(str,range(1,years+1)) for h in "WS" if not has(y+h) and not (y==str(years) and h=="S" and ln<years)]
        comp=sum((v[0] if v else allnames[c])[1] for s in o["C"] for c,x,*v in o["C"][s] if not x or sk in x.split())
        gs=sorted({g for s in o["cat"] for c,k,g,x,*v in o["cat"][s] if k=="T" and (not x or sk in x.split())})
        need=[o["groups"][(sk or "")+"|"+g] for g in gs]
        pv=sum(x.get("kr",0) for x in need); pc=sum(x.get("c",0) for x in need)
        bad+=bool(miss)
        report.append("%s %s%s: %d sem, compulsory %d + PV %d cr%s of %d%s%s"%("MISS" if miss else "ok  ",p["key"],"/"+sk if sk else "",
            years*2,comp,pv," + %d courses"%pc if pc else "",o["total"],"  no compulsory course in "+" ".join(miss) if miss else "",
            "  compulsory twice, kept the later: "+", ".join(dups[sk]) if sk in dups else ""))
js="// generated by tools/programmes.sh from vut.cz/studenti/programy/program/<id> and obor/<id> (cs, en) for 2026/27; do not edit by hand\n"
js+="// PROG_NAMES: code -> [course id, credits, ends with, Czech name, English name]\n"
js+="const PROG_NAMES="+json.dumps(allnames,ensure_ascii=False,separators=(",",":"))+";\n"
js+="// PROGS: key -> {a, id, n [en, sk, cs], sem1, years, total, specs?, groups: \"spec|group\" -> {kr: minimum credits} or {c: minimum courses},\n"
js+="//   C: slot -> [[code, specialisations or \"\"]], cat: slot (\"*W\"/\"*S\" = any year) -> [[code, T|E, PV group, specialisations]]}\n"
js+="//   a row whose course id, credits or ending differ from PROG_NAMES ends with its own [course id, credits, ends with, Czech name, English name]\n"
js+="const PROGS_X="+json.dumps(progs,ensure_ascii=False,separators=(",",":"))+";\n"
print("\n".join(report)); print(len(allnames),"courses,",len(js),"bytes")
if bad: raise SystemExit("%d specialisation(s) miss a semester (see MISS above)"%bad)
open(OUT,'w',encoding='utf-8').write(js)
