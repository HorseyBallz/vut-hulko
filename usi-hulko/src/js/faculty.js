/* ---------- ÚSI: the texts that differ from the FIT tracker (loaded after strings.js and strings.cs.js) ----------
   Rules and numbers come from core.js (sem1(), total(), YEAR_MIN, YEAR_MAX, RESIT2, the PV groups); keep the two in step.
   Texts that name the programme or its numbers are getters at the end, so they follow the programme picked */
Object.assign(T.en,{
  gateWhat:"Free tracker for master's students at ÚSI VUT Brno: your points, course credits, exams and credits in one place.",
  gateNote:"Unofficial student tool. Not made or run by VUT or ÚSI.",
  logoAlt:"Brno University of Technology, Institute of Forensic Engineering",
  noteY:`Every year needs ${YEAR_MIN} credits by the end of the summer exam period. Winter and summer count together; recognised courses don't.`,
  rCompS:a=>`all of ${a} must be passed`,rCompNo:"pick your specialisation in Settings",rCompAll:"all must be passed",
  rPv:"PV groups",rPvS:l=>`the minimum of each: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`pick ${n} of ${l}`:`pick one of ${l}`,pvNeedKr:(n,l)=>`${n} credits from ${l}`,
  progUndo:"The courses of your previous choice are hidden, not deleted.",progLbl:"Programme",progD:"Your master's programme at ÚSI.",rOptNeed:(n,p)=>`${n} credits needed beyond compulsory and PV courses${p?` · ${p} in your plan`:""}`,
  grpT:"Compulsory electives (PV) · each group needs its minimum",kind:{E:"optional",A:"English",T:"PV"},
  specLbl:"Specialisation",specNone:"Not picked yet",specNoneW:"Not yet",specNote:y=>`Year ${y}'s compulsory courses depend on your specialisation.`,specPickB:"Pick specialisation",
  goBody:w=>`${w}: under ÚSI's rules your studies end here. If it was a mistake, undo it.`,
  crOver:w=>`<b>${w}:</b> under ÚSI's rules you can't continue your studies.`,overWhy:(k,y)=>`A compulsory course failed on its repeated enrolment${y?` (year ${y})`:""}`,
  budget:(n,c,s)=>`<b>Resit budget:</b> ${n} exam term${n===1?"":"s"} left in ${c} course${c===1?"":"s"}${s==null?"":` · ${s} of ${RESIT2()} second resits left for your whole study`}`,
  crSemNote:y=>`This semester counts toward year ${y}'s minimum of ${YEAR_MIN} credits.`,
  cr65:n=>`<b>${n} credits enrolled.</b>`,
  dlStudy:p=>`${p}% of your master's study time has passed`,endH:"Before the state exam",endFrom:"The thesis and state exam dates are in ÚSI's calendar for the year (vut.cz, Harmonogram).",
  y65:(y,n)=>`Year ${y}: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} credits`,over65:`over ${YEAR_MAX}`,
});
T.en.wel=[["Welcome to Hulko","A tracker for ÚSI master's students: your points, course credits, exams and credits in one place. Is this your first time here?"],T.en.wel[1],["Your programme","Pick your master's programme and, if it has them, your specialisation. You can change both any time in Settings."],...T.en.wel.slice(2)];
Object.assign(T.sk,{
  gateWhat:"Bezplatný tracker pre magisterských študentov ÚSI VUT v Brne: body, zápočty, skúšky a kredity na jednom mieste.",
  gateNote:"Neoficiálny študentský nástroj. Nevytvorilo ani neprevádzkuje VUT ani ÚSI.",
  logoAlt:"Vysoké učení technické v Brně, Ústav soudního inženýrství",
  noteY:`Každý ročník potrebuje ${YEAR_MIN} kreditov do konca letného skúškového obdobia. Zimný a letný semester sa sčítavajú; uznané predmety nie.`,
  rCompS:a=>`treba splniť všetky predmety ${a}`,rCompNo:"vyber si špecializáciu v Nastaveniach",rCompAll:"treba splniť všetky",
  rPv:"PV skupiny",rPvS:l=>`minimum z každej: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`vyber ${n} z ${l}`:`vyber jeden z ${l}`,pvNeedKr:(n,l)=>`${n} kreditov z ${l}`,
  progUndo:"Predmety z predošlej voľby sú skryté, nie zmazané.",progLbl:"Študijný program",progD:"Tvoj magisterský program na ÚSI.",rOptNeed:(n,p)=>`treba ${n} kreditov nad povinné a PV predmety${p?` · ${p} v pláne`:""}`,
  grpT:"Povinne voliteľné (PV) · každá skupina potrebuje svoje minimum",kind:{E:"voliteľný",A:"angličtina",T:"PV"},
  specLbl:"Špecializácia",specNone:"Ešte nevybraná",specNoneW:"Ešte nie",specNote:y=>`Povinné predmety ${y}. ročníka závisia od tvojej špecializácie.`,specPickB:"Vybrať špecializáciu",
  goBody:w=>`${w}: podľa pravidiel ÚSI sa tu tvoje štúdium končí. Ak to bol omyl, vráť to.`,
  crOver:w=>`<b>${w}:</b> podľa pravidiel ÚSI v štúdiu nemôžeš pokračovať.`,overWhy:(k,y)=>`Povinný predmet neúspešný pri opakovanom zápise${y?` (${y}. ročník)`:""}`,
  budget:(n,c,s)=>`<b>Rezerva termínov:</b> zostávajúce termíny skúšok: ${n} (predmety: ${c})${s==null?"":` · druhé opravné termíny: zostáva ${s} z ${RESIT2()} na celé štúdium`}`,
  crSemNote:y=>`Tento semester sa počíta do minima ${YEAR_MIN} kreditov za ${y}. ročník.`,
  cr65:n=>`<b>${n} zapísaných kreditov.</b>`,
  dlStudy:p=>`prešlo ${p} % času tvojho magisterského štúdia`,endH:"Pred štátnicou",endFrom:"Termíny diplomovky a štátnice sú v harmonograme ÚSI na daný rok (vut.cz, Harmonogram).",
  y65:(y,n)=>`${y}. ročník: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} kreditov`,over65:`nad ${YEAR_MAX}`,
});
T.sk.wel=[["Vitaj v Hulkovi","Tracker pre magisterských študentov ÚSI: body, zápočty, skúšky a kredity na jednom mieste. Si tu prvýkrát?"],T.sk.wel[1],["Tvoj program","Vyber si magisterský program a, ak ich má, špecializáciu. Oboje zmeníš kedykoľvek v Nastaveniach."],...T.sk.wel.slice(2)];
Object.assign(T.cs,{
  gateWhat:"Bezplatný tracker pro magisterské studenty ÚSI VUT v Brně: body, zápočty, zkoušky a kredity na jednom místě.",
  gateNote:"Neoficiální studentský nástroj. Nevytvořilo ani neprovozuje VUT ani ÚSI.",
  logoAlt:"Vysoké učení technické v Brně, Ústav soudního inženýrství",
  noteY:`Každý ročník potřebuje ${YEAR_MIN} kreditů do konce letního zkouškového období. Zimní a letní semestr se sčítají; uznané předměty ne.`,
  rCompS:a=>`je třeba splnit všechny předměty ${a}`,rCompNo:"vyber si specializaci v Nastavení",rCompAll:"je třeba splnit všechny",
  rPv:"PV skupiny",rPvS:l=>`minimum z každé: ${l}`,
  pvGrp:n=>n,pvNeed:(l,n=1)=>n>1?`vyber ${n} z ${l}`:`vyber jeden z ${l}`,pvNeedKr:(n,l)=>`${n} kreditů z ${l}`,
  progUndo:"Předměty z předchozí volby jsou skryté, ne smazané.",progLbl:"Studijní program",progD:"Tvůj magisterský program na ÚSI.",rOptNeed:(n,p)=>`je třeba ${n} kreditů nad povinné a PV předměty${p?` · ${p} v plánu`:""}`,
  grpT:"Povinně volitelné (PV) · každá skupina potřebuje své minimum",kind:{E:"volitelný",A:"angličtina",T:"PV"},
  specLbl:"Specializace",specNone:"Ještě nevybraná",specNoneW:"Ještě ne",specNote:y=>`Povinné předměty ${y}. ročníku závisí na tvé specializaci.`,specPickB:"Vybrat specializaci",
  goBody:w=>`${w}: podle pravidel ÚSI tady tvoje studium končí. Pokud to byl omyl, vrať to.`,
  crOver:w=>`<b>${w}:</b> podle pravidel ÚSI ve studiu nemůžeš pokračovat.`,overWhy:(k,y)=>`Povinný předmět neúspěšný při opakovaném zápisu${y?` (${y}. ročník)`:""}`,
  budget:(n,c,s)=>`<b>Rezerva termínů:</b> zbývající termíny zkoušek: ${n} (předměty: ${c})${s==null?"":` · druhé opravné termíny: zbývá ${s} z ${RESIT2()} na celé studium`}`,
  crSemNote:y=>`Tento semestr se počítá do minima ${YEAR_MIN} kreditů za ${y}. ročník.`,
  cr65:n=>`<b>${n} zapsaných kreditů.</b>`,
  dlStudy:p=>`uplynulo ${p} % času tvého magisterského studia`,endH:"Před státnicí",endFrom:"Termíny diplomky a státnice jsou v harmonogramu ÚSI na daný rok (vut.cz, Harmonogram).",
  y65:(y,n)=>`${y}. ročník: ${n}${isFinite(YEAR_MAX)?"/"+YEAR_MAX:""} kreditů`,over65:`nad ${YEAR_MAX}`,
});
T.cs.wel=[["Vítej v Hulkovi","Tracker pro magisterské studenty ÚSI: body, zápočty, zkoušky a kredity na jednom místě. Jsi tu poprvé?"],T.cs.wel[1],["Tvůj program","Vyber si magisterský program a, pokud je má, specializaci. Obojí změníš kdykoli v Nastavení."],...T.cs.wel.slice(2)];
/* ---------- texts that follow the programme picked (core.js PROGS): getters, read each time they are shown ---------- */
{
  const PN=()=>PG().n[LI()],A=()=>PG().a,TT=()=>total(),H=()=>total()/2;
  // Slovak "zo 180" / "z 240", Czech "ze 180" / "z 240": the long form before a number read with sto…
  const zo=(l,n)=>String(n).length===3&&String(n)[0]==="1"?{sk:"zo",cs:"ze"}[l]:"z";
  const get=(o,k,f)=>Object.defineProperty(o,k,{get:f,configurable:true,enumerable:true});
  const X={
    en:{sub:()=>`Study index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · master's · ÚSI VUT`,ttNone:()=>`No lessons of ${A()} courses found in that file.`,
      note1S:()=>`Year 1 needs ${YEAR_MIN} credits by the end of the summer exam period. The winter semester alone needed ${sem1()}.`,
      specD:()=>"Your courses follow it.",
      of:()=>`of ${TT()} credits`},
    sk:{sub:()=>`Študijný index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · magisterské štúdium · ÚSI VUT`,ttNone:()=>`V súbore sa nenašli hodiny predmetov ${A()}.`,
      note1S:()=>`V 1. ročníku treba ${YEAR_MIN} kreditov do konca letného skúškového obdobia. Samotný zimný semester potreboval ${sem1()}.`,
      specD:()=>"Riadia sa ňou tvoje predmety.",
      of:()=>`${zo("sk",TT())} ${TT()} kreditov`},
    cs:{sub:()=>`Studijní index · ${PN()} · ${A()}`,cardSub:()=>`${PN()} · magisterské studium · ÚSI VUT`,ttNone:()=>`V souboru se nenašly hodiny předmětů ${A()}.`,
      note1S:()=>`V 1. ročníku je třeba ${YEAR_MIN} kreditů do konce letního zkouškového období. Samotný zimní semestr potřeboval ${sem1()}.`,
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
/* ---------- a master's ends with the diploma thesis, not a bachelor's one ---------- */
T.en.endM=["Thesis topic selection","State exam registration","Thesis submission","State exam"];
T.sk.endM=["Výber témy diplomovky","Prihlasovanie na štátnicu","Odovzdanie diplomovky","Štátnica"];
T.cs.endM=["Výběr tématu diplomky","Přihlašování na státnice","Odevzdání diplomky","Státnice"];
