/* Checks the translated cards with the real code of the app:  node tests/languages.mjs es   (es | fr | it | pt, also at the same time)
 * every listed answer counts for its slice and for no other one, no two slices or choices look the same, no answer stands on the card. */
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), code = process.argv[2] || 'es', read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const ctx = { console, TextDecoder, atob }; ctx.window = ctx; vm.createContext(ctx);
for (const m of read('index.html').matchAll(/src="([\w-]+\.js)/g)) if (m[1] !== 'app.js' && !/account|net/.test(m[1])) vm.runInContext(read(m[1]), ctx);
const app = read('app.js'), cut = (a, b) => app.slice(app.indexOf(a), app.indexOf(b, app.indexOf(a)));
vm.runInContext(`const CARDS = window.CARDS, PARTY = window.C11Party, M = window.C11Match, DC = {};
  const BY = Object.fromEntries([...CARDS, ...PARTY.cards].map(c => [c.id, c])); let S = { lang: '${code}' };
  ${cut('  const flatAns', '  learnWords();')} ${cut('  const LANGS = {', '  function loadLang')} ${cut('  const QUOTES', '  const locale')} ${cut('  function labelText', '  function solution')}
  const WORDS${cut('  const WORDS = window', '  function solRow').slice('  const WORDS'.length)}
  ${cut('  window.C11Day', '  function loadDay')} const isDay = c => c.id.startsWith('day-'); const solution = () => ''; const HOME = new Set(WORDS.home || []);
  window.T = { CARDS, PARTY, DC, M, tx, labelText, labelImg, chName, chWords, acceptedList, flatAns, isDay, HOME, set: l => { S.lang = l; learnWords(); }, info: (c, i) => tx(c.type === 'rank' ? c.o[i][1] : c.o[i][2]) };`, ctx);
if (code !== 'de' && code !== 'en') vm.runInContext(read(`lang/${code}.js`), ctx);
for (let i = 1; i <= 100; i++) vm.runInContext(read(`daily/${String(i).padStart(3, '0')}.js`), ctx);
const { set, CARDS, PARTY, DC, M, tx, labelText, labelImg, chName, chWords, acceptedList, flatAns, isDay, HOME, info } = ctx.T, known = new Set(); let bad = [], hint = [], answers = 0;
const same = (a, b) => M.forms(a).some(f => M.forms(b).includes(f)), list = v => [].concat(v);
const run = () => { bad = []; hint = []; answers = 0; for (const c of [...CARDS.filter(c => !HOME.has(c.id)), ...PARTY.cards, ...Object.values(DC)]) {
  const L = c.o.map(labelText), say = m => bad.push(`${c.id}: ${m}`);
  if (!tx(c.q) || c.hint && !tx(c.hint)) say('no question');
  L.forEach((l, i) => { if (!l && !labelImg(c.o[i])) say(`slice ${i + 1} empty`); if (l && L.indexOf(l) !== i) say(`"${l}" twice`); if (/[;~|]\S/.test((l + ' ' + info(c, i)).replace('TL;DR', ''))) say(`"${l} ${info(c, i)}" looks like a list`); });
  if (/[;~|]\S/.test(tx(c.q))) say('question looks like a list');
  if (c.type === 'choice') { const n = c.ch.map(chName); n.forEach((x, i) => { if (n.indexOf(x) !== i) say(`choice "${x}" twice`); for (const j in c.ch) if (j != i && !M.check(x, chWords(c.ch[j])).ok === false) say(`choice "${x}" counts for "${n[j]}"`); }); }
  if (c.type !== 'text') continue;
  const ok = (g, i) => (isDay(c) ? M.checkDaily(g, c, i) : M.check(g, flatAns(c.o[i][1]), L[i])).ok, en = o => list(o[1][0]).slice(0, 2).pop();
  c.o.forEach((o, i) => { const A = acceptedList(c, i); if (!A.length || !A[0]) say(`slice ${i + 1} has no answer`);
    for (const a of A) { answers++; if (/[;~|]/.test(a)) say(`answer "${a}"`); if (!ok(a, i)) say(`"${a}" refused for "${L[i]}"`); if (!ok(a.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), i)) say(`"${a}" without accents refused`);
      c.o.forEach((q, j) => { if (j !== i && en(q) !== en(o) && ok(a, j)) hint.push({ k: `${c.id} ${i} ${j}`, m: `${c.id}: "${a}" (${L[i]}) also counts for "${L[j]}" (${acceptedList(c, j)[0]})` }); });
      const f = M.norm(a, 1); if (f.length > 3) L.forEach((l, j) => { if (M.norm(l, 1).includes(f)) hint.push({ k: `LEAK ${c.id} ${i} ${j}`, m: `LEAK ${c.id}: "${a}" stands in "${l}"${j === i ? ' (own slice)' : ''}` }); }); } });
}
};
/* what German and English do as well was checked before */
if (code !== 'de' && code !== 'en') for (const l of ['de', 'en']) { set(l); run(); hint.forEach(x => known.add(x.k)); }
set(code); run(); hint = hint.filter(x => !known.has(x.k)).map(x => x.m);
console.log(`${code}: ${answers} answers, ${bad.length} errors, ${hint.length} hints`); bad.forEach(x => console.log('  ' + x)); if (process.argv.includes('-v')) hint.forEach(x => console.log('  · ' + x));
process.exitCode = bad.length ? 1 : 0;
