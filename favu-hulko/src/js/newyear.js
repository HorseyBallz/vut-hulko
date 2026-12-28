/* ---------- New Year 2027: a live countdown and, at midnight, fireworks. One file for the main site and the nine trackers
   (keep the copies the same); css/newyear.css draws it ----------
   Brno time, wherever the visitor is: it comes up on 30 December at 00:00 with days, hours, minutes and seconds. The days go when
   New Year's Eve starts, the hours in the last hour, the minutes in the last minute; then the seconds pulse. At 0 the year rolls over
   under fireworks. On 1 January the card keeps the wish, and whoever opens the site then sees the fireworks once.
   ?nye=2026-12-31T23:59:50 runs the clock from that Brno time, to look at any part of it */
(()=>{
const START=Date.UTC(2026,11,29,23),END=Date.UTC(2026,11,31,23),STOP=END+864e5,SEEN="hulko-ny2027";
const from=Date.parse(new URLSearchParams(location.search).get("nye")+"+01:00"),off=isNaN(from)?0:from-Date.now(),now=()=>Date.now()+off;
const TX={
  en:{k:"2027 starts in",d:["day","days","days"],h:["hour","hours","hours"],m:["minute","minutes","minutes"],s:["second","seconds","seconds"],w:"Happy New Year!",b:"Hulko wishes you all the best in the new year 2027.",again:"Play again",x:"Close"},
  sk:{k:"Rok 2027 začne o",d:["deň","dni","dní"],h:["hodina","hodiny","hodín"],m:["minúta","minúty","minút"],s:["sekunda","sekundy","sekúnd"],w:"Šťastný nový rok!",b:"Hulko ti želá všetko najlepšie v novom roku 2027.",again:"Prehrať znova",x:"Zavrieť"},
  cs:{k:"Rok 2027 začne za",d:["den","dny","dní"],h:["hodina","hodiny","hodin"],m:["minuta","minuty","minut"],s:["sekunda","sekundy","sekund"],w:"Šťastný nový rok!",b:"Hulko ti přeje všechno nejlepší v novém roce 2027.",again:"Přehrát znovu",x:"Zavřít"}};
const root=document.documentElement,tx=()=>TX[root.lang]||TX.en,form=n=>n===1?0:n>1&&n<5?1:2,two=n=>String(n).padStart(2,"0");
const calm=()=>root.dataset.perf==="low"||matchMedia("(prefers-reduced-motion: reduce)").matches;
// the trackers' switch (Settings → Appearance → Christmas) turns all of it off
const isOff=()=>{try{return(localStorage.getItem("fit-xmas-off")||"").split(" ").includes("newyear")}catch(e){return false}};
let seen=false;try{seen=!off&&localStorage.getItem(SEEN)==="1"}catch(e){}

/* the card: on a tracker's entry screen and above its first box; on the main site a band across the top */
const pine=(x,y,h)=>`<path d="M${x} ${y-h}l${.26*h} ${.38*h}h-${.12*h}l${.24*h} ${.34*h}h-${.12*h}l${.32*h} ${.28*h}h-${1.16*h}l${.32*h}-${.28*h}h-${.12*h}l${.24*h}-${.34*h}h-${.12*h}z"/>`;
const trees=a=>a.map(t=>pine(...t)).join("");
const HILLS=`<svg class="ny-hills" viewBox="0 0 1600 180" preserveAspectRatio="xMidYMax slice"><g fill="#0c2638">${trees([[180,98,70],[235,92,52],[520,76,88],[585,82,60],[1010,84,64],[1290,90,92],[1350,94,58],[1460,102,46]])}</g><path fill="#a9c4dd" d="M0 100Q260 50 560 80T1100 76T1600 96V180H0z"/><g fill="#081c2b">${trees([[80,148,64],[700,136,56],[760,142,40],[1180,144,70],[1540,152,50]])}</g><path class="ny-front" d="M0 150Q300 110 640 138Q980 166 1240 130Q1500 94 1600 152V181H0z"/></svg>`;
const CARD=`<div class="ny-sky" aria-hidden="true"><i class="ny-aur"></i><i class="ny-glow"></i><i class="ny-fw"></i><i class="ny-fw"></i><i class="ny-fw"></i><i class="ny-snow"></i>${HILLS}</div>
<p class="ny-k"></p><div class="ny-cd" role="timer"><i class="ny-ring" aria-hidden="true"></i>${["d","h","m","s"].map(u=>`<span class="ny-u" data-u="${u}" aria-hidden="true"><span class="ny-b"><b></b><em></em></span></span>`).join("")}</div>
<div class="ny-done"><b aria-hidden="true">2027</b><p></p><button type="button" class="ny-again"></button></div>`;
const MOUNTS=[["#app>header.top","afterend"],["#gate>.gbrand","beforebegin"],["body>main","beforebegin"]];
let cards=[];
function mount(){
  for(const [sel,pos] of MOUNTS){const at=document.querySelector(sel);if(!at)continue;
    const c=document.createElement("section");c.className="ny"+(sel==="body>main"?" ny-band":"");c.innerHTML=CARD;
    c.querySelector(".ny-again").addEventListener("click",()=>party());at.insertAdjacentElement(pos,c);cards.push(c)}
  dispatchEvent(new Event("resize")); // the page got taller: the main site measures its scroll story again
}
function unmount(){if(cards.length){cards.forEach(c=>c.remove());cards=[];dispatchEvent(new Event("resize"))}}

function put(el,v,move){
  if(el.textContent===v)return;const first=!el.textContent;el.textContent=v;
  if(move&&!first&&!calm())el.animate([{transform:"translateY(-45%)",opacity:0},{transform:"none",opacity:1}],{duration:380,easing:"cubic-bezier(.22,1,.36,1)"});
}
let beat=-1;
function paint(){
  const t=tx(),s=Math.max(0,Math.ceil((END-now())/1e3)),done=s===0,last=!done&&s<60;
  // a part leaves for good once nothing is left in it; on the stroke of New Year's Eve there are 24 hours, not 1 day
  const d=s>86400?Math.floor(s/86400):0,v={d,h:Math.floor((s-d*86400)/3600),m:Math.floor(s/60)%60,s:s%60},show=["d","h","m","s"].slice(d?0:s>=3600?1:s>=60?2:3);
  const tick=last&&s!==beat;beat=s;
  for(const c of cards){
    c.dataset.n=show.length;c.classList.toggle("ny-last",last);c.classList.toggle("ny-ten",last&&s<=10);c.classList.toggle("ny-over",done);
    c.querySelector(".ny-k").textContent=t.k;c.querySelector(".ny-done p").textContent=t.w;c.querySelector(".ny-again").textContent=t.again;
    if(done)continue;
    for(const u of c.querySelectorAll(".ny-u")){const k=u.dataset.u,on=show.includes(k);
      u.classList.toggle("ny-gone",!on);if(!on)continue; // it leaves with its last number on
      put(u.querySelector("b"),k===show[0]?String(v[k]):two(v[k]),!last);u.querySelector("em").textContent=t[k][form(v[k])]}
    const say=t.k+" "+(last?t.s[2]:show.filter(k=>k!=="s").map(k=>v[k]+" "+t[k][form(v[k])]).join(" ")),cd=c.querySelector(".ny-cd");
    if(cd.getAttribute("aria-label")!==say)cd.setAttribute("aria-label",say);
    if(last)c.style.setProperty("--ny-h",(s*47)%360);
    if(tick&&!calm()&&c.offsetParent){
      // a heartbeat on every second, harder in the last ten
      const z=s<=10?1.3:1.14,o={duration:s<=10?720:560,easing:"cubic-bezier(.16,1,.3,1)"};
      c.querySelector('[data-u="s"] .ny-b').animate([{transform:`scale(${z})`},{transform:"none"}],o);
      c.querySelector(".ny-glow").animate([{opacity:1},{opacity:.35}],o);
      c.querySelector(".ny-ring").animate([{transform:"translate(-50%,-50%) scale(.55)",opacity:.9},{transform:`translate(-50%,-50%) scale(${s<=10?2.6:1.8})`,opacity:0}],{duration:900,easing:"ease-out"});
    }
  }
}

/* midnight: the year rolls over from 2026 to 2027 under fireworks, then the page comes back. A click or Esc closes it */
let over=null;
function party(){
  if(over)return;
  seen=true;if(!off)try{localStorage.setItem(SEEN,"1")}catch(e){}
  const t=tx(),o=over=document.createElement("div"),still=calm();o.className="nyx"+(still?" nyx-still":"");
  o.innerHTML=`<canvas aria-hidden="true"></canvas><div class="nyx-in" role="status"></div><button type="button" class="nyx-x" aria-label="${t.x}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>`;
  document.body.append(o);
  // filled a moment later, so a screen reader hears the wish as news
  setTimeout(()=>{o.querySelector(".nyx-in").innerHTML=`<p class="nyx-y" aria-hidden="true">202<span><i>6</i><i>7</i></span></p><p class="nyx-w">${t.w}</p><p class="nyx-s">${t.b}</p>`},60);
  const stop=still?()=>{}:fireworks(o.querySelector("canvas"));
  const close=()=>{if(over!==o)return;over=null;clearTimeout(timer);removeEventListener("keydown",key,true);o.classList.add("nyx-out");setTimeout(()=>{stop();o.remove()},still?0:700)};
  const key=e=>{if(e.key==="Escape"){e.stopPropagation();close()}},timer=setTimeout(close,16000);
  addEventListener("keydown",key,true);o.addEventListener("click",close);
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
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});
new MutationObserver(tick).observe(root,{attributeFilter:["lang"]});
})();
