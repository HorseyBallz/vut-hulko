// in a file of its own (like sw-reg.js): the site's Content-Security-Policy (_headers) allows no inline script
// a version picked in Version history (fit-pin) opens instead, before this one reads your data; an old version's address that
// shows this page (the offline worker had no copy of it, or the site no longer has it) comes back here and says so
try{if(location.pathname.startsWith("/v/"))location.replace("/?offline-pin");else{const p=localStorage.getItem("fit-pin");if(p&&/^\d+\.\d+\.\d+$/.test(p)&&location.search!=="?offline-pin")location.replace("/v/"+p+"/")}}catch(e){}
// the saved light or dark mode before the first paint (applyTheme sets it again once the app runs), so a dark page never flashes light
try{const m=localStorage.getItem("fit-theme");if(m)document.documentElement.setAttribute("data-mode",m)}catch(e){}
