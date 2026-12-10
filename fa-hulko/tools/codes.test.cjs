// self-check for this faculty's course-code shapes in pasted Studis pages and timetable events, and for its rules: node tools/codes.test.cjs
// (FCH's codes hold underscores and run long: BC_ACH, BC_BAP_AAEFCH; FP's start with a small letter: epP, mak1P)
const fs=require("fs"),src=fs.readFileSync(__dirname+"/../src/js/features.js","utf8");
const grab=re=>{const m=re.exec(src);if(!m)throw Error("not found: "+re);return m[0]};
const {isCode,icsCode}=new Function(grab(/const IS_HEAD=.*;/)+"\n"+grab(/function isCode[\s\S]*?\|\|null\}/)+"\n"+grab(/function icsCode[\s\S]*?\|\|null\}/)+";return {isCode,icsCode}")();
let bad=0;const eq=(a,b,m)=>{if(a!==b){console.error("FAIL",m,JSON.stringify(a),"≠",JSON.stringify(b));bad++}};
const known=new Set(["BC_ACH","BC_BAP_AAEFCH","epP","mak1P","1-D-VPSP1","ZAR-A","BHA102-A","ILG"]);
for(const c of known)eq(isCode(`Detail předmětu\n${c} - NĚJAKÝ PŘEDMĚT (A.R. 2026/2027)\nDílčí hodnocení`,known),c,"header "+c);
eq(isCode("BC_ACH - ANORGANICKÁ CHEMIE (A.R. 2026/2027)",new Set()),"BC_ACH","unknown underscore code still read whole");
eq(isCode("Studis - Detail předmětuILG - LINEÁRNÍ ALGEBRA (A.R. 2026/2027)",known),null,"page title is no course");
eq(isCode("Studis - Detail předmětuepP - EKONOMIKA PODNIKU (A.R. 2026/2027)",known),null,"a known small-letter code glued to the title is no course");
eq(icsCode("BC_ACH přednáška",known),"BC_ACH","timetable: underscore code");
eq(icsCode("BC_BAP_AAEFCH konzultace",known),"BC_BAP_AAEFCH","timetable: long code");
eq(icsCode("mak1P cvičení",known),"mak1P","timetable: small letter");
eq(icsCode("BHA102-A přednáška",known),"BHA102-A","timetable: hyphenated code");
// the rules: the tracker's own scripts run here with stand-ins for the browser, as in beta-hulko/tests/clean.test.js (any
// name they reach for at load, document and the like, takes any call); ev(code) runs code among them
const rd=f=>fs.readFileSync(__dirname+"/../src/js/"+f,"utf8");
const any=new Proxy(function(){},{get:(o,k)=>k===Symbol.toPrimitive?()=>"":any,apply:()=>any,construct:()=>any});
const env={setTimeout(){},setInterval(){},matchMedia:()=>({matches:false,addEventListener(){}}),navigator:{userAgent:"",maxTouchPoints:0},localStorage:{getItem:()=>null,setItem(){},removeItem(){}}};
const ev=new Function("g","with(g){"+["programmes.js","core.js","strings.js","strings.cs.js","faculty.js","app.js","features.js"].map(rd).join("\n;\n")+"\n;return s=>eval(s)}")(new Proxy(env,{has:(o,k)=>k in o||!(k in globalThis),get:(o,k)=>k===Symbol.unscopables?undefined:k in o?o[k]:any}));
const load=st=>ev(`load(${JSON.stringify(st)})`);
// a code of 13 to 16 characters (FCH's BC_BAP_AAEFCH, BC_BAP_CHCHTE) keeps its record, its history and an optional course
// through clean(), on load and again after a save
load({courses:{BC_BAP_AAEFCH:{status:"passed"}},electives:[{c:"BC_BAP_CHCHTE",n:"Thesis",cr:12,t:"Cr",s:"3S"}],log:[{t:1,c:"BC_BAP_AAEFCH",f:"status",a:"enrolled",b:"passed"}]});
load(JSON.parse(ev("JSON.stringify(S)")));
eq(ev("(S.courses.BC_BAP_AAEFCH||{}).status"),"passed","clean() keeps a 13-character course");
eq(ev("S.log.length"),1,"clean() keeps a 13-character course's history");
eq(ev("S.electives.map(e=>e.c).join()"),"BC_BAP_CHCHTE","clean() keeps a 13-character optional course");
const FAC=ev("FAC");
// a passed course's panel says its grade, points and credits (faculty.js once took over strings.js's pvG with the PV label)
load({});ev(`const d=allCourses().find(x=>x.t==="Cr");cs(d.c).status="passed";const e=allCourses().find(x=>x.t==="Ex"||x.t==="Cr+Ex");Object.assign(cs(e.c),{status:"passed",exam:["92","",""]})`);
const panel=f=>ev(`(d=>passPanel(d,calc(d)).match(/<p>(.*?)<\\/p>/)[1])(allCourses().find(x=>(${f})&&cs(x.c).status==="passed"))`);
eq(/^\d+ credits? earned$/.test(panel('x.t==="Cr"')),true,"a passed course-credit course: its credits, not null");
eq(/^Grade [A-E] · /.test(panel('x.t==="Ex"||x.t==="Cr+Ex"')),true,"a passed exam course: its grade, points and credits");
// the semesters you can move through are those of the programme's years (ÚSI's master's: 2), not always 1-3
load({});eq(ev("slotsShown().length"),ev("2*PG().years"),"every year of the programme and no more");
// a graded course credit with a part under its minimum isn't done, whatever its total (FCH's BC_PCM1, ÚSI's ESEKO)
ev(`S.courses.X={status:"enrolled",pts:{p0:"10",p1:"45"},extra:[],maxOv:{},exam:["","",""],enroll:1,taken:"1W"};globalThis.cc={c:"X",t:"ClCr",parts:[P("A","A","A",50,20),P("B","B","B",50)],exam:null}`);
eq(ev(`nextStep(cc,calc(cc),cs("X"),"enrolled")`),"A: 10 more pts needed","ClCr: the part's minimum, not \"Done\"");
eq(ev(`calc(cc).passedPts`),false,"ClCr: no pass with a part under its minimum");
// a Studis paste ticks an "at least X" box only when its rows reach that share, and adds no rows for them
const paste=(c,rows)=>ev(`JSON.stringify(isPlan(allCourses().find(x=>x.c==="${c}"),${JSON.stringify(rows.map(([n,max,pts])=>({n,max,pts,kids:[]})))}).map(x=>[x.key?1:0,x.ch]))`);
if(FAC==="fast"){load({prog:"SIS",spec:"K"});eq(paste("BAA101",[["Zápočtový test 1",20,3],["Zápočtový test 2",20,4]]),"[[1,false]]","FAST BAA101: 7 of 40 is under 40 %");eq(paste("BAA101",[["Zápočtový test 1",20,10],["Zápočtový test 2",20,8]]),"[[1,true]]","FAST BAA101: 18 of 40 ticks it")}
if(FAC==="fa"){load({prog:"AU"});eq(paste("PS1-K",[["Zápočtový test 1",15,12],["Zápočtový test 2",15,2]]),"[[1,false]]","FA PS1-K: 14 of 30 is under 15");eq(paste("PS1-K",[["Zápočtový test 1",15,12],["Zápočtový test 2",15,5]]),"[[1,true]]","FA PS1-K: 17 of 30 ticks it")}
if(FAC==="favu"){load({prog:"VUM",spec:"ENV"});eq(paste("1EST-1",[["Docházka",10,2]]),"[[1,false]]","FaVU 1EST-1: a paste leaves the attendance box to you")}
// a failed course of the final year can still be retaken a year later (a 4-year programme's year 4 too)
for(const pg of ev("Object.keys(PROGS)")){load({prog:pg});eq(ev(`SLOTS.indexOf(PG().years+"S")+2<SLOTS.length`),true,pg+": the final year's courses can be retaken")}
if(FAC==="usi"){load({prog:"EID"});
  eq(paste("ESEKO",[["Seminární práce",10,8],["Samostatné úkoly",10,7],["Zápočtový test",20,15],["Písemná zkouška",60,45]]),"[[1,true],[1,true],[1,true],[1,true]]","ÚSI ESEKO: a paste fills its four rows, no new ones")}
if(FAC==="fast"){load({prog:"SIS",spec:"K"});eq(paste("BCA101",[["Test názvosloví",10,8],["Test výpočty",10,6]]),"[[1,true]]","FAST BCA101: the tests go to the points row, not to a box")}
// a course whose page offers another go at the tests (core.js LAYOUT retry) isn't failed when they fall short (FP mak1P)
if(FAC==="fp"){load({prog:"EAM"});ev(`Object.assign(cs("mak1P"),{status:"enrolled",enroll:2,taken:"2W",pts:{p0:"5",p1:"6"}});autoStatus("mak1P")`);
  eq(ev(`cs("mak1P").status+" "+JSON.stringify(fails().over)`),"enrolled null","FP mak1P: tests short of 16 wait for the week-13 retake")}
// the PV minimum counts each course once, also one already added from the list (FP UAD's 2-course groups)
if(FAC==="fp"){load({prog:"UAD"});const m0=ev("pvMin()");ev(`addOptional("ssrP",pvGroups().find(g=>g.codes.includes("ssrP")).slots[0])`);eq(ev("pvMin()"),m0,"FP UAD: adding ssrP doesn't change the PV minimum")}
// one course per code: no specialisation has a code compulsory in two semesters (FAST BPC-SIS E/MI's BHA104 was)
eq(ev(`Object.entries(PROGS_X).flatMap(([pg,p])=>Object.keys(p.specs||{"":0}).flatMap(sp=>{const c=COURSES.filter(d=>d.pg===pg&&(!d.sp||d.sp===sp)).map(d=>d.c);return c.filter((x,i)=>c.indexOf(x)!==i).map(x=>pg+"/"+sp+":"+x)})).join()`),"","no code is compulsory twice in a specialisation");
// a course without an English title shows its Czech name in English (VUT's English page leaves the name empty)
eq(ev("Object.entries(PROG_NAMES).filter(([c,x])=>!x[4]).map(([c])=>c).join()"),"","every course has an English name");
eq(ev('nm({en:"",sk:"Stavba",cs:"Stavba"})'),"Stavba","nm() falls back to the Czech name");
if(FAC==="fch"){
  // FCH counts compulsory credits toward the 1st semester's 13, compulsory and PV ones toward a year and the 180, and an
  // English-taught twin like its compulsory course; optional ones toward none
  load({prog:"AAEFCH"});ev(`for(const c of ["BC_BIOE","BC_EK","BC_CHI1","BC_UECH"])cs(c).status="passed";for(const c of ["BC_PCM1","BA_ZLT"]){addOptional(c,"1W");cs(c).status="passed"}`);
  ev(`S.electives.push({c:"OWN8",en:"Own",sk:"Own",cr:8,t:"Cr",s:"1S",g:"E"});cs("OWN8").taken="1S";cs("OWN8").status="passed"`);
  eq(ev(`stats().bySlot["1W"]+" "+stats().byYear["1"]+" "+stats().passed`),"12 14 14","FCH: 1st semester, year 1 and total");
  eq(ev("optNeed()"),13,"FCH: PV courses make up what the 167 compulsory credits leave to the 180");
  // a PV course failed on its repeated enrolment doesn't end the study at FCH, a compulsory one does
  load({prog:"CHTP",spec:"BT"});ev(`addOptional("BC_SO_P","2W");Object.assign(cs("BC_SO_P"),{status:"failed",enroll:2,taken:"3W"})`);
  eq(ev("fails().over"),null,"FCH: a failed PV retake doesn't end the study");
  ev(`Object.assign(cs("BC_MAT1"),{status:"failed",enroll:2,taken:"2W"})`);
  eq(ev("JSON.stringify(fails().over)"),'["again","2"]',"FCH: a failed compulsory retake ends it");
  // CHTP's year-1 and year-2 groups "A" (pages 18375 and 18374) stay two groups
  load({prog:"CHTP",spec:"BT"});ev(`addOptional("BC_ETI","1S");cs("BC_ETI").status="passed"`);
  eq(ev(`pvGroups().filter(g=>/^A( \\(2\\))?$/.test(g.key)).map(g=>g.key+":"+pvState(g).k).join()`),"A:ok,A (2):open","FCH CHTP: year 2's group A still needs its own credits");
  // CHTPO asks for 10 credits in the 1st semester (program/9890), PV ones included
  load({prog:"CHTPO",spec:"BT"});ev(`cs("BC_CHI1").status="passed";addOptional("BC_FPO","1W");cs("BC_FPO").status="passed";addOptional("BC_PCM1","1W");cs("BC_PCM1").status="passed"`);
  eq(ev(`sem1()+" "+stats().bySlot["1W"]`),"10 9","FCH CHTPO: 10 in the 1st semester, PV credits count");
  // BC_MIB is PV in 2W and compulsory in 3W (obor/18378): one course, which fills the 2W group only when taken in 2W, also
  // from data saved when it was a 2W optional course
  load({prog:"CHTPO",spec:"BT"});ev(`cs("BC_MIB").status="passed"`);
  eq(ev(`allCourses().filter(d=>d.c==="BC_MIB").map(d=>d.s+d.k).join()+" "+pvState(pvGroups().find(g=>g.key==="A (3)")).k`),"3WC open","FCH CHTPO: BC_MIB is compulsory in 3W");
  load({prog:"CHTPO",spec:"BT",electives:[{c:"BC_MIB",en:"Microbiology",sk:"Mikrobiologie",cr:4,t:"Ex",g:"T",id:306070,s:"2W"}],courses:{BC_MIB:{status:"passed",taken:"2W"}}});
  eq(ev(`allCourses().filter(d=>d.c==="BC_MIB").length+" "+stats().passed+" "+pvState(pvGroups().find(g=>g.key==="A (3)")).k`),"1 4 ok","FCH: an old 2W optional BC_MIB counts once");
}else if(FAC==="favu"){
  // a PV course counts in the group of its own semester: VSDH1 in 4W is "7. semestr", not "3. semestr"
  load({prog:"DES",spec:"GD1"});ev(`addOptional("VSDH1","4W");cs("VSDH1").status="passed"`);
  eq(ev(`pvGroups().filter(g=>/ [37]\\. semestr$/.test(g.key)).map(g=>g.key.slice(-10)+" "+pvState(g).got).join()`),"3. semestr 0,7. semestr 2","FaVU: VSDH1 in 4W fills the 7th semester's group");
  eq(ev(`(catRows("2S").find(r=>r[0]==="KV2")||[])[5]`),"E","FaVU: KV2 is optional in 2S");
}else{
  load({});ev(`const d=allCourses().find(x=>x.s==="1W"&&x.k==="C");cs(d.c).status="passed";S.electives.push({c:"OWN8",en:"Own",sk:"Own",cr:8,t:"Cr",s:"1W",g:"E"});cs("OWN8").taken="1W";cs("OWN8").status="passed"`);
  eq(ev(`stats().bySlot["1W"]===stats().passed&&stats().passed===allCourses().find(x=>x.s==="1W"&&x.k==="C").cr+8`),true,"every passed course counts here, optional ones too");
}
// a row with its own course id, credits or ending keeps them (tools/programmes.py), and an optional course saved before a
// corrected plan takes the row of its semester on load (events.js migrate)
const refresh=fs.readFileSync(__dirname+"/../src/js/events.js","utf8").match(/  for\(const e of S\.electives\)\{const x=e\.id&&catRows.*\n/)[0];
if(FAC==="usi"){eq(ev("Object.values(PROGS).map(p=>p.sem1).join()"),"10,10,10","ÚSI: 10 credits in the 1st semester (rector's directive 70/2017 art. 4(1))");load({prog:"REI"});eq(ev(`allCourses().find(d=>d.c==="SSANJ").cr`),3,"ÚSI REI: SSANJ 3 credits");load({prog:"EID"});eq(ev(`allCourses().find(d=>d.c==="SSANJ").cr`),1,"ÚSI EID: SSANJ 1 credit")}
if(FAC==="fch"){load({prog:"ECHBM",electives:[{c:"BC_ISO",en:"x",sk:"x",cr:2,t:"ClCr",g:"T",id:306129,s:"2S"},{c:"OWN1",en:"Own",sk:"Own",cr:5,t:"Cr",s:"2S",g:"E"}]});ev(refresh);
  eq(ev("S.electives.map(e=>e.c+':'+e.cr).join()"),"BC_ISO:3,OWN1:5","FCH ECHBM: a saved BC_ISO takes its 3 credits, an own course keeps its own")}
if(FAC==="favu"){load({prog:"DES",spec:"GD1"});ev(`addOptional("13DPZ","1S")`);eq(ev("S.electives[0].id"),302985,"FaVU: 13DPZ in 1S is the summer course")}
if(FAC==="fast"){load({prog:"SI",spec:"S"});eq(ev(`allCourses().find(d=>d.c==="BYA001").id`),303328,"FAST SI/S: BYA001 in 3S links its own course page")}
// the deadline bar ends where the year's calendar ends: a final year's own dates (calLast), FP's extended exam period, FAST's
// supplementary term, FAST BPC-ENI's last (winter) semester
const end=(st,v,sl)=>{load(st);return ev(`(d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"))(new Date(deadlineWindow("${v}","${sl}").b-864e5))`)};
if(FAC==="usi"){eq(end({prog:"EID",me:2},"sem","2S"),"2027-05-28","ÚSI: the 2nd year's exams end 28 May");eq(end({prog:"EID",me:1},"sem","1S"),"2027-06-25","ÚSI: the 1st year's 25 Jun")}
if(FAC==="fp"){eq(end({prog:"EP",me:1},"sem","1S"),"2027-06-27","FP: the extended exam period ends 27 Jun");eq(end({prog:"EP",me:3},"sem","3S"),"2027-05-23","FP: the final year's check 23 May")}
if(FAC==="fa"){eq(end({prog:"AU",me:4},"sem","4S"),"2027-05-11","FA: the final year's check before the state exam 11 May")}
if(FAC==="fast"){eq(end({prog:"SIS",spec:"K",me:3},"sem","3S"),"2027-05-28","FAST: a final year's check 28 May");eq(end({prog:"APS",me:4},"sem","4S"),"2027-06-25","FAST APS: its usual year");
  eq(end({prog:"ENI",me:4},"all",""),"2027-02-05","FAST ENI: the study ends with the 4th-year winter")}
// a course passed on its points before its page's conditions became tick boxes stays passed (events.js migrate, chk1)
const chk1=fs.readFileSync(__dirname+"/../src/js/events.js","utf8").match(/  if\(!S\.chk1\).*\n/)[0];
{const d=ev("COURSES.find(d=>d.parts.some(p=>p.check))");if(d){load({prog:d.pg,...(d.sp?{spec:d.sp}:{}),courses:{[d.c]:{status:"passed",auto:1,taken:d.s}}});
  ev(chk1);ev(`autoStatus(${JSON.stringify(d.c)})`);eq(ev(`cs(${JSON.stringify(d.c)}).status`),"passed",d.c+": passed before its new tick box, still passed")}}
process.exitCode=bad?1:0;if(!bad)console.log("ok: this faculty's course codes in Studis pages and timetables, and its rules");
