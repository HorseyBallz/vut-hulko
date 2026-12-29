/* ---------- FCH: the texts that differ from the FIT tracker (loaded after strings.js and strings.cs.js) ----------
   Rules and numbers come from core.js (sem1(), total(), YEAR_MIN, YEAR_MAX, RESIT2, the PV groups); keep the two in step.
   Texts that name the programme or its numbers are getters at the end, so they follow the programme picked */
Object.assign(T.en,{
  gateWhat:"Free tracker for bachelor's students at FCH VUT Brno: your points, course credits, exams and credits in one place.",
  gateNote:"Unofficial student tool. Not made or run by VUT or FCH.",
  logoAlt:"Brno University of Technology, Faculty of Chemistry",
  noteY:`Every year needs ${YEAR_MIN} credits by the end of the summer exam period. Winter and summer count together; recognised courses don't. Only compulsory and PV courses count.`,
  rCompS:a=>`all of ${a} must be passed`,rCompNo:"pick your specialisation in Settings",rCompAll:"all must be passed",
  rPv:"PV groups",rPvS:l=>`the minimum of each: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`pick ${n} of ${l}`:`pick one of ${l}`,pvNeedKr:(n,l)=>`${n} credits from ${l}`,
  progUndo:"The courses of your previous choice are hidden, not deleted.",progLbl:"Programme",progD:"Your bachelor's programme at FCH.",rOpt:"PV credits",rOptNeed:(n,p)=>`PV courses must add up to ${n} credits, the groups' minimums included${p?` · ${p} in your plan`:""}`,
  fvOpt:"FCH makes only compulsory courses be retaken, so you don't have to retake it.",
  grpT:"Compulsory electives (PV) · each group needs its minimum",kind:{E:"optional",A:"English",T:"PV"},
  specLbl:"Specialisation",specNone:"Not picked yet",specNoneW:"Not yet",specNote:y=>`Year ${y}'s compulsory courses depend on your specialisation.`,specPickB:"Pick specialisation",
  goBody:w=>`${w}: under FCH's rules your studies end here. If it was a mistake, undo it.`,
  crOver:w=>`<b>${w}:</b> under FCH's rules you can't continue your studies.`,overWhy:(k,y)=>`A compulsory course failed on its repeated enrolment${y?` (year ${y})`:""}`,
  budget:(n,c,s)=>`<b>Resit budget:</b> ${n} exam term${n===1?"":"s"} left in ${c} course${c===1?"":"s"}${s==null?"":` · ${s} of ${RESIT2()} second resits left for your whole study`}`,
  crSemNote:y=>`This semester counts toward year ${y}'s minimum of ${YEAR_MIN} credits.`,
  cr65:n=>`<b>${n} credits enrolled.</b>`,
  endH:"Before the state exam",endFrom:"The thesis and state exam dates are in FCH's calendar for the year (vut.cz, Harmonogram).",
  y65:(y,n)=>`Year ${y}: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} credits`,over65:`over ${YEAR_MAX}`,
});
// a failed optional or PV course needs no retake at FCH (core.js PV_RETAKE), so its next step names neither kind
for(const [l,x] of [["en","Failed · no retake needed"],["sk","Neúspešné · opakovať netreba"],["cs","Neúspěšné · opakovat není třeba"]])T[l].ns={...T[l].ns,optFail:x};
T.en.wel=[["Welcome to Hulko","A tracker for FCH bachelor's students: your points, course credits, exams and credits in one place. Is this your first time here?"],T.en.wel[1],["Your programme","Pick your bachelor's programme and, if it has them, your specialisation. You can change both any time in Settings."],...T.en.wel.slice(2)];
Object.assign(T.sk,{
  gateWhat:"Bezplatný tracker pre bakalárskych študentov FCH VUT v Brne: body, zápočty, skúšky a kredity na jednom mieste.",
  gateNote:"Neoficiálny študentský nástroj. Nevytvorilo ani neprevádzkuje VUT ani FCH.",
  logoAlt:"Vysoké učení technické v Brně, Fakulta chemická",
  noteY:`Každý ročník potrebuje ${YEAR_MIN} kreditov do konca letného skúškového obdobia. Zimný a letný semester sa sčítavajú; uznané predmety nie. Rátajú sa len povinné a PV predmety.`,
  rCompS:a=>`treba splniť všetky predmety ${a}`,rCompNo:"vyber si špecializáciu v Nastaveniach",rCompAll:"treba splniť všetky",
  rPv:"PV skupiny",rPvS:l=>`minimum z každej: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`vyber ${n} z ${l}`:`vyber jeden z ${l}`,pvNeedKr:(n,l)=>`${n} kreditov z ${l}`,
  progUndo:"Predmety z predošlej voľby sú skryté, nie zmazané.",progLbl:"Študijný program",progD:"Tvoj bakalársky program na FCH.",rOpt:"Kredity z PV",rOptNeed:(n,p)=>`PV predmety musia dať spolu ${n} kreditov, vrátane miním skupín${p?` · ${p} v pláne`:""}`,
  fvOpt:"FCH dáva opakovať len povinné predmety, takže tento opakovať nemusíš.",
  grpT:"Povinne voliteľné (PV) · každá skupina potrebuje svoje minimum",kind:{E:"voliteľný",A:"angličtina",T:"PV"},
  specLbl:"Špecializácia",specNone:"Ešte nevybraná",specNoneW:"Ešte nie",specNote:y=>`Povinné predmety ${y}. ročníka závisia od tvojej špecializácie.`,specPickB:"Vybrať špecializáciu",
  goBody:w=>`${w}: podľa pravidiel FCH sa tu tvoje štúdium končí. Ak to bol omyl, vráť to.`,
  crOver:w=>`<b>${w}:</b> podľa pravidiel FCH v štúdiu nemôžeš pokračovať.`,overWhy:(k,y)=>`Povinný predmet neúspešný pri opakovanom zápise${y?` (${y}. ročník)`:""}`,
  budget:(n,c,s)=>`<b>Rezerva termínov:</b> zostávajúce termíny skúšok: ${n} (predmety: ${c})${s==null?"":` · druhé opravné termíny: zostáva ${s} z ${RESIT2()} na celé štúdium`}`,
  crSemNote:y=>`Tento semester sa počíta do minima ${YEAR_MIN} kreditov za ${y}. ročník.`,
  cr65:n=>`<b>${n} zapísaných kreditov.</b>`,
  endH:"Pred štátnicou",endFrom:"Termíny bakalárky a štátnice sú v harmonograme FCH na daný rok (vut.cz, Harmonogram).",
  y65:(y,n)=>`${y}. ročník: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} kreditov`,over65:`nad ${YEAR_MAX}`,
});
T.sk.wel=[["Vitaj v Hulkovi","Tracker pre bakalárskych študentov FCH: body, zápočty, skúšky a kredity na jednom mieste. Si tu prvýkrát?"],T.sk.wel[1],["Tvoj program","Vyber si bakalársky program a, ak ich má, špecializáciu. Oboje zmeníš kedykoľvek v Nastaveniach."],...T.sk.wel.slice(2)];
Object.assign(T.cs,{
  gateWhat:"Bezplatný tracker pro bakalářské studenty FCH VUT v Brně: body, zápočty, zkoušky a kredity na jednom místě.",
  gateNote:"Neoficiální studentský nástroj. Nevytvořilo ani neprovozuje VUT ani FCH.",
  logoAlt:"Vysoké učení technické v Brně, Fakulta chemická",
  noteY:`Každý ročník potřebuje ${YEAR_MIN} kreditů do konce letního zkouškového období. Zimní a letní semestr se sčítají; uznané předměty ne. Počítají se jen povinné a PV předměty.`,
  rCompS:a=>`je třeba splnit všechny předměty ${a}`,rCompNo:"vyber si specializaci v Nastavení",rCompAll:"je třeba splnit všechny",
  rPv:"PV skupiny",rPvS:l=>`minimum z každé: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`vyber ${n} z ${l}`:`vyber jeden z ${l}`,pvNeedKr:(n,l)=>`${n} kreditů z ${l}`,
  progUndo:"Předměty z předchozí volby jsou skryté, ne smazané.",progLbl:"Studijní program",progD:"Tvůj bakalářský program na FCH.",rOpt:"Kredity z PV",rOptNeed:(n,p)=>`PV předměty musí dát dohromady ${n} kreditů, včetně minim skupin${p?` · ${p} v plánu`:""}`,
  fvOpt:"FCH dává opakovat jen povinné předměty, takže tento opakovat nemusíš.",
  grpT:"Povinně volitelné (PV) · každá skupina potřebuje své minimum",kind:{E:"volitelný",A:"angličtina",T:"PV"},
  specLbl:"Specializace",specNone:"Ještě nevybraná",specNoneW:"Ještě ne",specNote:y=>`Povinné předměty ${y}. ročníku závisí na tvé specializaci.`,specPickB:"Vybrat specializaci",
  goBody:w=>`${w}: podle pravidel FCH tady tvoje studium končí. Pokud to byl omyl, vrať to.`,
  crOver:w=>`<b>${w}:</b> podle pravidel FCH ve studiu nemůžeš pokračovat.`,overWhy:(k,y)=>`Povinný předmět neúspěšný při opakovaném zápisu${y?` (${y}. ročník)`:""}`,
  budget:(n,c,s)=>`<b>Rezerva termínů:</b> zbývající termíny zkoušek: ${n} (předměty: ${c})${s==null?"":` · druhé opravné termíny: zbývá ${s} z ${RESIT2()} na celé studium`}`,
  crSemNote:y=>`Tento semestr se počítá do minima ${YEAR_MIN} kreditů za ${y}. ročník.`,
  cr65:n=>`<b>${n} zapsaných kreditů.</b>`,
  endH:"Před státnicí",endFrom:"Termíny bakalářky a státnice jsou v harmonogramu FCH na daný rok (vut.cz, Harmonogram).",
  y65:(y,n)=>`${y}. ročník: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} kreditů`,over65:`nad ${YEAR_MAX}`,
});
T.cs.wel=[["Vítej v Hulkovi","Tracker pro bakalářské studenty FCH: body, zápočty, zkoušky a kredity na jednom místě. Jsi tu poprvé?"],T.cs.wel[1],["Tvůj program","Vyber si bakalářský program a, pokud je má, specializaci. Obojí změníš kdykoli v Nastavení."],...T.cs.wel.slice(2)];
/* ---------- texts that follow the programme picked (core.js PROGS): getters, read each time they are shown ---------- */
{
  const PN=()=>PG().n[LI()],A=()=>PG().a,TT=()=>total(),H=()=>total()/2;
  // Slovak "zo 180" / "z 240", Czech "ze 180" / "z 240": the long form before a number read with sto…
  const zo=(l,n)=>String(n).length===3&&String(n)[0]==="1"?{sk:"zo",cs:"ze"}[l]:"z";
  const get=(o,k,f)=>Object.defineProperty(o,k,{get:f,configurable:true,enumerable:true});
  const X={
    en:{sub:()=>`Study index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · bachelor's · FCH VUT`,ttNone:()=>`No lessons of ${A()} courses found in that file.`,
      note1S:()=>`Year 1 needs ${YEAR_MIN} credits by the end of the summer exam period. The winter semester alone needed ${sem1()}.`,
      minFirst:()=>`${sem1P()?"compulsory credits":"credits"} passed · minimum for the 1st semester`,
      specD:()=>"Your courses follow it.",
      of:()=>`of ${TT()} credits`},
    sk:{sub:()=>`Študijný index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · bakalárske štúdium · FCH VUT`,ttNone:()=>`V súbore sa nenašli hodiny predmetov ${A()}.`,
      note1S:()=>`V 1. ročníku treba ${YEAR_MIN} kreditov do konca letného skúškového obdobia. Samotný zimný semester potreboval ${sem1()}.`,
      minFirst:()=>`získaných kreditov${sem1P()?" z povinných predmetov":""} · minimum za 1. semester`,
      specD:()=>"Riadia sa ňou tvoje predmety.",
      of:()=>`${zo("sk",TT())} ${TT()} kreditov`},
    cs:{sub:()=>`Studijní index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · bakalářské studium · FCH VUT`,ttNone:()=>`V souboru se nenašly hodiny předmětů ${A()}.`,
      note1S:()=>`V 1. ročníku je třeba ${YEAR_MIN} kreditů do konce letního zkouškového období. Samotný zimní semestr potřeboval ${sem1()}.`,
      minFirst:()=>`získaných kreditů${sem1P()?" z povinných předmětů":""} · minimum za 1. semestr`,
      specD:()=>"Řídí se jí tvoje předměty.",
      of:()=>`${zo("cs",TT())} ${TT()} kreditů`}};
  X.en.rPvNone=()=>hasSpecs()?"none in your specialisation":"none in your programme";
  X.sk.rPvNone=()=>hasSpecs()?"tvoja špecializácia žiadne nemá":"tvoj program žiadne nemá";
  X.cs.rPvNone=()=>hasSpecs()?"tvoje specializace žádné nemá":"tvůj program žádné nemá";
  for(const l in X)for(const k in X[l])get(T[l],k,X[l][k]);
  Object.assign(T.en,{crAll:(p,n)=>`${p} / ${TT()} credits passed · ${n} in your plan`,cardOf:n=>`${n} of ${TT()} credits`,rdCr:n=>`Credits ${n}/${TT()}`,
    rOptS:n=>`not needed: compulsory and PV courses make ${TT()}${n?` · ${n} in your plan`:""}`});
  Object.assign(T.sk,{crAll:(p,n)=>`${p} / ${TT()} kreditov získaných · ${n} v pláne`,cardOf:n=>`${n} ${zo("sk",TT())} ${TT()} kreditov`,rdCr:n=>`Kredity ${n}/${TT()}`,
    rOptS:n=>`netreba: povinné a PV predmety dajú ${TT()}${n?` · ${n} v pláne`:""}`});
  Object.assign(T.cs,{crAll:(p,n)=>`${p} / ${TT()} kreditů získáno · ${n} v plánu`,cardOf:n=>`${n} ${zo("cs",TT())} ${TT()} kreditů`,rdCr:n=>`Kredity ${n}/${TT()}`,
    rOptS:n=>`netřeba: povinné a PV předměty dají ${TT()}${n?` · ${n} v plánu`:""}`});
  // the badges for half and all of the credits; each language gets its own copy (T.cs started as a copy of T.sk)
  const MS={en:[h=>`Halfway · ${h} credits`,a=>`All ${a} credits`,h=>`Pass ${h} credits`,a=>`Pass ${a} credits`],
    sk:[h=>`Polovica · ${h} kreditov`,a=>`Všetkých ${a} kreditov`,h=>`Získaj ${h} kreditov`,a=>`Získaj ${a} kreditov`],
    cs:[h=>`Polovina · ${h} kreditů`,a=>`Všech ${a} kreditů`,h=>`Získej ${h} kreditů`,a=>`Získej ${a} kreditů`]};
  for(const l in MS){const [mh,ma,dh,da]=MS[l];T[l].ms={...T[l].ms};T[l].msD={...T[l].msD};
    get(T[l].ms,"half",()=>mh(H()));get(T[l].ms,"all",()=>ma(TT()));get(T[l].msD,"half",()=>dh(H()));get(T[l].msD,"all",()=>da(TT()))}
}
