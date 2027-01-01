/* ---------- New Year 2027: a live countdown and, at midnight, fireworks. One file for the main site and the nine trackers
   (keep the copies the same); css/newyear.css draws it ----------
   Brno time, wherever the visitor is: it comes up on 29 December at 20:00 with days, hours, minutes and seconds. The days go when
   New Year's Eve starts, the hours in the last hour, the minutes in the last minute. All that day the seconds beat, a little harder all
   the time (force). At 0 the year rolls over under fireworks. From 1 to 3 January the card keeps the wish, and whoever opens the site then sees the fireworks once.
   ?nye=2026-12-31T23:59:50 runs the clock from that Brno time, to look at any part of it */
(()=>{
const START=Date.UTC(2026,11,29,19),END=Date.UTC(2026,11,31,23),STOP=Date.UTC(2027,0,3,23),SEEN="hulko-ny2027";
const from=Date.parse(new URLSearchParams(location.search).get("nye")+"+01:00"),off=isNaN(from)?0:from-Date.now(),now=()=>Date.now()+off;
const TX={
  en:{k:"2027 starts in",d:["day","days","days"],h:["hour","hours","hours"],m:["minute","minutes","minutes"],s:["second","seconds","seconds"],w:"Happy New Year!",b:"Hulko wishes you all the best in the new year 2027.",again:"Play again",snd:"Sound",x:"Close"},
  sk:{k:"Rok 2027 začne o",d:["deň","dni","dní"],h:["hodina","hodiny","hodín"],m:["minúta","minúty","minút"],s:["sekunda","sekundy","sekúnd"],w:"Šťastný nový rok!",b:"Hulko ti želá všetko najlepšie v novom roku 2027.",again:"Prehrať znova",snd:"Zvuk",x:"Zavrieť"},
  cs:{k:"Rok 2027 začne za",d:["den","dny","dní"],h:["hodina","hodiny","hodin"],m:["minuta","minuty","minut"],s:["sekunda","sekundy","sekund"],w:"Šťastný nový rok!",b:"Hulko ti přeje všechno nejlepší v novém roce 2027.",again:"Přehrát znovu",snd:"Zvuk",x:"Zavřít"}};
const root=document.documentElement,tx=()=>TX[root.lang]||TX.en,form=n=>n===1?0:n>1&&n<5?1:2,two=n=>String(n).padStart(2,"0");
const calm=()=>root.dataset.perf==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches;
// the trackers' switch (Settings → Appearance → Christmas) turns all of it off
const isOff=()=>{try{return(localStorage.getItem("fit-xmas-off")||"").split(" ").includes("newyear")}catch(e){return false}};
let seen=false;try{seen=!off&&localStorage.getItem(SEEN)==="1"}catch(e){}

/* the ticking: off on every visit until the speaker button turns it on, and never remembered: a site left ticking at home must not start
   in a lecture. All of it is made here but the voice at midnight, which is one small file and is loaded only once the sound is on. One engine for every card on the page, so two cards never tick twice */
const AC=window.AudioContext||window.webkitAudioContext;
// fewer parts, louder ticks: [from, to] seconds left and the peak in dBFS at each end, so it also creeps up inside a stage
const LOUD={4:[172800,86400,-31,-28],3:[86400,3600,-26,-22.5],2:[3600,60,-21,-17.5],1:[59,11,-16,-13],ten:[10,1,-11,-8]};
const loud=(s,n)=>{const [a,b,x,y]=LOUD[s<=10?"ten":n];return 10**((x+(y-x)*Math.min(1,Math.max(0,(a-s)/(a-b))))/20)};
// a knock on wood: three short modes and a breath of noise, scaled to a peak of 1 so that the gain alone sets the level
function knock(x,f){
  const r=x.sampleRate,b=x.createBuffer(1,Math.ceil(r*.09),r),a=b.getChannelData(0);let top=0;
  for(let i=0;i<a.length;i++){const t=i/r,m=(k,g,d)=>g*Math.sin(2*Math.PI*f*k*t)*Math.exp(-t/d);
    a[i]=(m(1,1,.013)+m(2.42,.45,.006)+m(4.1,.18,.003)+(Math.random()*2-1)*.22*Math.exp(-t/.0018))*Math.min(1,t/.0007)*Math.min(1,(.09-t)/.01);top=Math.max(top,Math.abs(a[i]))}
  for(let i=0;i<a.length;i++)a[i]/=top;
  return b;
}
let wood=null; // tick, and the lower tock
function strike(x,out,at,s,n){
  wood=wood||[knock(x,1180),knock(x,930)];
  const k=x.createBufferSource(),g=x.createGain();k.buffer=wood[s%2];g.gain.value=loud(s,n);k.connect(g);g.connect(out);k.start(at);
}
// with the wish: one soft chord, C G C E; the upper partials of each bell die first
function bell(x,out,at){
  for(const [f,v] of [[523.25,.08],[783.99,.06],[1046.5,.05],[1318.5,.035]])for(const [k,p,d] of [[1,1,4.5],[2,.35,2.4],[2.76,.18,1.2]]){
    const o=x.createOscillator(),g=x.createGain();o.frequency.value=f*k;
    g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v*p,at+.012);g.gain.exponentialRampToValueAtTime(1e-5,at+d);
    o.connect(g);g.connect(out);o.start(at);o.stop(at+d)}
}
// "six, seven": a voice made for Hulko, timed to the hands (its vowels fall where the digits land). Without the file only the chord plays
const VOICE="/js/six-seven.mp3";let voice=null;
const load=()=>voice=voice||fetch(VOICE,{cache:"no-cache"}).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>{const p=ctx.decodeAudioData(b,y,n);if(p)p.catch(n)})).catch(()=>{voice=null});
let want=false,ctx=null,out=null,heard=-1;
const may=()=>want&&cards.length>0&&!document.hidden&&(now()<END||!!over),live=()=>!!out&&ctx.state==="running";
// the button says on only while sound really runs: if the browser holds it back, it looks off and a click starts it
function buttons(){
  const on=String(live()),l=tx().snd;
  for(const c of over?[...cards,over]:cards){const b=c.querySelector(".ny-snd");if(!b)continue;
    if(b.getAttribute("aria-pressed")!==on)b.setAttribute("aria-pressed",on);if(b.title!==l){b.title=l;b.setAttribute("aria-label",l)}}
}
// a new output each time, so the end of a sound that was cut off isn't heard on the way back
function wake(){
  if(!may())return;
  try{
    // the state also changes by itself: a phone call makes it "interrupted" on iOS, and may bring it back after the sound was turned off
    if(!ctx){ctx=new AC();ctx.onstatechange=()=>{if(!out&&ctx.state==="running")rest();buttons()}}
    if(!out){out=ctx.createGain();out.connect(ctx.destination)}
    load();
    Promise.resolve(ctx.resume()).catch(()=>{}); // refused: the button looks off, and a click tries again
  }catch(e){}
  buttons();
}
const rest=()=>{Promise.resolve(ctx.suspend()).catch(()=>{})};
function hush(){if(!out)return;out.disconnect();out=null;rest();buttons()}
function flip(e){
  e.stopPropagation();want=!live();
  want?wake():hush();
}
// paint() calls this all the time; it makes one sound per second, and none for a second that is already partly over (a tab coming back)
function sound(s,n){
  if(ctx&&!out)wake();
  buttons();if(s===heard)return;heard=s;
  if(!s)return void setTimeout(()=>{if(!over)hush()},1e3); // the rest is cheer's
  if(!live()||document.hidden||s-(END-now())/1e3>.3)return;
  try{const at=ctx.currentTime+.01;strike(ctx,out,at,s,n)}catch(e){} // the clock goes on whatever the sound does
}

// midnight's sound, for the show that began at t0 (performance.now): the voice with the hands, then the chord with the wish; joined late, from where it is
async function cheer(o,t0,still){
  if(!may())return;
  try{
    wake();const [v]=await Promise.all([load(),ctx.resume()]);if(over!==o||!live())return;
    const p=(performance.now()-t0)/1e3,at=ctx.currentTime+.01;
    if(still)return p<2&&bell(ctx,out,at);
    if(v&&p<v.duration){const k=ctx.createBufferSource();k.buffer=v;k.connect(out);k.start(at,p)}
    if(p<4.5)bell(ctx,out,at+Math.max(0,2.25-p));
  }catch(e){}
}

/* the card: on a tracker's entry screen and above its first box; on the main site a band across the top */
const pine=(x,y,h)=>`<path d="M${x} ${y-h}l${.26*h} ${.38*h}h-${.12*h}l${.24*h} ${.34*h}h-${.12*h}l${.32*h} ${.28*h}h-${1.16*h}l${.32*h}-${.28*h}h-${.12*h}l${.24*h}-${.34*h}h-${.12*h}z"/>`;
const trees=a=>a.map(t=>pine(...t)).join("");
const HILLS=`<svg class="ny-hills" viewBox="0 0 1600 180" preserveAspectRatio="xMidYMax slice"><g fill="#0c2638">${trees([[180,98,70],[235,92,52],[520,76,88],[585,82,60],[1010,84,64],[1290,90,92],[1350,94,58],[1460,102,46]])}</g><path fill="#a9c4dd" d="M0 100Q260 50 560 80T1100 76T1600 96V180H0z"/><g fill="#081c2b">${trees([[80,148,64],[700,136,56],[760,142,40],[1180,144,70],[1540,152,50]])}</g><path class="ny-front" d="M0 150Q300 110 640 138Q980 166 1240 130Q1500 94 1600 152V181H0z"/></svg>`;
const SPEAKER=AC?`<button type="button" class="ny-snd" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5l4.5 4v-13l-4.5 4z"/><path class="ny-on" d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.5a7.8 7.8 0 0 1 0 11"/><path class="ny-no" d="M16 9.5l5 5M21 9.5l-5 5"/></g></svg></button>`:"";
const CARD=`<div class="ny-sky" aria-hidden="true"><i class="ny-aur"></i><i class="ny-glow"></i><i class="ny-fw"></i><i class="ny-fw"></i><i class="ny-fw"></i><i class="ny-snow"></i>${HILLS}</div>
<p class="ny-k"></p><div class="ny-cd" role="timer">${["d","h","m","s"].map(u=>`<span class="ny-u" data-u="${u}" aria-hidden="true">${u==="s"?'<i class="ny-ring"></i>':""}<span class="ny-b"><b></b><em></em></span></span>`).join("")}</div>
<div class="ny-done"><b aria-hidden="true">2027</b><p></p><button type="button" class="ny-again"></button></div>${SPEAKER}`;
const MOUNTS=[["#app>header.top","afterend"],["#gate>.gbrand","beforebegin"],["body>main","beforebegin"]];
let cards=[];
function mount(){
  for(const [sel,pos] of MOUNTS){const at=document.querySelector(sel);if(!at)continue;
    const c=document.createElement("section");c.className="ny"+(sel==="body>main"?" ny-band":"");c.innerHTML=CARD;
    c.querySelector(".ny-again").addEventListener("click",()=>party());
    const b=c.querySelector(".ny-snd");if(b){b.addEventListener("click",flip); // nothing on the page behind it hears the press
      b.addEventListener("pointerdown",e=>e.stopPropagation());b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")e.stopPropagation()})}
    at.insertAdjacentElement(pos,c);cards.push(c)}
  dispatchEvent(new Event("resize")); // the page got taller: the main site measures its scroll story again
}
function unmount(){if(cards.length){cards.forEach(c=>c.remove());cards=[];hush();dispatchEvent(new Event("resize"))}}

function put(el,v,move){
  if(el.textContent===v)return;const first=!el.textContent;el.textContent=v;
  if(move&&!first&&!calm())el.animate([{transform:"translateY(-45%)",opacity:0},{transform:"none",opacity:1}],{duration:380,easing:"cubic-bezier(.22,1,.36,1)"});
}
/* how hard the countdown beats with s seconds left, 0 to 1: nothing before New Year's Eve, then up all the time without a jump: .08 to .3
   over the day, to .75 over the last hour, .8 to 1 in the last minute, 1 in the last ten. All that pulses or glows is made from it */
const force=s=>s>86400?0:s>=3600?.3-.22*(s-3600)/82800:s>=60?.75-.45*(s-60)/3540:s>10?.8+.2*(59-s)/49:1;
let beat=-1;
function paint(){
  const t=tx(),s=Math.max(0,Math.ceil((END-now())/1e3)),done=s===0,last=!done&&s<60;
  // a part leaves for good once nothing is left in it; on the stroke of New Year's Eve there are 24 hours, not 1 day
  const d=s>86400?Math.floor(s/86400):0,v={d,h:Math.floor((s-d*86400)/3600),m:Math.floor(s/60)%60,s:s%60},show=["d","h","m","s"].slice(d?0:s>=3600?1:s>=60?2:3);
  const f=done?0:force(s),still=calm(),tick=f>0&&s!==beat&&!still&&!document.hidden;beat=s;
  sound(s,show.length);
  // which cards can be seen is asked before anything is written, so that it costs no extra layout on every second
  const beating=tick?cards.filter(c=>c.offsetParent):[];
  // the colour heats up from the night's blue to red over the last hour, then turns with every second (not for those who want it still)
  const hue=last&&!still?(s*47)%360:Math.round(210+140*Math.min(1,Math.max(0,(3600-s)/3540)));
  for(const c of cards){
    c.dataset.n=show.length;c.classList.toggle("ny-last",last);c.classList.toggle("ny-ten",last&&s<=10);c.classList.toggle("ny-over",done);
    put(c.querySelector(".ny-k"),t.k);put(c.querySelector(".ny-done p"),t.w);put(c.querySelector(".ny-again"),t.again);
    c.style.setProperty("--ny-f",f.toFixed(2)); // in steps of .01: the card is repainted now and then, not every second
    if(done)continue;
    for(const u of c.querySelectorAll(".ny-u")){const k=u.dataset.u,on=show.includes(k);
      u.classList.toggle("ny-gone",!on);if(!on)continue; // it leaves with its last number on; once the seconds beat they don't slide, which would blank them at the peak
      put(u.querySelector("b"),k===show[0]?String(v[k]):two(v[k]),k!=="s"||!f);put(u.querySelector("em"),t[k][form(v[k])])}
    const say=t.k+" "+(last?t.s[2]:show.filter(k=>k!=="s").map(k=>v[k]+" "+t[k][form(v[k])]).join(" ")),cd=c.querySelector(".ny-cd");
    if(cd.getAttribute("aria-label")!==say)cd.setAttribute("aria-label",say);
    c.style.setProperty("--ny-h",hue);
    if(beating.includes(c)){
      // the heartbeat: up is the last minute's extra, warm how far the last hour's colour has come in (--ny-c in the CSS)
      const up=Math.max(0,f-.8),warm=Math.min(1,Math.max(0,(f-.3)/.5)),glow=Math.min(1,(f/.8)**2),o={duration:560+up*800,easing:"cubic-bezier(.16,1,.3,1)"};
      c.querySelector('[data-u="s"] .ny-b').animate([{transform:`scale(${1+Math.min(f,.8)*.175+up*.8})`},{transform:"none"}],o);
      c.querySelector(".ny-glow").animate([{opacity:glow},{opacity:glow*.35}],o);
      if(warm)c.querySelector(".ny-ring").animate([{transform:"translate(-50%,-50%) scale(.55)",opacity:.9*warm},{transform:`translate(-50%,-50%) scale(${1.2+.6*warm+up*4})`,opacity:0}],{duration:900,easing:"ease-out"});
    }
  }
}

/* the two hands of the "six, seven" gesture: open palms like in an inked comic, grey skin, hard white light and brush-thick creases.
   One hand is drawn, the CSS mirrors the other */
const HAND=(()=>{
  const ink="#0d070f",skin="#978c9c",d=(c,p)=>`<path fill="${c}" d="${p}"/>`;
  return `<i><svg viewBox="-24 40 250 274"><g stroke="${ink}" stroke-width="9" stroke-linejoin="round">${d("#ff1463","M72 262Q128 274 184 262L190 274L186 284L194 292L182 296L186 304Q130 312 74 304L80 296L66 290L76 282Z")}`
    // the fingers from the little one on, each with its own outline, then the palm with the thumb
    +["M160 176Q166 148 180 122Q186 104 198 100Q214 100 216 114Q216 128 208 144Q202 162 200 184Z", "M124 168Q128 130 138 102Q142 74 158 62Q176 56 184 70Q188 84 178 108Q170 136 168 172Z", "M84 166Q84 128 88 98Q86 66 98 52Q114 42 126 54Q134 68 130 96Q130 130 130 168Z", "M52 174Q46 138 40 112Q32 82 40 66Q54 54 68 66Q78 78 82 108Q88 138 94 168Z"].map(p=>d(skin,p)).join("")
    +d(skin,"M54 162Q92 150 130 152Q172 154 200 176Q206 206 190 230Q178 246 172 266L84 266Q76 250 56 238Q28 220 12 196Q-6 172 -12 146Q-18 124 -4 118Q12 114 20 134Q30 156 50 166Z")+"</g>"
    // no ink where fingers and palm meet; the shadow side, the light and the creases
    +d(skin,"M56 146L92 140L132 142L168 146L200 160L198 190L58 184Z")
    +d("#6f6478","M46 118Q52 144 58 170L67 166Q61 138 46 118ZM91 104Q89 132 90 160L98 160Q95 128 91 104ZM140 110Q133 138 130 164L138 164Q139 134 140 110ZM181 128Q170 152 166 172L174 172Q177 152 181 128ZM118 214Q134 236 133 262L149 262Q149 248 138 232Z")
    +d("#fdf3f9","M-6 128Q4 126 8 142Q14 158 26 170Q12 168 4 156Q-6 142 -6 128ZM22 190Q50 176 78 194Q106 214 112 246Q112 258 104 260Q92 262 86 250Q78 238 60 228Q34 212 22 190ZM194 192Q198 212 184 228Q172 242 166 258Q152 262 144 252Q138 238 150 220Q168 200 194 192ZM84 170Q120 158 156 166Q178 170 188 182Q170 188 150 186Q114 182 84 170ZM52 146Q62 136 78 136L83 150Q70 150 58 158ZM94 134Q108 126 122 132L123 146Q108 140 94 148ZM138 138Q150 132 163 138L160 150Q148 146 136 150ZM176 150Q188 146 198 154L196 164Q184 158 173 162ZM100 60Q111 52 119 60Q123 72 119 84Q112 66 100 60ZM162 70Q173 66 176 76Q177 86 171 96Q169 78 162 70ZM44 74Q54 66 62 74Q68 84 67 96Q58 78 44 74ZM200 108Q209 106 210 114Q210 124 204 132Q205 116 200 108Z")
    +d(ink,"M42 182Q86 176 116 212Q132 238 126 262Q122 262 121 258Q122 238 106 218Q82 190 42 182ZM192 184Q160 198 124 192Q94 186 76 170Q100 182 126 185Q160 190 192 184ZM190 200Q160 212 144 238Q154 208 190 200ZM36 108Q56 114 80 98Q58 122 36 108ZM86 96Q106 108 132 94Q108 116 86 96ZM137 104Q156 114 181 106Q156 124 137 104ZM178 124Q194 136 212 134Q192 144 178 124ZM50 146Q66 134 88 138Q66 138 50 146ZM92 134Q108 124 126 132Q108 129 92 134ZM136 138Q152 128 168 139Q152 133 136 138ZM174 151Q188 143 202 154Q188 148 174 151ZM-10 146Q0 150 12 140Q2 158 -10 146Z")+"</svg></i>";
})();

/* midnight: the year rolls over from 2026 to 2027 under fireworks while the hands weigh 6 against 7, the wish takes
   their place, then the page comes back. A click or Esc closes it */
let over=null;
function party(){
  if(over)return;
  seen=true;if(!off)try{localStorage.setItem(SEEN,"1")}catch(e){}
  const t=tx(),o=over=document.createElement("div"),still=calm();o.className="nyx"+(still?" nyx-still":"");
  o.innerHTML=`<canvas aria-hidden="true"></canvas><div class="nyx-in" role="status"></div>${SPEAKER}<button type="button" class="nyx-x" aria-label="${t.x}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`;
  document.body.append(o);buttons();
  // turned on here, the show starts again, so that the voice is heard from its first word
  const b=o.querySelector(".ny-snd");if(b)b.addEventListener("click",e=>{flip(e);if(want){close(true);party()}});
  // filled a moment later, so a screen reader hears the wish as news
  setTimeout(()=>{if(over===o)cheer(o,performance.now(),still);o.querySelector(".nyx-in").innerHTML=`<p class="nyx-y" aria-hidden="true">202<span><i>6</i><i>7</i></span></p><div class="nyx-m">${still?"":`<div class="nyx-h" aria-hidden="true">${HAND+HAND}</div>`}<div><p class="nyx-w">${t.w}</p><p class="nyx-s">${t.b}</p></div></div>`},60);
  const stop=still?()=>{}:fireworks(o.querySelector("canvas"));
  const close=cut=>{if(over!==o)return;over=null;if(now()>=END)hush();clearTimeout(timer);removeEventListener("keydown",key,true);
    if(cut){stop();return o.remove()}
    o.classList.add("nyx-out");setTimeout(()=>{stop();o.remove()},still?0:700)};
  const key=e=>{if(e.key==="Escape"){e.stopPropagation();close()}},timer=setTimeout(close,16000);
  addEventListener("keydown",key,true);o.addEventListener("click",()=>close());
}
function fireworks(cv){
  const g=cv.getContext("2d");if(!g)return()=>{};
  const R=(a,b)=>a+Math.random()*(b-a),HUES=[45,350,195,280,150,20];let W,H,raf,parts=[],rockets=[],next=0,t=0,fade=0,prev=performance.now();
  const size=()=>{const r=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*r;cv.height=H*r;g.setTransform(r,0,0,r,0,0)};
  size();addEventListener("resize",size);
  const cap=W<700?700:1500;
  const launch=x=>rockets.push({x:x??R(.1,.9)*W,y:H+8,vx:R(-25,25),to:R(.1,.45)*H,h:HUES[Math.floor(R(0,HUES.length))]});
  const burst=r=>{
    const kind=Math.random(),willow=kind<.28,ring=kind>.8,n=Math.min(cap-parts.length,ring?46:W<700?60:95),pow=Math.min(W,H)*R(.3,.5)+90;
    for(let i=0;i<n;i++){const a=i/n*Math.PI*2+R(0,.05),v=pow*(ring?1:Math.sqrt(Math.random()));
      parts.push({x:r.x,y:r.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,h:willow?42:Math.random()<.15?r.h+45:r.h,l:0,e:willow?R(1.8,2.8):R(1,1.8),drag:willow?1.5:1.9,w:R(1.2,2.6)})}
    parts.push({x:r.x,y:r.y,vx:0,vy:0,h:r.h,l:0,e:.18,drag:0,w:pow*.5,flash:1});
  };
  for(const x of [.15,.32,.5,.68,.85])launch(x*W);
  const frame=ts=>{
    raf=requestAnimationFrame(frame);const dt=Math.min(.05,(ts-prev)/1e3);prev=ts;t+=dt;
    // what was drawn fades instead of being wiped: that is the trails (in steps of 40 ms: smaller ones round to nothing and leave ghosts)
    if((fade+=dt)>=.04){g.globalCompositeOperation="destination-out";g.fillStyle=`rgba(0,0,0,${1-Math.pow(.0015,fade)})`;g.fillRect(0,0,W,H);fade=0}
    g.globalCompositeOperation="lighter";g.lineCap="round";
    if(t<13.5&&(next-=dt)<=0){launch();if(Math.random()<.4)launch();next=t>10.5?R(.08,.18):R(.25,.6)} // the finale comes thicker
    rockets=rockets.filter(r=>{const y=r.y,x=r.x;r.y-=((r.y-r.to)*2.4+90)*dt;r.x+=r.vx*dt;
      g.strokeStyle=`hsl(${r.h} 90% 80%)`;g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(r.x,r.y);g.stroke();
      if(r.y>r.to+14)return true;burst(r);return false});
    parts=parts.filter(p=>{p.l+=dt;const k=1-p.l/p.e;if(k<=0)return false;
      if(p.flash){const f=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.w);f.addColorStop(0,`hsl(${p.h} 90% 85% / ${k*.35})`);f.addColorStop(1,`hsl(${p.h} 90% 60% / 0)`);g.fillStyle=f;g.beginPath();g.arc(p.x,p.y,p.w,0,7);g.fill();return true}
      const x=p.x,y=p.y,f=Math.exp(-p.drag*dt);p.vx*=f;p.vy=p.vy*f+75*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(k<.35&&Math.random()<.4)return true; // embers flicker as they die
      g.strokeStyle=`hsl(${p.h} 95% ${55+k*30}% / ${Math.min(1,k*1.6)})`;g.lineWidth=p.w*(.4+k*.6);g.beginPath();g.moveTo(x,y);g.lineTo(p.x,p.y+.1);g.stroke();return true});
  };
  raf=requestAnimationFrame(frame);
  return()=>{cancelAnimationFrame(raf);removeEventListener("resize",size)};
}

/* one clock: it wakes on every full second of the countdown, and far from it just often enough */
let timer=0;
function tick(){
  clearTimeout(timer);const n=now();
  if(n>=STOP)return unmount();
  const on=n>=START&&!isOff();
  if(on){if(!cards.length)mount();paint();if(n>=END&&!seen&&!document.hidden)party()}else unmount();
  timer=setTimeout(tick,n<START?Math.min(START-n,6e4)+5:n<END?((END-n)%1e3||1e3)+5:1e3);
}
tick();
document.addEventListener("visibilitychange",()=>{document.hidden?hush():tick()});
new MutationObserver(tick).observe(root,{attributeFilter:["lang"]});
})();
