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
  function forms(s) {
    const a = norm(s, 0), b = norm(s, 1);
    return a === b ? [a] : [a, b];
  }
  // optimal string alignment distance (a swap of two neighbours counts as one typo)
  function dist(a, b) {
    if (a === b) return 0;
    const m = a.length, n = b.length;
    if (!m) return n; if (!n) return m;
    let p2 = null, p = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const c = [i];
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        let v = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) v = Math.min(v, p2[j - 2] + 1);
        c.push(v);
      }
      p2 = p; p = c;
    }
    return p[n];
  }
  const allowed = len => (len <= 3 ? 0 : len <= 5 ? 1 : 2);

  let dict = [];
  function setDictionary(words) {
    const s = new Set();
    for (const w of words) for (const f of forms(w)) if (f) s.add(f);
    dict = [...s];
  }

  /* returns {ok, exact, near} */
  function check(input, answers) {
    const inF = forms(input).filter(Boolean);
    if (!inF.length) return { ok: false };
    const good = new Set();
    for (const a of answers) for (const f of forms(a)) if (f) good.add(f);
    let best = Infinity, bestLen = 0;
    for (const fi of inF) for (const fa of good) {
      const d = dist(fi, fa);
      if (d < best || (d === best && fa.length > bestLen)) { best = d; bestLen = fa.length; }
    }
    if (best === 0) return { ok: true, exact: true };
    if (best > allowed(bestLen)) return { ok: false };
    for (const fi of inF) for (const w of dict) {
      if (good.has(w)) continue;
      if (Math.abs(w.length - fi.length) >= best) continue;
      if (dist(fi, w) < best) return { ok: false, near: w };
    }
    return { ok: true, exact: false };
  }

  root.C11Match = { norm, forms, dist, check, setDictionary, allowed };
})(typeof window !== 'undefined' ? window : globalThis);
