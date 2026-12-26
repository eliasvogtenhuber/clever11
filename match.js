/* Clever11 – forgiving answer checker.
 * Case-insensitive, ignores accents, punctuation, spaces and a leading article,
 * treats ä/ae, ö/oe, ü/ue, ß/ss alike, and forgives typos:
 *   answers of up to 3 letters must be exact, 4–5 letters allow 1 typo, 6+ letters allow 2.
 * A near-miss is still rejected when it is closer to a *different* known name
 * (so "Austria" never counts for "Australia"). */
(function (root) {
  const ART = /^(der|die|das|the) /;

  function norm(s, mode) {
    s = String(s).toLowerCase().trim();
    if (mode === 0) s = s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
    s = s.replace(/ß/g, 'ss').normalize('NFD').replace(/[̀-ͯ]/g, '');
    s = s.replace(/[^a-z0-9]+/g, ' ').trim().replace(ART, '');
    return s.replace(/ /g, '');
  }
  /* Spanish, French, Italian and Portuguese articles: the word counts with and without them */
  const ART2 = /^(el|la|los|las|le|les|l|il|lo|gli|i|o|os|a|as|un|una|une|uno|um|uma) (?=\S)/;
  const GLUED = /^(?:der|die|das|the|el|la|los|las|le|les|il|lo|gli)(?=[a-z0-9]{4})/, glued = s => (/\s/.test(String(s).trim()) ? '' : norm(s, 0).replace(GLUED, '')); // "DieSchneekönigin": the space after the article is missing
  function forms(s) {
    const a = norm(s, 0), b = norm(s, 1), bare = String(s).toLowerCase().replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
    const r = a === b ? [a] : [a, b];
    if (ART2.test(bare)) { const c = bare.replace(ART2, '').replace(/ /g, ''); if (!r.includes(c)) r.push(c); }
    return r;
  }
  // optimal string alignment distance (a swap of two neighbours counts as one typo)
  let R0 = new Uint16Array(64), R1 = new Uint16Array(64), R2 = new Uint16Array(64); // three rows of the table, used again and again
  function dist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    if (n >= R0.length) { R0 = new Uint16Array(n + 32); R1 = new Uint16Array(n + 32); R2 = new Uint16Array(n + 32); }
    let p2 = R0, p = R1, c = R2;
    for (let j = 0; j <= n; j++) p[j] = j;
    for (let i = 1; i <= m; i++) {
      const x = a.charCodeAt(i - 1), y = i > 1 ? a.charCodeAt(i - 2) : -1;
      c[0] = i;
      for (let j = 1; j <= n; j++) {
        const z = b.charCodeAt(j - 1);
        let v = p[j - 1] + (x === z ? 0 : 1);
        if (p[j] + 1 < v) v = p[j] + 1;
        if (c[j - 1] + 1 < v) v = c[j - 1] + 1;
        if (i > 1 && j > 1 && x === b.charCodeAt(j - 2) && y === z && p2[j - 2] + 1 < v) v = p2[j - 2] + 1;
        c[j] = v;
      }
      const t = p2; p2 = p; p = c; c = t;
    }
    return p[n];
  }
  const allowed = len => (len <= 3 ? 0 : len <= 5 ? 1 : 2);

  /* Words that mean the same, mostly Austrian, Swiss and German ones: "Schreibtischsessel" counts where "Schreibtischstuhl" is an answer.
   * PARTS also inside a longer word, WHOLE only as a word of its own; the first one of a row stands for all. */
  const PARTS = ['stuhl sessel', 'schrank kasten', 'tüte sackerl beutel', 'kissen polster', 'tasse häferl haferl', 'eimer kübel', 'treppe stiege', 'brötchen semmel weckerl', 'aprikose marille', 'kartoffel erdäpfel erdapfel', 'tomate paradeiser', 'blumenkohl karfiol', 'sahne obers',
    'johannisbeere ribisel', 'hackfleisch faschiertes', 'pflaume zwetschke zwetschge', 'mücke gelse', 'schornstein rauchfang kamin', 'bettlaken leintuch', 'aufkleber pickerl', 'aufzug fahrstuhl', 'gehsteig bürgersteig gehweg trottoir', 'metzger fleischhauer fleischer schlachter', 'tischler schreiner', 'klempner installateur',
    'schnuller nuckel nuggi luller', 'streichholz zündholz', 'hähnchen hendl hühnchen', 'frikadelle fleischlaibchen fleischlaberl bulette fleischpflanzerl', 'karotte möhre rüebli', 'aubergine melanzani', 'rosenkohl kohlsprosse sprossenkohl', 'rotkohl blaukraut rotkraut blaukohl', 'weißkohl weißkraut', 'puderzucker staubzucker', 'ohrfeige watsche',
    'schnürsenkel schuhband', 'lutscher schlecker', 'nachttisch nachtkästchen nachtkastl', 'krankenwagen rettungswagen', 'torwart tormann torhüter', 'feldsalat vogerlsalat'];
  const WHOLE = ['januar jänner', 'februar feber', 'quark topfen', 'meerrettich kren', 'hefe germ', 'mais kukuruz', 'hausschuhe patschen', 'pilze schwammerl', 'pilz schwammerl', 'aufzug lift', 'fahrrad velo', 'handy natel mobiltelefon', 'abitur matura', 'sofa couch', 'bonbon zuckerl', 'bohnen fisolen', 'grüne=bohnen fisolen', 'müll mist', 'mülleimer mistkübel', 'hocker stockerl', 'schubkarre scheibtruhe', 'harke rechen',
    'elevator lift', 'eggplant aubergine', 'zucchini courgette', 'truck lorry', 'cookie biscuit', 'cookies biscuits', 'flashlight torch', 'diaper nappy', 'sidewalk pavement', 'trash garbage rubbish', 'autumn fall', 'corn maize', 'cilantro coriander', 'faucet tap', 'wrench spanner', 'trousers pants', 'stroller pram pushchair buggy', 'airplane aeroplane plane aircraft', 'bicycle bike', 'motorcycle motorbike', 'ladybug ladybird',
    'coche carro auto', 'ordenador computadora computador', 'patata papa', 'patatas papas', 'móvil celular', 'zumo jugo', 'melocotón durazno', 'maíz elote choclo', 'gafas lentes anteojos', 'nevera frigorífico heladera refrigerador', 'cacahuete maní cacahuate', 'judías frijoles alubias porotos', 'fresa frutilla', 'plátano banana', 'aguacate palta', 'bolígrafo lapicera birome', 'cerilla fósforo',
    'ônibus autocarro', 'celular telemóvel', 'trem comboio', 'geladeira frigorífico', 'abacaxi ananás', 'sorvete gelado', 'xícara chávena', 'goleiro guarda-redes', 'cocomero anguria', 'cellulare telefonino', 'voiture auto', 'vélo bicyclette', 'courriel e-mail email', 'myrtille bleuet'];
  const ROWS = [...PARTS.map(r => [r, false]), ...WHOLE.map(r => [r, true])].map(([r, whole]) => ({ whole, w: r.split(' ').map(x => x.replace('=', ' ')) })), sisters = new Map();
  /* the answer once more with every other word of a row in place of its own: "Schreibtischstuhl" → "Schreibtischsessel" */
  function sistersOf(answer) {
    let r = sisters.get(answer); if (r) return r;
    const s = String(answer).toLowerCase().replace(/^(der|die|das|the) /, ''), own = new Set(forms(answer)); r = new Set();
    for (const { whole, w } of ROWS) { const x = w.filter(y => (whole ? s === y : s.includes(y))).sort((p, q) => q.length - p.length)[0]; if (x) for (const y of w) if (y !== x) for (const f of forms(s.replace(x, y))) if (!own.has(f)) r.add(f); }
    sisters.set(answer, r = [...r]); return r;
  }
  /* another word for one of the answers, typos forgiven as usual? Not if the typed word stands on the slice itself ("Topfen" asks for "Quark") */
  function alike(input, answers, label) {
    const typed = forms(input), out = [].concat(label || []).flatMap(l => [...String(l).split(/[^\p{L}\p{N}]+/u), l]).flatMap(forms);
    for (const f of typed) {
      if (f.length < 3 || out.includes(f)) return false;
      for (const a of answers) for (const x of sistersOf(a)) {
        const d = Math.abs(x.length - f.length) > 2 ? 9 : dist(x, f);
        if (!d || d <= Math.min(allowed(x.length), x.length > 9 ? 2 : 1) && x.length > 6 && !dict.includes(f)) return true;
      }
    }
    return false;
  }

  let dict = [];
  function setDictionary(words) {
    const s = new Set();
    for (const w of words) for (const f of forms(w)) if (f) s.add(f);
    dict = [...s];
  }

  /* returns {ok, exact, near}; label = the text on the slice */
  function check(input, answers, label) {
    const r = spelled(input, answers);
    return !r.ok && alike(input, answers, label) ? { ok: true, exact: true } : r;
  }
  function spelled(input, answers) {
    const inF = forms(input).filter(Boolean);
    if (!inF.length) return { ok: false };
    const good = new Set();
    for (const a of answers) for (const f of forms(a)) if (f) good.add(f);
    let best = Infinity, bestLen = 0;
    for (const fi of inF) for (const fa of good) {
      if (Math.abs(fi.length - fa.length) > 2) continue; // too far off anyway
      const d = dist(fi, fa);
      if (d < best || (d === best && fa.length > bestLen)) { best = d; bestLen = fa.length; }
    }
    if (best === 0) return { ok: true, exact: true };
    if (good.has(glued(input))) return { ok: true, exact: false };
    if (best > allowed(bestLen)) return { ok: false };
    for (const fi of inF) for (const w of dict) {
      if (good.has(w)) continue;
      if (Math.abs(w.length - fi.length) >= best) continue;
      if (dist(fi, w) < best) return { ok: false, near: w };
    }
    return { ok: true, exact: false };
  }

  /* ---- daily game: there is no "count it anyway" button, so everything around the answer is forgiven too.
   * card: { o, no: [other words of that kind], f: 'words that may surround the answer', s: 'word endings to ignore', n: 1 = keep small words, x: 1 = exact } */
  const FILLER = new Set(('der die das den dem des ein eine einen einem einer eines the a an in im ins am an ans auf into aus von vom zu zum zur nach bei mit of from to at on by with ' +
    'ist sind es er sie is are it its he she ich glaube denke i think vielleicht maybe wahrscheinlich probably wohl und and ' +
    'el la los las un una unos unas de del al en y le les une du et il lo gli uno di dal della dei delle degli nel nella con o os as um uma do dos em na com l d creo pienso crois pense credo penso acho').split(' '));
  const ARTS = new Set('der die das den ein eine einen the a an'.split(' ')); // for cards where "at" or "und" is an answer
  const NUMS = {};
  ('null zero cero|eins one uno una un une um uma|zwei two dos deux due dois duas|drei three tres trois tre|vier four cuatro quatre quattro quatro|fuenf five cinco cinq cinque|sechs six seis sei|sieben seven siete sept sette sete|acht eight ocho huit otto oito|neun nine nueve neuf nove|zehn ten diez dix dieci dez|elf eleven once onze undici|zwoelf twelve doce douze dodici doze|dreizehn thirteen trece treize tredici treze|' +
    'vierzehn fourteen catorce quatorze quattordici catorze|fuenfzehn fifteen quince quinze quindici|sechzehn sixteen dieciseis seize sedici dezesseis|siebzehn seventeen diecisiete dixsept diciassette dezessete|achtzehn eighteen dieciocho dixhuit diciotto dezoito|neunzehn nineteen diecinueve dixneuf diciannove dezenove|zwanzig twenty veinte vingt venti vinte|' +
    'hundert einhundert hundred onehundred cien cent cento cem|tausend eintausend thousand onethousand mil mille')
    .split('|').forEach((w, i) => w.split(' ').forEach(x => { NUMS[x] = i === 21 ? 100 : i === 22 ? 1000 : i; }));
  const words = (s, mode) => {
    s = String(s).toLowerCase();
    if (mode === 0) s = s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue');
    return s.replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’`´]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
  };
  const flat = a => a.flatMap(x => (Array.isArray(x) ? x : [x])).filter(Boolean);
  function variants(s, card, label) {
    const out = new Set(), fill = card.n ? ARTS : FILLER, own = new Set((card.f || '').split(' ')), ends = (card.s || '').split(' ').filter(Boolean);
    for (const mode of [0, 1]) {
      const w = words(s, mode), lab = new Set(label ? label.flatMap(l => words(l, mode)) : []);
      const add = list => { if (list.some(x => !fill.has(x) && !own.has(x))) out.add(list.join('')); };
      const lean = w.filter(x => !fill.has(x));
      if (w.length) out.add(w.join('')); add(lean); add(w.filter(x => !own.has(x))); add(lean.filter(x => !own.has(x)));
      if (lab.size) { add(w.filter(x => !lab.has(x))); add(lean.filter(x => !lab.has(x))); add(lean.filter(x => !lab.has(x) && !own.has(x))); }
    }
    for (const v of [...out]) for (const e of ends) if (v.length > e.length + 2 && v.endsWith(e)) out.add(v.slice(0, -e.length));
    return out;
  }
  const known = new WeakMap(); // card → per slice: all accepted spellings and all other known words
  function lists(card, i) {
    let k = known.get(card); if (!k) known.set(card, k = []);
    if (k[i]) return k[i];
    const good = new Set(), other = new Set([...(card.no || []), ...(card.no2 || [])]);
    for (const a of flat(card.o[i][1])) for (const f of [...forms(a), ...(card.x ? [] : variants(a, { f: card.f, n: card.n }))]) if (f) good.add(f);
    card.o.forEach((q, j) => { if (j !== i) for (const a of flat(q[1])) for (const f of forms(a)) if (f) other.add(f); });
    for (const g of good) other.delete(g);
    return (k[i] = { good, other });
  }
  function checkDaily(input, card, i) {
    const o = card.o[i], label = Array.isArray(o[0]) ? o[0] : [o[0]], { good, other } = lists(card, i);
    const one = text => {
      const given = variants(text, card, card.x ? null : label);
      if (!given.size) return { ok: false };
      const typed = forms(text);
      if (label.some(l => forms(l).some(f => f && typed.includes(f)))) return { ok: false }; // just the label again
      for (const g of given) if (good.has(g)) return { ok: true, exact: true };
      if (card.x) return { ok: false };
      for (const g of given) if (other.has(g)) return { ok: false, near: g };
      let near = '';
      for (const g of given) {
        let best = Infinity, len = 0;
        for (const f of good) { if (Math.abs(f.length - g.length) > 2) continue; const d = dist(g, f); if (d < best || (d === best && f.length > len)) { best = d; len = f.length; } }
        if (best > allowed(len)) continue;
        let closer = '';
        for (const w of other) if (Math.abs(w.length - g.length) < best && dist(g, w) < best) { closer = w; break; }
        if (!closer) return { ok: true, exact: false };
        near = closer;
      }
      return { ok: false, near };
    };
    const all = one(input);
    if (all.ok || all.near) return all;
    if (!card.x && lists(card, i).good.has(glued(input))) return { ok: true, exact: false };
    if (!card.x && alike(input, flat(card.o[i][1]), card.o[i][0])) return { ok: true, exact: true };
    const seg = String(input).split(',');
    if (seg.length === 2 && one(seg[0]).exact && ![...variants(seg[1], card)].some(v => lists(card, i).other.has(v))) return { ok: true, exact: false }; // "New Orleans, Louisiana"
    const bare = String(input).replace(/\([^)]*\)/g, ' ');
    if (bare !== String(input) && one(bare).ok) return { ok: true, exact: false };
    // "Schwedisch / Dänisch", "Herzinfarkt (Infarkt)": counts if every part is right
    const parts = String(input).split(/\s*(?:[\/,;()=]|\soder\s|\sor\s|\sbzw\.?\s)\s*/i).filter(p => words(p, 0).length);
    if (parts.length > 1 && parts.length < 6 && parts.every(p => one(p).ok)) return { ok: true, exact: false };
    return all;
  }
  /* "1.000", "+49", "0049", "7,0", "sieben" → number, or NaN if there is none */
  function number(s) {
    s = String(s).trim().replace(/[−–]/g, '-');
    const w = words(s, 0).join('');
    if (!/\d/.test(s)) return w in NUMS ? NUMS[w] : NaN;
    s = s.replace(/(\d)[.,]0{1,2}(?!\d)/, '$1');
    if (/\d[.,]\d{1,2}(?!\d)/.test(s)) return parseFloat(s.replace(/[^\d.,-]/g, '').replace(',', '.'));
    const m = s.split('=').pop().replace(/[^\d-]/g, '');
    return parseInt(m, 10);
  }

  root.C11Match = { norm, forms, dist, check, alike, sistersOf, setDictionary, allowed, checkDaily, number, forget: card => known.delete(card) };
})(typeof window !== 'undefined' ? window : globalThis);
