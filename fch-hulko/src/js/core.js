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

/* ---------- Curriculum: FCH VUT, its bachelor's programmes, plans for ac. y. 2026/27 ----------
   Every programme (courses, PV groups, specialisations) is generated into programmes.js by tools/programmes.sh from
   vut.cz/studenti/programy/program/<id>. This file adds the point layouts of a few 1st-year courses, from each course's
   page (vut.cz/studenti/predmety/detail/<id>, "Způsob zakončení předmětu a pravidla hodnocení"); every other course starts
   with no rows: add your own or paste them from Studis */
// up to a 5th year: a failed year-4 course of a 4-year programme is retaken there (the year picker shows it only then)
const SLOTS=["1W","1S","2W","2S","3W","3S","4W","4S","5W","5S"];
const P=(en,sk,cs,max,min)=>({en,sk,cs,max,min});
const EX=(max,min)=>({max,min});
// a condition from the course page that gives no points of its own: a tick box that course credit needs ticked; pct: the
// share of their points the Studis rows of its kind need to tick it on a paste (features.js isPlan), else a paste leaves it
const CHK=(en,sk,cs,pct)=>({...P(en,sk,cs,0,1),bonus:1,check:1,...(pct?{pct}:{})});
// course id -> its layout: parts (semester points), credit (semester points course credit needs), exam; retry: the course page
// offers another go at the tests (a retake week, a substitute condition), so falling short of credit isn't a fail yet
const LAYOUT={
306060:{parts:[P("Test 1: elementary functions","Test 1: elementárne funkcie","Test 1: elementární funkce",24,12),P("Test 2: chemical calculations","Test 2: chemické výpočty","Test 2: chemické výpočty",36,18),P("Test 3: function analysis","Test 3: priebeh funkcie","Test 3: průběh funkce",40,20),CHK("No unexcused absence","Žiadna neospravedlnená absencia","Žádná neomluvená absence")]}, // BC_PCM1 Matematické aplikace v chemii I
 306061:{parts:[P("Test 1: approximation","Test 1: aproximácia","Test 1: aproximace",32,16),P("Test 2: applications of the integral","Test 2: aplikácie integrálu","Test 2: aplikace integrálu",32,16),P("Test 3: differential equations","Test 3: diferenciálne rovnice","Test 3: diferenciální rovnice",36,18),CHK("No unexcused absence","Žiadna neospravedlnená absencia","Žádná neomluvená absence")]}, // BC_PCM2 Matematické aplikace v chemii II
 306013:{retry:1,credit:18,parts:[P("Written test: mechanics","Písomka: mechanika","Písemka: mechanika",8,4),P("Written test: physical fields","Písomka: fyzikálne polia","Písemka: fyzikální pole",8,4),P("Written tests in exercises","Kontrolné písomky na cvičeniach","Kontrolní písemky ve cvičení",20,10),CHK("Attendance at the exercises","Účasť na cvičeniach","Účast na cvičeních")],exam:EX(64,32)}, // BC_FYZ Fyzika
};
// a course of the plan: its layout where one is known, else no rows yet (add your own or paste them from Studis) and the exam out of 100;
// o: the row's own [id, credits, ends with, names] where they differ from PROG_NAMES (programmes.js)
const course=(c,s,pg,sp,o)=>{const [id,cr,t,cs,en]=o||PROG_NAMES[c],x=LAYOUT[id];
  return {c,id,en,sk:cs,cs,cr,t,k:"C",s,pg,...(sp?{sp}:{}),parts:x?x.parts:[],...(x&&x.credit!=null?{credit:x.credit}:{}),...(x?{}:{free:1}),...(x&&x.retry?{retry:1}:{}),
    exam:t==="Ex"||t==="Cr+Ex"?(x&&x.exam||EX(100)):null}};
const COURSES=[];
for(const [pg,p] of Object.entries(PROGS_X))for(const [s,rows] of Object.entries(p.C))for(const [c,sps,o] of rows)
  for(const sp of sps?sps.split(" "):[undefined])COURSES.push(course(c,s,pg,sp,o));
// the programmes, all from programmes.js; sem1 = credits needed by the end of the 1st winter exam period
const PROGS=PROGS_X,DEF_PROG=Object.keys(PROGS)[0];
// the picked programme (the first one until one is picked) and its specialisations (see programmes.js)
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
  PCAT[pg][s]=rows.map(([c,k,g,sp,o])=>{const [id,cr,t,cs,en]=o||PROG_NAMES[c];return [c,en,cs,cr,t,k,id,sp,g]})}
// the catalogue rows of a semester for the picked programme and specialisation; a real semester also offers the
// "any year" rows of its season
const catOwn=s=>(PCAT[prog()][s]||[]).filter(r=>!r[7]||(S.spec&&r[7].split(" ").includes(S.spec)));
const catRows=s=>s[0]==="*"?catOwn(s):[...catOwn(s),...catOwn("*"+s[1]).filter(r=>!catOwn(s).some(x=>x[0]===r[0]))];
// FCH's programme pages for 2026/27 (vut.cz/studenti/programy/program/9883 and the others): at least 13 credits from
// compulsory courses in the 1st semester, and at least 40 credits from compulsory and PV courses every year; optional
// courses count toward neither, nor toward the 180, which compulsory and PV courses make up (AAEFCH: 167 P + 13 PV).
// CHTPO (program/9890) asks for 10 credits in the 1st semester, PV ones included (tools/programmes.json sem1).
// A failed PV course "může, ale nemusí" be enrolled again; only a failed repeated compulsory course ends the study.
// (FCH's own Pravidla pro organizaci studia isn't on VUT's notice board; SZŘ art. 16(2) is 17 / 40, which FCH lowers for
// the 1st semester.) Exams: SZŘ art. 12, two terms, unless FCH adds a second resit
// sem1 (programmes.js, per programme) = credits needed by the end of the 1st winter exam period; YEAR_MIN a year;
// YEAR_MAX the most enrolled in a year (Infinity: no cap); END_AT: how many failed retakes end the study (failList in app.js);
// RESIT2: second resits (3rd exam terms) for the whole study, null when the faculty sets no such limit
const YEAR_MIN=40,YEAR_MAX=Infinity,END_AT=1,RESIT2=null;
// counts(d, first): does a passed course count toward a year's minimum and the total (first: toward the 1st semester's)?
// An English-taught twin (BA_ZLT next to the compulsory BC_ZLT, made optional by tools/programmes.py) is the compulsory
// course of a student taught in English, so it counts like one
const twin=d=>d.k==="E"&&/^BA_/.test(d.c)&&COURSES.some(x=>x.pg===prog()&&x.s===d.s&&x.c==="BC_"+d.c.slice(3)&&(!x.sp||x.sp===S.spec));
// the 1st semester's minimum counts compulsory credits only ("13 kreditů z povinných předmětů"), but in CHTPO its
// PV ones too (program/9890: "za 1. semestr získat alespoň 10 kreditů"; optional ones never count)
const sem1P=()=>prog()!=="CHTPO";
const counts=(d,first)=>d.k==="C"||(!(first&&sem1P())&&d.k==="T")||twin(d);
// FILL: the kind of course that makes up what the compulsory courses (and, for optional "E" ones, the PV minimums) leave
// to the total; PV_RETAKE: a failed PV course has to be retaken as a compulsory one does
const FILL="T",PV_RETAKE=false;
function yearTarget(){return YEAR_MIN}
const yearCr=y=>allCourses().filter(d=>cs(d.c).taken[0]===String(y)).reduce((a,d)=>a+d.cr,0);
// the PV groups of the picked programme and specialisation: {key, n, slots, codes, at ["slot|code"], crs {code: credits}, need: {kr} or {c}}. A group
// needs a minimum of credits ({kr}) or of courses ({c}) from its own list, whichever its plan names
function pvGroups(){
  // before a specialisation is picked, a group takes its minimum from the first specialisation that has it
  const G=PG().groups,need=n=>G[(hasSpecs()?S.spec||"":"")+"|"+n]||G[Object.keys(G).find(k=>k.endsWith("|"+n))]||{kr:0},g={};
  for(const s of [...SLOTS,"*W","*S"])for(const r of catOwn(s))if(r[5]==="T"){const o=g[r[8]]=g[r[8]]||{key:r[8],n:r[8],slots:[],codes:[],at:[],crs:{},cr:r[3],need:need(r[8])};
    if(!o.codes.includes(r[0])){o.codes.push(r[0]);o.crs[r[0]]=r[3]}if(!o.slots.includes(s))o.slots.push(s);o.at.push(s+"|"+r[0])}
  return Object.values(g);
}
// is a PV group offered in this semester (directly or as an any-year course)?
const pvIn=(g,s)=>g.slots.includes(s)||g.slots.includes("*"+s[1]);
// a course counts toward the group of the semester it is taken in (or of that season's any-year row): one code can be in
// another group in each semester (FaVU's VSDH1: "3. semestr" in 2W, "7. semestr" in 4W), and FCH's BC_MIB, PV in 2W and
// compulsory in 3W, fills the 2W group only when taken in 2W
const inGrp=(g,d)=>{const s=cs(d.c).taken;return g.at.includes(s+"|"+d.c)||g.at.includes("*"+s[1]+"|"+d.c)};
function pvState(grp){
  const ds=allCourses().filter(d=>inGrp(grp,d)),st=d=>cs(d.c).status,nd=grp.need||{c:1};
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
// the exam dates a faculty publishes for its shared courses (app.js seedDates); FCH has published none
const EXAM_UNTIL="2027-02-13";
const EXAM_DATES={};
