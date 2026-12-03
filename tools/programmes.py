# Builds src/js/programmes.js from VUT's programme pages (run tools/programmes.sh, which downloads them); 2026/27
# FEKT's plans: "1.-3. ročník" tables plus "Libovolný ročník" (any year) tables, PV groups named PVA 1 / PVB2 / 1 that
# need a minimum of credits over the whole study ("Všechny skupiny volitelných předmětů": "5 kr - 21 kr")
import re,html,json,sys,collections
V=sys.argv[1]; OUT=sys.argv[2]
# shortcut: kolokvium (a few BPC-IBE/NCP courses taught with Masaryk University) is tracked as course credit
UK={"zá":"Cr","zk":"Ex","zá,zk":"Cr+Ex","kl":"ClCr","kol":"Cr"}
SLOT={"zimní":"W","letní":"S"}
def grp(s):
    # "PVA 1" / "PVA1" / "PVB 2" / "PVB" / "1" -> "PVA 1", "PVB 2", "PVB", "PV 1"; "" -> None
    s=s.strip()
    if not s: return None
    m=re.fullmatch(r'PV\s*([AB])\s*(\d*)',s) or re.fullmatch(r'()(\d+)',s)
    if not m: raise SystemExit('group? %r'%s)
    return ("PV%s %s"%(m.group(1),m.group(2))).strip()
def text(x): return html.unescape(re.sub(r'<[^>]+>','',x)).strip()
def tables(path):
    s=open(path,encoding='utf-8').read(); out=[]
    for cap,body in re.findall(r'<table><caption>(.*?)</caption>(.*?)</table>',s,re.S):
        cap=html.unescape(cap.strip())
        m=re.match(r'(\d|Libovolný)\.? ročník, (zimní|letní) semestr',cap)
        if not m: raise SystemExit('caption? '+cap)
        # any year: slot "*W" / "*S", offered in every winter / summer semester
        slot=("*" if m.group(1)=="Libovolný" else m.group(1))+SLOT[m.group(2)]
        for tr in re.findall(r'<tr>(.*?)</tr>',body,re.S):
            tds=re.findall(r'<td[^>]*>(.*?)</td>',tr,re.S)
            if len(tds)<9: continue
            t=[text(x) for x in tds]
            i=re.search(r'predmety/detail/(\d+)',tr)
            if t[6] not in UK: raise SystemExit('uk? %r in %s'%(t[6],path))
            out.append(dict(slot=slot,c=t[0],cs=t[1],id=int(i.group(1)),cr=int(t[3]),pov=t[4],t=UK[t[6]],g=grp(t[8])))
    # what each group needs: its minimum credits; a group listed twice keeps the row that names its courses
    j=s.find('Všechny skupiny volitelných předmětů'); need={}; members={}
    if j>0:
        part=s[j:s.find('</table>',j)]
        for tr in re.findall(r'<tr>\s*<td>(.*?)</tr>',part,re.S):
            tds=[text(x) for x in re.split(r'</td>\s*<td[^>]*>',tr)]
            g=grp(tds[0]); kr=re.match(r'(\d+) kr',tds[1]); codes=re.findall(r'([A-Za-z0-9-]+) \(\d+ kr\)',tds[2] if len(tds)>2 else "")
            if not g or not kr: raise SystemExit('group row? %r in %s'%(tds,path))
            if g in need and not codes: print('warning: %s lists %s twice; kept the row with courses'%(path,g)); continue
            need[g]={"kr":int(kr.group(1))}; members[g]=set(codes)
    return out,need,members
def years(path):
    s=html.unescape(re.sub(r'<[^>]+>',' ',open(path,encoding='utf-8').read()))
    return int(re.search(r'Standardní doba studia\s+(\d) rok',s).group(1))
def ennames(path):
    s=open(path,encoding='utf-8').read();d={}
    for tr in re.findall(r'<tr>(.*?)</tr>',s,re.S):
        i=re.search(r'detail/(\d+)">(.*?)</a>',tr)
        if i:d[int(i.group(1))]=text(i.group(2))
    return d
# key, programme id, abbreviation, [en, sk, cs], specialisations, the plan's own credit split per specialisation
# (compulsory, PV minimum) from the programme page's "kreditová skladba", which the totals below are checked against
P=[("AMT",9848,"BPC-AMT",["Automation and Measurement","Automatizačná a meracia technika","Automatizační a měřicí technika"],None,{None:(157,14)}),
   ("APE",9847,"BPC-APE",["English for Practice in Electrical Engineering and Communication Technologies","Angličtina pre prax v elektrotechnike a komunikačných technológiách","Angličtina pro praxi v elektrotechnice a komunikačních technologiích"],None,{None:(164,6)}),
   ("AUD",9846,"BPC-AUD",["Audio Engineering","Audio inžinierstvo","Audio inženýrství"],
     [("ZPN",18303,"ZPN",["Audio Production and Recording","Zvuková produkcia a nahrávanie","Zvuková produkce a nahrávání"]),
      ("ZT",18304,"ZT",["Audio Technology","Zvuková technika","Zvuková technika"])],{"ZPN":(145,23),"ZT":(134,25)}),
   ("BTB",9845,"BPC-BTB",["Biomedical Technology and Bioinformatics","Biomedicínska technika a bioinformatika","Biomedicínská technika a bioinformatika"],None,{None:(169,4)}),
   ("EKT",9844,"BPC-EKT",["Electronics and Communication Technologies","Elektronika a komunikačné technológie","Elektronika a komunikační technologie"],None,{None:(141,29)}),
   ("EMU",9843,"BPC-EMU",["E-mobility and Sustainability","E-mobilita a udržateľnosť","E-mobilita a udržitelnost"],None,{None:(141,21)}),
   ("IBE",9842,"BPC-IBE",["Information Security","Informačná bezpečnosť","Informační bezpečnost"],None,{None:(146,21)}),
   ("MET",9841,"BPC-MET",["Microelectronics and Technology","Mikroelektronika a technológie","Mikroelektronika a technologie"],None,{None:(122,47)}),
   ("NCP",9840,"BPC-NCP",["Chip Design and Modern Semiconductor Technologies","Návrh čipov a moderné polovodičové technológie","Návrh čipů a moderní polovodičové technologie"],None,{None:(147,26)}),
   ("SEE",9839,"BPC-SEE",["Power Electrical and Electronic Engineering","Silnoprúdová elektrotechnika a elektroenergetika","Silnoproudá elektrotechnika a elektroenergetika"],None,{None:(151,16)}),
   ("TLI",9838,"BPC-TLI",["Telecommunication and Information Systems","Telekomunikačné a informačné systémy","Telekomunikační a informační systémy"],None,{None:(135,29)}),
   ("ELE",9849,"BPA-ELE",["Electrical Engineering (in English)","Electrical Engineering (v angličtine)","Electrical Engineering (v angličtině)"],
     [("ECT",18307,"ECT",["Electronics and Communication Technologies","Electronics and Communication Technologies","Electronics and Communication Technologies"]),
      ("PSA",18308,"PSA",["Power Systems and Automation","Power Systems and Automation","Power Systems and Automation"])],{"ECT":(164,10),"PSA":(155,15)})]
names={}; progs={}; report=[]; bad=0
def add(r,en):
    names.setdefault(r['c'],[r['id'],r['cr'],r['t'],r['cs'],en.get(r['id'],r['cs'])])
for key,pid,a,n,specs,split in P:
    srcs=[(None,'p%d.html'%pid,'e%d.html'%pid)] if not specs else [(sk,'o%d.html'%oid,'eo%d.html'%oid) for sk,oid,_,_ in specs]
    per={}; needs={}
    for sk,cp,ep in srcs:
        rows,need,members=tables(V+'/'+cp); en=ennames(V+'/'+ep); needs[sk]=need
        for r in rows:
            # a course the group list names is PV whatever its row says (BPA-SOS in ELE/PSA is marked compulsory but sits in PVB 2)
            g=next((g for g,cs in members.items() if r['c'] in cs),None)
            if g and r['pov']=="Povinný": r['pov']="Povinně volitelný"; r['g']=g
            # shortcut: the English twins of PV courses (BPA-KSY, BPA-DEL …) belong to no group; listed as optional
            if r['pov']=="Povinně volitelný" and not r['g']: r['pov']="Volitelný"
            # shortcut: BPC-APE's one compulsory course of "any year" (BPC-PRA) is placed in the 3rd winter; move it in the app if you take it earlier
            if r['pov']=="Povinný" and r['slot'][0]=="*": r['slot']="3"+r['slot'][1]
        per[sk]=(rows,en)
    y=years(V+"/p%d.html"%pid)
    o={"a":a,"id":pid,"n":n,"sem1":11,"years":y,"total":60*y,"C":{},"cat":{}}
    o["groups"]={(sk or "")+"|"+g:v for sk in needs for g,v in needs[sk].items()}
    if specs: o["specs"]={sk:{"a":sa,"id":oid,"n":sn} for sk,oid,sa,sn in specs}
    spk=list(per)
    for sk,(rows,en) in per.items():
        for r in rows:
            add(r,en)
            if r['pov']=="Povinný": o["C"].setdefault(r['slot'],{}).setdefault(r['c'],set()).add(sk)
            else:
                if r['pov'] not in("Povinně volitelný","Volitelný"): raise SystemExit('pov? '+r['pov'])
                kind="T" if r['pov']=="Povinně volitelný" else "E"
                o["cat"].setdefault(r['slot'],{}).setdefault((r['c'],kind,r['g']),set()).add(sk)
    o["C"]={s:[[c,"" if (len(sp)==len(spk) or None in sp) else " ".join(sorted(sp))] for c,sp in cs.items()] for s,cs in o["C"].items()}
    o["cat"]={s:[[c,k,g,"" if (len(sp)==len(spk) or None in sp) else " ".join(sorted(sp))] for (c,k,g),sp in rs.items()] for s,rs in o["cat"].items()}
    progs[key]=o
    # check: the compulsory credits and the sum of the PV groups' minima against the split the page states in its text;
    # on 7 plans (2026/27) the text differs from the page's own tables by 1-5 compulsory credits: the tables are the plan,
    # so a difference is reported, not fatal (an unknown group or a missing minimum still stops the build above)
    for sk in spk:
        comp=sum(names[c][1] for s in o["C"] for c,sp in o["C"][s] if not sp or sk in sp.split())
        gs=sorted({g for s in o["cat"] for c,k,g,sp in o["cat"][s] if k=="T" and (not sp or sk in sp.split())})
        pv=sum(o["groups"][(sk or "")+"|"+g]["kr"] for g in gs)
        want=split[sk]; ok=(comp,pv)==want; bad+=not ok
        report.append("%s %s%s: compulsory %d, PV minima %d (%s)%s"%("ok " if ok else "DIFF",key,"/"+sk if sk else "",comp,pv,", ".join(gs),"" if ok else "  plan says %d + %d"%want))
js="// generated by tools/programmes.sh from vut.cz/studenti/programy/program/<id> and obor/<id> (cs, en) for 2026/27; do not edit by hand\n"
js+="// PROG_NAMES: code -> [course id, credits, ends with, Czech name, English name]\n"
js+="const PROG_NAMES="+json.dumps(names,ensure_ascii=False,separators=(",",":"))+";\n"
js+="// PROGS: key -> {a, id, n [en, sk, cs], sem1, years, total, specs?, groups: \"spec|group\" -> {kr: minimum credits},\n"
js+="//   C: slot -> [[code, specialisations or \"\"]], cat: slot (\"*W\"/\"*S\" = any year) -> [[code, T|E, PV group, specialisations]]}\n"
js+="const PROGS_X="+json.dumps(progs,ensure_ascii=False,separators=(",",":"))+";\n"
print("\n".join(report)); print(len(names),"courses,",len(js),"bytes")
if bad: print("%d plan(s) differ from their page's stated split (see DIFF above)"%bad)
open(OUT,'w').write(js)
