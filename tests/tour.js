/* Test helper, run in the page: opens every screen in every language, reports text that is still German or English and anything wider than the screen.
 *   await tour(['es', 'fr', 'it', 'pt']) */
window.tour = async (codes, ref = ['de', 'en']) => {
  const w = ms => new Promise(r => setTimeout(r, ms)), $ = s => document.querySelector(s), NAMES = { de: 'Deutsch', en: 'English', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português' };
  const click = async s => { const e = typeof s === 'string' ? $(s) : s; if (!e) return false; e.dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(60); return true; };
  const out = {}, wide = [], esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  const lines = el => { const r = [], tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const n = tw.currentNode; if (n.textContent.trim() && n.parentElement.closest('script,style') === null) r.push(n.textContent.trim()); } el.querySelectorAll('[placeholder],[aria-label],[title]').forEach(e => { for (const a of ['placeholder', 'aria-label', 'title']) if (e.getAttribute(a)) r.push(e.getAttribute(a)); }); return r; };
  const shot = (code, name) => { const root = $('.sheet') && !document.getElementById('ov')?.hidden && $('.sheet').offsetParent ? $('.sheet') : document.getElementById('app'); (out[code] = out[code] || {})[name] = [...lines(root), ...lines(document.querySelector('nav'))];
    const max = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > max) wide.push(`${code} ${name}: page ${document.documentElement.scrollWidth} > ${max}`);
    for (const e of root.querySelectorAll('button,b,h1,h2,h3,p,span,small,label,li')) { if (!e.offsetParent || e.closest('svg,.wheel')) continue; const q = e.getBoundingClientRect(); if (q.right > max + 1 || (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && getComputedStyle(e).display !== 'inline')) wide.push(`${code} ${name}: <${e.tagName.toLowerCase()} ${e.className || e.id}> "${e.textContent.trim().slice(0, 40)}"`); } };
  for (const code of [...ref, ...codes]) {
    await click('#bLang'); await click([...document.querySelectorAll('.sheet button')].find(b => b.textContent.trim() === NAMES[code])); await w(500); esc(); await w(60);
    if (__c11.S().lang !== code) { wide.push('language not set: ' + code); continue; }
    await click('#bHome'); await w(150); if (__c11.view() !== 'home') { await click('#bHome'); await w(150); } shot(code, 'home');
    if (await click('#hLocal')) { await w(100); shot(code, 'setup'); for (const [n, s] of [['party', '[data-mode="party"]'], ['quiz', '[data-mode="quiz"]'], ['cats', '[data-mix="pick"],[data-mix="1"],#mixPick']]) if (await click(s)) shot(code, 'setup ' + n); await click('#bHome'); await w(100); }
    if (await click('#hOnline')) { await w(100); shot(code, 'online'); await click('#bHome'); await w(100); }
    if (await click('#hRank')) { await w(700); shot(code, 'rank'); await click('#bHome'); await w(100); }
    await click('#bProf'); await w(300); shot(code, 'profile'); if (await click('#aOpen')) { shot(code, 'login'); if (await click('#aMode')) shot(code, 'sign up'); esc(); await w(60); } await click('#bHome'); await w(100);
    await click('#bMenu'); shot(code, 'menu'); const items = [...document.querySelectorAll('.sheet button')].map(b => b.id || b.textContent.trim());
    esc(); await w(60);
    for (const it of items) { await click('#bMenu'); const b = [...document.querySelectorAll('.sheet button')].find(x => (x.id || x.textContent.trim()) === it); if (!b || /theme|sound|reset|close|data-close/i.test(it + b.outerHTML.slice(0, 80)) || b.hasAttribute('data-close')) { esc(); await w(40); continue; } await click(b); await w(80); shot(code, 'menu ' + it); esc(); await w(60); if (__c11.view() !== 'home') { await click('#bHome'); await w(80); } }
  }
  const left = []; for (const c of codes) for (const k in out[c]) for (const r of ref) { const s = new Set((out[r] || {})[k] || []); for (const x of out[c][k]) if (s.has(x) && /\p{L}{4}/u.test(x)) left.push(`${c} ${k}: ${x.slice(0, 60)}`); }
  return { screens: Object.keys(out[codes[0]] || {}), wide: [...new Set(wide)], left: [...new Set(left)] };
};
