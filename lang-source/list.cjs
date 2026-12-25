/* Which texts need a translation, in a fixed order: list.cjs <deck|party|daily> [from] [to]  (cards). Prints "#card" and one text per line. */
const fs=require('fs'),vm=require('vm'),path=require('path');const ROOT=path.join(__dirname,'..');
const w={};w.window=w;const ctx=vm.createContext({window:w,console});
for(const f of ['cards.js','cards-tf2.js','cards-rank2.js','cards-text2a.js','cards-text2b.js','cards-text2c.js','cards-new3.js','cards-4a.js','cards-4b.js','cards-4c.js','party.js','words.js'])vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx);
const HOME=new Set((w.C11Words.home||[]).filter(id=>!/^x-(bones-latin|med-words)$/.test(id))); // these two are translated, but no quiz in the other languages (the medical word is the everyday word)
const dec=code=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(code),(c,i)=>c.charCodeAt(0)^'Clever11'.charCodeAt(i%8)^(i&63))));
let days;const daily=()=>days||(days=Array.from({length:100},(_,i)=>{const m=/^C11Day\((\d+),"([^"]+)"\)/.exec(fs.readFileSync(path.join(ROOT,'daily',String(i+1).padStart(3,'0')+'.js'),'utf8'));return Object.assign(dec(m[2]),{day:+m[1]})}));
const E=v=>Array.isArray(v)?v[1]??v[0]:v,D=v=>Array.isArray(v)?v[0]:v;
function strs(c){const r=[],add=(v,k)=>{if(v!=null&&!v.img)r.push({e:E(v),d:D(v),k})};add(c.q,'q');add(c.hint,'h');for(const x of c.ch||[])add([x[1],x[2]],'c');
  for(const o of c.o){if(o[0]&&o[0].img)add(o[0].name,'l');else add(o[0],'l');if(c.type==='text')add(o[1][0],'a');if(c.type==='rank')add(o[1],'i');else if(o[2])add(o[2],'i')}return r}
const sets={deck:()=>w.CARDS.filter(c=>!HOME.has(c.id)),party:()=>w.C11Party.cards,daily};
/* numbers with units, years and dates follow a rule: [es, fr, it, pt] or null */
const MON={January:'enero|janvier|gennaio|janeiro',February:'febrero|février|febbraio|fevereiro',March:'marzo|mars|marzo|março',April:'abril|avril|aprile|abril',May:'mayo|mai|maggio|maio',June:'junio|juin|giugno|junho',July:'julio|juillet|luglio|julho',August:'agosto|août|agosto|agosto',September:'septiembre|septembre|settembre|setembro',October:'octubre|octobre|ottobre|outubro',November:'noviembre|novembre|novembre|novembro',December:'diciembre|décembre|dicembre|dezembro'};
const num=(x,i)=>x.replace(/,(?=\d{3})/g,'\u0001').replace(/\./g,',').replace(/\u0001/g,i===1?'\u202f':'.');
function auto(e,d){let m=/^(\d+)° ([EW])$/.exec(e);if(m&&d!==e)return m[2]==='E'?[e,e,e,m[1]+'° L']:Array(4).fill(m[1]+'° O');
  m=/^(\d+) ([A-Z][a-z]+)( \d{4})?$/.exec(e);
  if(m&&MON[m[2]])return MON[m[2]].split('|').map((x,i)=>i===1?(m[1]==='1'?'1er':m[1])+' '+x+(m[3]||''):i===2?m[1]+' '+x+(m[3]||''):m[1]+' de '+x+(m[3]?' de'+m[3]:''));
  m=/^(c\. |up to )?([−-]?[\d][\d.,]*(?:[–-][\d.,]+)?)( ?(?:bn|m|million|billion|km|cm|mm|kg|t|g|km\/h|m\/s|km²|m²|m km²|°C|%|min|s|h|kcal|dB|BC|AD|years))?$/.exec(e);if(!m)return null;
  const u=(m[3]||'').trim(),year=!u&&/^\d{3,4}$/.test(m[2])||u==='BC'||u==='AD';if(!m[1]&&!u)return null;
  const mio=/Mio/.test(d),mrd=/Mrd|Milliarde/.test(d);if(u==='m'&&!mio&&!/\bm$/.test(d))throw Error('unit? '+e+' '+d);
  const U=u==='BC'?['a. C.','av. J.-C.','a.C.','a.C.']:u==='AD'?['d. C.','apr. J.-C.','d.C.','d.C.']:u==='years'?['años','ans','anni','anos']:mrd?['mil millones','Md','mld','bi']:mio?(/km²/.test(u)?['M km²','M km²','mln km²','mi km²']:['M','M','mln','mi']):[u,u,u,u];
  const P=!m[1]?['','','','']:m[1]==='up to '?['hasta ','jusqu’à ','fino a ','até ']:year?['hacia ','vers ','circa ','c. ']:['aprox. ','env. ','circa ','cerca de '];
  return [0,1,2,3].map(i=>P[i]+(year?m[2]:num(m[2],i))+(U[i]?(U[i]==='%'&&i>1?'':' ')+U[i]:''));}
/* every text once; a text with two meanings (two German versions) once per card. The daily cards keep their words in their own files, so the late cards after them bring along all they need */
const late=c=>c.id.startsWith('m-'); // cards from deck-source/: a second meaning of a word gets its own entry there and leaves the older cards alone
function plan(){const all=[...sets.deck(),...sets.party(),...daily()],m=new Map(),n=new Map();for(const c of all)for(const s of strs(c)){const M=late(c)?n:m;if(!M.has(s.e))M.set(s.e,new Set());M.get(s.e).add(s.d)}
  const both=(c,s)=>{const a=m.get(s.e);if(!late(c))return a.size>1;return a?a.size>1||!a.has(s.d):n.get(s.e).size>1};
  let seen=new Set(),shared;const out=[],same=[],autos=[];for(const [set,L] of [['deck',sets.deck().filter(c=>!late(c))],['party',sets.party()],['daily',daily()],['deck',sets.deck().filter(late)]]){if(set==='daily')shared=new Set(seen);if(L.length&&late(L[0]))seen=shared;for(const c of L){const items=[];for(const s of strs(c)){const two=both(c,s),key=(two?c.id+'|':'')+s.e;if(seen.has(key))continue;seen.add(key);if(s.d===s.e&&!two&&s.k!=='q'){same.push({...s,id:c.id,set,day:c.day});continue}const au=auto(s.e,s.d);if(au){autos.push({...s,key,v:au,set,day:c.day});continue}items.push({...s,key,two})}out.push({set,id:c.id,type:c.type,day:c.day,items})}}
  return {out,same,autos}}
module.exports={plan,strs,sets,HOME,w,dec};
if(require.main===module){const [,,set,a,b]=process.argv;const {out,same}=plan();
  if(set==='same'){const by={};for(const s of same)if(s.set===(a||'deck'))(by[s.id]=by[s.id]||[]).push(s.e);for(const k in by)console.log(k+': '+by[k].join(' ¦ '))}
  else{const L=out.filter(x=>x.set===set);for(const c of L.slice(+a||0,b?+b:undefined))if(c.items.length)console.log('#'+c.id+'\n'+c.items.map(s=>s.e+(s.two?' {'+s.d+'}':'')).join('\n'));}}
