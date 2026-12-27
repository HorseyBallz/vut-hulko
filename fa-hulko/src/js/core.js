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

/* ---------- Curriculum: FA VUT, its bachelor's programmes, plans for ac. y. 2026/27 ----------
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
301819:{parts:[P("Tests and assignments in the semester","Testy a úlohy v semestri","Testy a úkoly v semestru",40),CHK("Attendance at the exercises","Účasť na cvičeniach","Účast na cvičeních")],exam:EX(60)}, // MAG-N Matematika a geometrie (40 % / 60 %)
 301821:{parts:[CHK("Two credit tests, at least 15 of 30 points","Dva zápočtové testy, aspoň 15 z 30 bodov","Dva zápočtové testy, alespoň 15 ze 30 bodů",50),CHK("All own work handed in on time","Všetka samostatná práca odovzdaná načas","Veškerá samostatná práce odevzdaná včas"),CHK("Attendance at the seminars, at most 2 excused absences","Účasť na seminároch, najviac 2 ospravedlnené absencie","Účast na seminářích, nejvýše 2 omluvené absence")],exam:EX(100,50)}, // PS1-K Pozemní stavitelství 1 (graded by the exam alone)
 301833:{parts:[],exam:EX(100,50)}, // STM-K Stavební materiály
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
// FA dean's directive 1/2024 (Pravidla pro organizaci studia v BSP a MSP Architektura a urbanismus na FA VUT), art. 8(2)-(3):
// at least 17 credits in the 1st semester, at least 40 in every year; art. 6(3): an exam may be taken twice (a regular term
// and one resit), plus a second resit in any course, but at most 1 × D of them in the whole study (D = years of the
// standard length: 4 for a bachelor's). No yearly cap on enrolled credits
// shortcut: a 3rd exam term stays open in a course after all D are used; lock it there if students ask
// sem1 (programmes.js, per programme) = credits needed by the end of the 1st winter exam period; YEAR_MIN a year;
// YEAR_MAX the most enrolled in a year (Infinity: no cap); END_AT: how many failed retakes end the study (failList in app.js);
// RESIT2: second resits (3rd exam terms) for the whole study, null when the faculty sets no such limit
const YEAR_MIN=40,YEAR_MAX=Infinity,END_AT=1,RESIT2=()=>PG().years;
// counts(d, first): does a passed course count toward a year's minimum and the total (first: toward the 1st semester's)?
// FILL: the kind of course that makes up what the compulsory courses and the PV minimums leave to the total;
// PV_RETAKE: a failed PV course has to be retaken as a compulsory one does
const counts=()=>true,FILL="E",PV_RETAKE=true;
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
// the exam dates a faculty publishes for its shared courses (app.js seedDates); FA has published none
const EXAM_UNTIL="2027-02-13";
const EXAM_DATES={};
