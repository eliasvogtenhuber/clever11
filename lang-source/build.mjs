/* Builds lang/es.js … from the tables in this folder.  node lang-source/build.mjs [--check]
 * With the private folder daily-source/ next to it, the texts of the daily cards go into daily/001.js …: run this again after daily-source/build.mjs. */
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(DIR, '..'), DAYS = path.join(ROOT, 'daily-source', 'lang'), require = createRequire(import.meta.url);
const { plan, strs, sets, dec } = require('./list.cjs'), { out, same, autos } = plan(), L = ['es', 'fr', 'it', 'pt'], errs = [];
const read = (re, dir = DIR) => (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter(f => re.test(f)).sort().map(f => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r/g, '')).join('\n');
const cells = l => { let c = l.split('|'); if (c.length === 1) c = [c[0], c[0], c[0], c[0]]; return c.map(x => x.trim()); };
const byId = new Map(out.map(c => [c.id, c])), w = L.map(() => ({})), all = L.map(() => ({})), day = {}, last = {}, done = new Set();
const put = (key, e, c, d) => { if (c.length !== 4) return errs.push(`${key}: ${c.length} columns`);
  c.forEach((x, i) => { if (!x || x === '=') x = e; const v = x.split(/;(?=\S)/).map(y => y.trim()).filter(Boolean), val = v.length > 1 ? v : v[0], to = d ? ((day[d] = day[d] || {})[L[i]] = day[d][L[i]] || {}) : w[i];
    if (key in to && JSON.stringify(to[key]) !== JSON.stringify(val)) errs.push(`${L[i]} ${key}: "${to[key]}" and "${val}"`); to[key] = val; if (d && !(key in all[i])) all[i][key] = val; }); };
for (const b of (read(/^d\d.*\.txt$/) + '\n' + read(/^d\d.*\.txt$/, DAYS)).split(/^#/m).slice(1)) { const [id, ...rows] = b.trim().split('\n'), c = byId.get(id.trim());
  if (!c) { errs.push('unknown card ' + id); continue; } if (done.has(c.id)) errs.push('twice ' + id); done.add(c.id);
  if (rows.length !== c.items.length) { errs.push(`${id}: ${rows.length} rows for ${c.items.length} texts`); continue; }
  rows.forEach((r, i) => { const s = c.items[i], C = r === '^' ? last[s.e] : cells(r); if (!C) return errs.push(`${id}: nothing before ^ ${s.e}`); last[s.e] = C; put(s.key, s.e, C, c.set === 'daily' ? c.day : 0); }); }
for (const s of autos) put(s.key, s.e, s.v, s.set === 'daily' ? s.day : 0);
/* the same word in German and English, but not here: "word = es|fr|it|pt" or "card-id|word = …" */
const known = new Set(same.map(s => s.e)), cards = sets.daily(), deck = sets.deck(), has = id => new Set([...deck, ...cards].filter(c => c.id === id).flatMap(c => strs(c).map(s => s.e))), used = (key, set) => { const p = key.split('|'); return p[1] ? has(p[0]).has(p[1]) : known.has(key); }, check = (key, set) => used(key, set) || errs.push(`${set} not needed: ${key}`);
for (const r of read(/^same.*\.txt$/).split('\n').filter(Boolean)) { const k = r.indexOf(' = '), e = r.slice(0, k); if (check(e, 'same')) put(e, e.split('|').pop(), cells(r.slice(k + 3)), 0); }
for (const r of read(/^same.*\.txt$/, DAYS).split('\n').filter(Boolean)) { const k = r.indexOf(' = '), e = r.slice(0, k), [id, word] = e.split('|'), c = byId.get(id); if (!c) errs.push('same-day: ' + id); else if (check(e, 'same-day')) put(e, word, cells(r.slice(k + 3)), c.day); }
for (const s of same) if (/\d\.\d{3}/.test(s.e)) w[1][s.e] = s.e.replace(/\.(?=\d{3})/g, '\u202f');
for (const r of read(/^names\.txt$/).split('\n')) if (r && r[0] !== '@') { const [e, ...c] = r.split('|'); L.forEach((l, i) => { w[i]['ui|' + e] = c[i]; }); }
/* a daily card brings all its texts along, also those that another daily card used first */
const untold = new Set(), told = new Set(same.map(s => s.e));
for (const c of cards) for (const s of strs(c)) L.forEach((l, i) => { const D = (day[c.day] = day[c.day] || {})[l] = day[c.day][l] || {}, own = c.id + '|' + s.e; if (own in D || s.e in D || own in w[i] || s.e in w[i]) return;
  if (s.e in all[i]) D[s.e] = all[i][s.e]; else if (!told.has(s.e)) untold.add(`${c.id}: ${s.e}`); });
/* a number as the answer may be written as a word */
const WORDS = '-|-|-|tres trois tre três|cuatro quatre quattro quatro|cinco cinq cinque cinco|seis six sei seis|siete sept sette sete|ocho huit otto oito|nueve neuf nove nove|diez dix dieci dez|once onze undici onze|doce douze dodici doze|trece treize tredici treze|catorce quatorze quattordici catorze|quince quinze quindici quinze|dieciséis seize sedici dezesseis|diecisiete dix-sept diciassette dezessete|dieciocho dix-huit diciotto dezoito|diecinueve dix-neuf diciannove dezenove|veinte vingt venti vinte'.split('|').map(x => x.split(' '));
const words = n => (n === 0 ? ['cero', 'zéro', 'zero', 'zero'] : n === 1 ? ['uno', 'un', 'uno', 'um'] : n === 2 ? ['dos', 'deux', 'due', 'dois'] : n === 100 ? ['cien', 'cent', 'cento', 'cem'] : n === 1000 ? ['mil', 'mille', 'mille', 'mil'] : WORDS[n]);
for (const c of [...deck, ...cards]) if (c.type === 'text') for (const o of c.o) { const e = [].concat(o[1][0]).slice(-1)[0], v = /^\d+$/.test(e) && words(+e); if (v) L.forEach((l, i) => { (c.day ? day[c.day][l] : w[i])[c.id + '|' + e] = [e, '~' + v[i]]; }); }
const ctx = {}; ctx.window = ctx; vm.createContext(ctx); vm.runInContext(fs.readFileSync(path.join(ROOT, 'match.js'), 'utf8'), ctx); const M = ctx.C11Match, plain = x => x.replace(/^~/, '');
const flat = x => ` ${x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim()} `;
/* further answers that count: also*.txt, and every German or English answer whose translation is known from another card */
const ALSO = new Map(), HIT = new Set(), NOT = 'Saffron crocus>Crocus|Swan>Thomas Edison|Watt>James Watt|Nightingale>Florence Nightingale|Baltic>Baltic Sea|Mandarin>Chinese|Daisy>Daisy Duck|May>Karl May|Hannibal>Hannibal Lecter|Break>Broken bone|Mars>Bruno Mars|Waltz>Christoph Waltz|Roman>Romans|Greek>Greeks|Egyptian>Egyptians|Aztec>Aztecs|Lime>Limestone'.split('|');
for (const r of (read(/^also.*\.txt$/) + '\n' + read(/^also.*\.txt$/, DAYS)).split('\n')) { if (!r || r[0] === '#') continue; const k = r.indexOf(' = '), e = r.slice(0, k), c = r.slice(k + 3).split('|').map(x => (x.trim() === '-' ? [] : x.split(';').map(y => y.trim()))); if (c.length !== 4) errs.push('also: ' + r); if (ALSO.has(e)) errs.push('also twice: ' + e); ALSO.set(e, c); }
for (const c of [...deck, ...cards]) if (c.type === 'text' && !c.nl) for (const o of c.o) { const e = [].concat(o[1][0]).slice(-1)[0], key = c.id + '|' + e, alt = [...new Set(o[1].slice(1).flat().filter(Boolean))], more = [key, '+' + e, ...alt.map(a => '~' + a)].filter(k => ALSO.has(k)); more.forEach(k => HIT.add(k));
  L.forEach((l, i) => { const D = c.day ? day[c.day][l] : w[i], get = k => D[k] ?? w[i][k] ?? all[i][k], cur = [].concat(get(key) ?? get(e) ?? e), have = new Set(cur.map(plain).flatMap(x => M.forms(x))), n = cur.length; const le = [].concat(o[0]).slice(-1)[0], lab = c.id.startsWith('m-') && typeof le === 'string' ? flat(plain(String([].concat(get(c.id + '|' + le) ?? get(le) ?? le)[0]))) : ''; // what already stands on the slice does not count
    const add = x => { if (!lab.includes(flat(x)) && !M.forms(x).some(f => have.has(f))) { cur.push(x); M.forms(x).forEach(f => have.add(f)); } };
    more.forEach(k => ALSO.get(k)[i].forEach(add)); for (const a of alt) { const x = NOT.includes(a + '>' + e) ? null : get(a); if (x) add(plain([].concat(x)[0]).replace(/ \([^)]*\)/, '')); }
    const out = lab ? cur.filter((x, j) => !j || !lab.includes(flat(plain(x)))) : cur; if (cur.length > n || out.length < cur.length) D[key] = out.length > 1 ? out : out[0]; }); }
for (const k of ALSO.keys()) if (!HIT.has(k)) errs.push('also, not used: ' + k);
for (const o of [...w, ...Object.values(day).flatMap(d => Object.values(d))]) for (const k in o) { const e = k.split('|').pop(); if (o[k] === e && !(k !== e && e in o)) delete o[k]; } // unchanged words need no entry
const missing = out.filter(c => c.items.length && !done.has(c.id)), ui = read(/^ui\.txt$/).trim().split('\n').map(r => r.split('|'));
if (process.argv.includes('--check')) for (const c of missing.slice(0, 5)) console.log('open:', c.set, c.id);
console.log(`${done.size} cards done, ${missing.length} open; words ${w.map(x => Object.keys(x).length)}; daily texts without translation ${untold.size}; errors ${errs.length}`); errs.forEach(e => console.log(' ', e)); [...untold].slice(0, 20).forEach(e => console.log('  ?', e));
/* small words that may surround a daily answer, and names in the new languages that only look like an answer: a typo must not turn one into the other */
const FILL = { country: 'pais pays paese republica republique repubblica reino royaume regno', city: 'ciudad ville citta cidade', language: 'idioma lengua langue lingua', movie: 'pelicula', river: 'rio fleuve fiume', sea: 'mar mer mare oceano', state: 'estado etat stato',
  mountains: 'montes monts monti montanas montagnes montagne montanhas', company: 'empresa entreprise azienda marca marque', colour: 'couleur colore cor', electrical: 'electrica electrique elettrica eletrica', letter: 'letra lettre lettera', animal: 'animale', plant: 'planta plante pianta arbol arbre albero arvore',
  composer: 'compositor compositeur compositore', painter: 'pintor peintre pittore', god: 'dios dieu dio deus', house: 'casa maison', game: 'juego jeu gioco jogo' };
const fill = f => { if (!f) return f; const a = new Set(f.split(' ')); for (const k in FILL) if (a.has(k)) FILL[k].split(' ').forEach(x => a.add(x)); return [...a].join(' '); };
/* things of one kind: answers or labels of all cards that have at least three in common with this card */
const enF = v => { const e = [].concat(v).slice(-1)[0]; return typeof e === 'string' ? M.forms(e)[0] : ''; }, KINDS = [...deck, ...cards].flatMap(c => [c.type === 'text' ? c.o.map(o => enF(o[1][0])) : [], c.o.map(o => enF(o[0]))]).map(a => new Set(a.filter(Boolean)));
const CAND = new Map(); for (const o of w) for (const k in o) if (!/^ui\||[?!:]/.test(k) && k.length < 32) { const e = k.split('|').pop(), ef = M.forms(e); for (const v of [].concat(o[k]).map(plain)) if (v.length < 28) for (const f of M.forms(v)) if (f.length > 3) (CAND.get(f) || CAND.set(f, new Set()).get(f)).add(ef[0]); }
const hist = s => { const h = new Int8Array(36); for (const ch of s) { const k = ch.charCodeAt(0); h[k > 96 ? k - 97 : k - 22]++; } return h; }, H = new Map([...CAND.keys()].map(f => [f, hist(f)])), near = [];
function noWords(c) { const good = new Map(), G = new Set(); c.o.forEach((o, i) => { const add = a => M.forms(a).forEach(f => { if (f) { good.set(f, i); G.add(f); } }); for (const a of o[1].flat()) if (a) add(a);
    for (const l of L) { const D = c.l[l] || {}, e = [].concat(o[1][0]).slice(-1)[0], k = c.id + '|' + e, x = D[k] ?? D[e] ?? w[L.indexOf(l)][k] ?? w[L.indexOf(l)][e]; if (x) [].concat(x).map(plain).forEach(add); } });
  const no = new Set(), had = new Set(c.no || []), gh = [...good.keys()].map(g => [g, hist(g), M.allowed(g.length)]);
  const mine = [...new Set(c.o.map(o => enF(o[1][0])))], kin = new Set(KINDS.filter(k => mine.filter(e => k.has(e)).length > 2).flatMap(k => [...k]));
  for (const [f, src] of CAND) { if (![...src].some(e => kin.has(e)) || G.has(f) || had.has(f) || [...src].some(e => G.has(e))) continue; const h = H.get(f);
    for (const [g, x, a] of gh) { if (!a || Math.abs(g.length - f.length) > a + 1) continue; let s = 0; for (let i = 0; i < 36; i++) s += Math.abs(h[i] - x[i]); if (s > 2 * a + 2) continue; const d = M.dist(f, g); if (d <= a + 1) { no.add(f); if (d <= a) near.push(`${c.id}: ${f} (${[...src][0]}) ~ ${g}`); break; } } }
  return [...no]; }
/* French: no line break before ? ! : ; » and after « */
const nb = v => (Array.isArray(v) ? v.map(nb) : typeof v === 'string' ? v.replace(/<[^>]*>| (?=[?!:;»])|(?<=«) /g, x => (x === ' ' ? '\u00a0' : x)) : v), nbAll = o => { for (const k in o) o[k] = nb(o[k]); };
if (!errs.length && !process.argv.includes('--check')) { fs.mkdirSync(path.join(ROOT, 'lang'), { recursive: true });
  L.forEach((l, i) => { const u = Object.fromEntries(ui.map(r => [r[0], r[0] === 'praise' ? r[i + 1].split(';') : r[i + 1]])); let rules = fs.readFileSync(path.join(DIR, `rules.${l}.html`), 'utf8').replace(/\r?\n/g, ''); if (l === 'fr') { nbAll(u); nbAll(w[i]); rules = nb(rules); }
    fs.writeFileSync(path.join(ROOT, 'lang', l + '.js'), `/* made by lang-source/build.mjs */\nC11Lang('${l}', ${JSON.stringify({ ui: u, rules, w: w[i] })});\n`); });
  console.log('lang/', L.map(l => fs.statSync(path.join(ROOT, 'lang', l + '.js')).size));
  if (fs.existsSync(DAYS)) { let bytes = 0; const pack = o => Buffer.from(Buffer.from(JSON.stringify(o), 'utf8').map((b, i) => b ^ 'Clever11'.charCodeAt(i % 8) ^ (i & 63))).toString('base64');
    for (const { day: n, ...c } of cards) { delete c.nl; nbAll((day[n] || {}).fr); c.l = day[n]; if (c.type === 'text') { c.f = fill(c.f); c.no2 = noWords(c); } const s = `C11Day(${n},"${pack(c)}");\n`; bytes += s.length; fs.writeFileSync(path.join(ROOT, 'daily', String(n).padStart(3, '0') + '.js'), s); }
    console.log(`daily/ ${cards.length} files, ${(bytes / 1024).toFixed(0)} KB`); if (process.argv.includes('-v')) console.log(near.join('\n')); } }
export { day, w, missing, errs };
