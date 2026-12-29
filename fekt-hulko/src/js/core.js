// Safari before 15.4 has no Object.hasOwn
if(!Object.hasOwn)Object.hasOwn=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
/* ---------- Performance setting: full / balanced (no effects) / low (no effects, no motion), per device ---------- */
const PERF_KEY="fit-perf";
let perf="full";try{perf=localStorage.getItem(PERF_KEY)||"full"}catch(e){}
document.documentElement.setAttribute("data-perf",perf);
const noMotion=()=>perf==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches;
// the page under the open Settings can't be seen: animating it only costs frames (each one lays the whole page out again)
const behindSettings=()=>!document.getElementById("settings").hidden;
// phones and tablets: their date and list pickers are native windows that open when a field gets focus
const TOUCH=matchMedia("(pointer: coarse)").matches;
const IOS=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const noFx=()=>perf!=="full";
// fun mode (Settings → Appearance, per device): the goofy animations, the funny cursor and, on the beta, the songs; off, Hulko
// keeps a calm, official look and only the motion that explains a change
// each part can be switched off on its own (fit-fun-off: "music cursor anim race"); html[data-fun] carries the animations,
// html[data-duck] the cursor, html[data-race] the reaper and the running student on the deadline bar
// until a part is picked (no fit-fun-off saved) every part is off, so turning fun mode on changes nothing by itself
const FUN_KEY="fit-fun",FUN_OFF="fit-fun-off";
let funOn=false,funOff=[];try{funOn=localStorage.getItem(FUN_KEY)==="1";funOff=(localStorage.getItem(FUN_OFF)??"music cursor anim race").split(" ").filter(Boolean)}catch(e){}
const fun=()=>funOn,funHas=p=>funOn&&!funOff.includes(p),funFx=()=>funHas("anim");
function funAttrs(){const r=document.documentElement;r.toggleAttribute("data-fun",funFx());r.toggleAttribute("data-duck",funHas("cursor"));r.toggleAttribute("data-race",funHas("race"))}
funAttrs();

/* ---------- Curriculum: FEKT VUT, the twelve bachelor's programmes, plans for ac. y. 2026/27 ----------
   Every programme (courses, PV groups, specialisations) is generated into programmes.js by tools/programmes.sh from
   vut.cz/studenti/programy/program/<id>. This file adds the point layouts of the 1st-year courses most programmes
   share, from each course's page (vut.cz/studenti/predmety/detail/<id>, "Způsob zakončení předmětu a pravidla hodnocení") */
// a course VUT's English page lists without a title keeps its Czech name
for(const x of Object.values(PROG_NAMES))if(!x[4])x[4]=x[3];
const SLOTS=["1W","1S","2W","2S","3W","3S","4W","4S"];
const P=(en,sk,cs,max,min)=>({en,sk,cs,max,min});
const EX=(max,min)=>({max,min});
// a condition from the course page that gives no points of its own: a tick box that course credit needs ticked
const CHK=(en,sk,cs)=>({...P(en,sk,cs,0,1),bonus:1,check:1});
const LABS=CHK("Lab tasks measured and processed","Laboratórne úlohy odmerané a spracované","Laboratorní úlohy změřené a zpracované");
// course id -> its layout: parts (semester points), credit (semester points course credit needs), exam
// shortcut: minimums inside the exam (FY1: 6 or 8 in each part, FY2: 5 of 15 in parts A-D, VMP: 10 + 10) don't fit one
// exam box, so only the 50-point total is checked; split the box if students ask
const LAYOUT={
 304073:{credit:13,parts:[P("Written test 1","Písomka 1","Písemka 1",15),P("Written test 2","Písomka 2","Písemka 2",15)],exam:EX(70)}, // BPC-MA1
 304216:{parts:[P("Written test 1","Písomka 1","Písemka 1",10),P("Written test 2","Písomka 2","Písemka 2",10),P("Written test 3","Písomka 3","Písemka 3",10)],exam:EX(70)}, // BPC-MA1B
 304074:{credit:10,parts:[P("Test 1","Test 1","Test 1",15),P("Test 2","Test 2","Test 2",15)],exam:EX(70)}, // BPC-MA2
 304051:{parts:[P("Written tests in exercises","Písomné testy na cvičeniach","Písemné testy ve cvičeních",25,15),P("Lab test","Test z laboratórnych úloh","Test z laboratorních úloh",5),LABS],exam:EX(70)}, // BPC-EL1
 304052:{credit:15,parts:[P("Written tests in exercises","Písomné testy na cvičeniach","Písemné testy ve cvičeních",24),P("Lab test","Test z laboratórnych úloh","Test z laboratorních úloh",6),LABS],exam:EX(70)}, // BPC-EL2
 304062:{credit:10,parts:[P("Labs","Laboratórne cvičenia","Laboratorní cvičení",12),P("Written tests (3)","Písomné testy (3)","Písemné testy (3)",15),P("Activity in exercises","Aktivita na cvičeniach","Aktivita ve cvičeních",2),
   P("Self-check tests (3)","Autokorekčné testy (3)","Autokorekční testy (3)",1),CHK("Lab duties done","Povinnosti v laboratóriu splnené","Povinnosti v laboratoři splněny"),CHK("All three self-check tests passed","Všetky tri autokorekčné testy splnené","Všechny tři autokorekční testy splněny")],exam:EX(70)}, // BPC-FY1
 304064:{credit:12,parts:[P("Labs","Laboratórne cvičenia","Laboratorní cvičení",12),P("Numerical and computer exercise tests (3)","Testy z numerických a počítačových cvičení (3)","Testy z numerických a počítačových cvičení (3)",18),
   CHK("All labs measured, protocols handed in","Všetky úlohy odmerané, protokoly odovzdané","Všechny úlohy změřené, protokoly odevzdané"),CHK("Semester work handed in","Semestrálna práca odovzdaná","Semestrální práce odevzdaná")],exam:EX(70)}, // BPC-FY2
 304196:{parts:[P("Labs","Laboratórne cvičenia","Laboratorní cvičení",40)],exam:EX(60)}, // BPC-MPE
 304197:{parts:[P("Work in the semester","Práca v semestri","Práce v semestru",40),P("Final project","Záverečný projekt","Závěrečný projekt",60)]}, // BPC-TDE (graded course credit)
 304219:{credit:10,parts:[P("Work in the semester","Práca v semestri","Práce v semestru",30),{...P("Bonus homework and activity","Prémiové úlohy a aktivita","Prémiové úkoly a aktivita",10),bonus:1}],exam:EX(70)}, // BPC-VMP
 304193:{parts:[P("Numerical test 1","Numerický test 1","Numerický test 1",10,6),P("Numerical test 2","Numerický test 2","Numerický test 2",10),P("Labs","Laboratórne cvičenia","Laboratorní cvičení",30,20)],exam:EX(50,25)}, // BPC-ESOT
};
// a course of the plan: its layout where one is known, else no rows yet (add your own or paste them from Studis) and the exam out of 100
const course=(c,s,pg,sp)=>{const [id,cr,t,cs,en]=PROG_NAMES[c],x=LAYOUT[id];
  return {c,id,en,sk:cs,cs,cr,t,k:"C",s,pg,...(sp?{sp}:{}),parts:x?x.parts:[],...(x&&x.credit!=null?{credit:x.credit}:{}),...(x?{}:{free:1}),
    exam:t==="Ex"||t==="Cr+Ex"?(x&&x.exam||EX(100)):null}};
const COURSES=[];
for(const [pg,p] of Object.entries(PROGS_X))for(const [s,rows] of Object.entries(p.C))for(const [c,sps] of rows)
  for(const sp of sps?sps.split(" "):[undefined])COURSES.push(course(c,s,pg,sp));
// the programmes, all from programmes.js; sem1 = credits needed by the end of the 1st winter exam period
const PROGS=PROGS_X,DEF_PROG=Object.keys(PROGS)[0];
// the picked programme (the first one until one is picked) and its specialisations (BPC-AUD and BPA-ELE have two)
const prog=()=>typeof S!=="undefined"&&S&&PROGS[S.prog]?S.prog:DEF_PROG,PG=()=>PROGS[prog()];
const specsOf=(pg=prog())=>PROGS[pg].specs||{},hasSpecs=()=>Object.keys(specsOf()).length>0;
const sem1=()=>PG().sem1,total=()=>PG().total;
// a course's definition in the picked programme for the picked specialisation (or one every specialisation has)
// pg: data from elsewhere (a transfer code, a backup) names its own programme, which may not be the one picked on this device
const courseDef=(c,sp,pg=prog())=>COURSES.find(d=>d.c===c&&d.pg===pg&&(!d.sp||d.sp===sp));
// every programme's catalogue: slot ("*W"/"*S" = any year) -> [code, English name, Czech name, credits, ends with,
// T (PV) | E (optional), course id, specialisations ("" = all), PV group]
const PCAT={};
for(const [pg,p] of Object.entries(PROGS_X)){PCAT[pg]={};for(const [s,rows] of Object.entries(p.cat))
  PCAT[pg][s]=rows.map(([c,k,g,sp])=>{const [id,cr,t,cs,en]=PROG_NAMES[c];return [c,en,cs,cr,t,k,id,sp,g]})}
// the catalogue rows of a semester for the picked programme and specialisation; a real semester also offers the
// "any year" rows of its season
const catOwn=s=>(PCAT[prog()][s]||[]).filter(r=>!r[7]||(S.spec&&r[7].split(" ").includes(S.spec)));
const catRows=s=>s[0]==="*"?catOwn(s):[...catOwn(s),...catOwn("*"+s[1]).filter(r=>!catOwn(s).some(x=>x[0]===r[0]))];
// FEKT dean's directive 3/2026 (Směrnice děkana č. 3/2026, Pravidla pro organizaci studia na FEKT): enrol 35 to 75
// credits a year (art. 6); a compulsory course failed is enrolled again the next year and failing it again ends the
// study (art. 10-15), and an enrolled PV course counts as compulsory (Vybrané informace o studiu 2026). Art. 61: for
// 2026/27 the minimums of directive 1/2025 still apply: 11 credits by the end of the 1st winter exam period and 30 a
// year (vyhláška 8/2026); from 2027/28 they become 15 and 35 (art. 16(2)): change sem1 in tools/programmes.py and YEAR_MIN then
// RESIT2: second resits (3rd exam terms) for the whole study = semesters of the standard length (art. 10-15), 6 for a bachelor's
// END_AT: how many such courses end the study (failList in app.js)
const YEAR_MIN=30,YEAR_MAX=75,END_AT=1,RESIT2=()=>PG().years*2;
// shortcut: the final year is exempt from the yearly minimum (art. 16(2)); the tracker still shows it there
function yearTarget(){return YEAR_MIN}
const yearCr=y=>allCourses().filter(d=>cs(d.c).taken[0]===String(y)).reduce((a,d)=>a+d.cr,0);
// the PV groups of the picked programme and specialisation: {key, n, slots, codes, need: {kr}}. A FEKT group needs a
// minimum of credits over the whole study, from courses in any semester; a shortfall in one can't be made up in another
function pvGroups(){
  // before a specialisation is picked, a group takes its minimum from the first specialisation that has it
  const G=PG().groups,need=n=>G[(hasSpecs()?S.spec||"":"")+"|"+n]||G[Object.keys(G).find(k=>k.endsWith("|"+n))]||{kr:0},g={};
  for(const s of [...SLOTS,"*W","*S"])for(const r of catOwn(s))if(r[5]==="T"){const o=g[r[8]]=g[r[8]]||{key:r[8],n:r[8],slots:[],codes:[],cr:r[3],need:need(r[8])};
    if(!o.codes.includes(r[0]))o.codes.push(r[0]);if(!o.slots.includes(s))o.slots.push(s)}
  return Object.values(g);
}
// is a PV group offered in this semester (directly or as an any-year course)?
const pvIn=(g,s)=>g.slots.includes(s)||g.slots.includes("*"+s[1]);
function pvState(grp){
  const ds=allCourses().filter(d=>grp.codes.includes(d.c)),st=d=>cs(d.c).status,nd=grp.need||{c:1};
  const pass=ds.filter(d=>st(d)==="passed"),got=nd.kr?pass.reduce((a,d)=>a+d.cr,0):pass.length;
  if(got>=(nd.kr||nd.c))return {k:"ok",c:pass.map(d=>d.c).join(", "),got};
  const on=ds.find(d=>st(d)!=="failed"&&st(d)!=="passed");if(on)return {k:"on",c:on.c,s:st(on),got};
  return {k:"open",got};
}
// optional and PV courses with a known point layout, by code (app.js allCourses)
const RICH={};
for(const [c,[id]] of Object.entries(PROG_NAMES))if(LAYOUT[id])RICH[c]=LAYOUT[id];
function catFind(code,slot){
  for(const s of [slot,...SLOTS]){const x=catRows(s).find(r=>r[0]===code);if(x)return x}
  return null;
}
function addOptional(code,slot){
  const x=catFind(code,slot);if(!x||S.electives.some(e=>e.c===code))return false;
  S.electives.push({c:x[0],en:x[1],sk:x[2],cr:x[3],t:x[4],g:x[5],id:x[6],s:slot});
  const r=cs(code);r.taken=slot;return true;
}
// FEKT's winter exam plan 2026/27 (vyhláška pro studenty č. 12/2026): the three terms of the exams most programmes share;
// other courses' dates are set by their guarantors in Studis
// shortcut: the course-credit deadline for BPC-TDE and BPC-PC1x (16 Dec 2026) is not filled in; add it as a due date if students ask
const EXAM_UNTIL="2027-02-13";
const EXAM_DATES={};
for(const [cs,d] of [["BPC-EL1","2027-01-08 2027-01-18 2027-01-25"],["BPC-VMP","2027-01-06 2027-01-15 2027-01-26"],
  ["BPC-FY1B BPC-FY1 BPC-FYE","2027-01-04 2027-01-13 2027-01-27"],["BPC-MA1 BPC-MA1B","2026-12-15 2027-01-12 2027-01-22"],
  ["BPC-MPE","2027-01-11 2027-01-21 2027-01-28"],["BPC-MA3 BPC-MA3A BPC-FY2","2027-01-05 2027-01-14 2027-01-25"],
  ["BPC-MVE BPC-MVA BPC-MVAA","2027-01-07 2027-01-19 2027-01-29"],["BPC-SASB","2027-01-12 2027-01-22 2027-02-01"]])
  for(const c of cs.split(" "))EXAM_DATES[c]=d.split(" ");
