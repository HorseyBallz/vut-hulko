// Joins the page's scripts and styles into one small file each and points site/index.html and site/sw.js at them:
//   node tools/bundle.mjs site       (build.sh runs it, on the copy in site/; src/ stays as you edit it)
// The files go to b/ and carry a hash of their content in the name, so browsers may keep them for good (_headers, sw.js):
// a change gives them a new name. The scripts are plain ones sharing one scope: they are joined in index.html's order and
// only names inside functions are shortened. pin.js (runs before the first paint) and sw-reg.js stay files of their own.
import {readFileSync as read,writeFileSync as write,mkdirSync,rmSync} from "node:fs";
import {createHash} from "node:crypto";
import {transformSync} from "esbuild";

const S=process.argv[2],OWN=["js/pin.js","js/sw-reg.js"];
let html=read(S+"/index.html","utf8"),sw=read(S+"/sw.js","utf8");
const list=(re,what)=>{const f=[...html.matchAll(re)].map(m=>m[1]).filter(x=>!OWN.includes(x));if(!f.length)throw Error("bundle: no "+what+" in index.html");return f};
const CSS=/<link rel="stylesheet" href="(css\/[^"]+)">\n?/g,JS=/<script defer src="(js\/[^"]+)"><\/script>\n?/g;
const css=list(CSS,"styles"),js=list(JS,"scripts");

// the oldest browsers the tracker supports: nothing newer than they understand may come out of the shortening
const target={js:"es2020",css:["safari14","chrome87","firefox78"]};
const small=(files,loader,sep)=>transformSync(files.map(f=>read(S+"/"+f,"utf8")).join(sep),{loader,minify:true,target:target[loader],charset:"utf8",legalComments:"none",logLevel:"error"}).code;
mkdirSync(S+"/b",{recursive:true});
const put=(name,ext,code)=>{const f=`b/${name}.${createHash("sha256").update(code).digest("hex").slice(0,10)}.${ext}`;write(S+"/"+f,code);return f};
const cssF=put("style","css",small(css,"css","\n")),jsF=put("app","js",small(js,"js","\n;\n"));

// the first of each kind becomes the joined file, the rest go
const swap=(re,tag)=>{let n=0;html=html.replace(re,(m,f)=>OWN.includes(f)?m:n++?"":tag+"\n")};
swap(CSS,`<link rel="stylesheet" href="${cssF}">`);swap(JS,`<script defer src="${jsF}"></script>`);
write(S+"/index.html",html);

const m=/const CORE=(\[[\s\S]*?\]);/.exec(sw);if(!m)throw Error("bundle: no CORE in sw.js");
const old=[...css,...js],core=JSON.parse(m[1]),miss=old.filter(f=>!core.includes(f));
if(miss.length)throw Error("bundle: sw.js does not keep "+miss.join(" "));
write(S+"/sw.js",sw.replace(m[1],()=>JSON.stringify([...core.filter(f=>!old.includes(f)),cssF,jsF])));
for(const f of old)rmSync(S+"/"+f);
