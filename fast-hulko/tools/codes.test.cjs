// self-check for this faculty's course-code shapes in pasted Studis pages and timetable events: node tools/codes.test.cjs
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
process.exitCode=bad?1:0;if(!bad)console.log("ok: this faculty's course codes in Studis pages and timetables");
