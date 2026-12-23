/* Test helper, run in a page with a running game: shows the current state in all six languages and
 * reports text wider than the screen, cut-off buttons and text that is the same as in German or English.
 *   await inAll('settings', () => tap('[data-dlg="settings"]'))   → opens the dialog in every language, looks, closes it */
window.TG = { out: {}, wide: new Set() };
window.inAll = async (name, open, close = true) => {
  const w = ms => new Promise(r => setTimeout(r, ms)), codes = ['de', 'en', 'es', 'fr', 'it', 'pt'], esc = () => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
  for (const code of codes) {
    const m = document.getElementById('bMenu'); m.dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(30);
    const s = document.getElementById('langSel'); s.value = code; s.dispatchEvent(new Event('change')); for (let i = 0; i < 60 && __c11.S().lang !== code; i++) await w(30);
    await w(60); esc(); await w(60);
    if (open) { await open(); await w(80); }
    const sheet = !document.getElementById('modal').hidden, root = sheet ? document.querySelector('.sheet') : document.getElementById('app'), max = document.documentElement.clientWidth, L = [];
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (tw.nextNode()) { const x = tw.currentNode.textContent.trim(); if (x) L.push(x); }
    (TG.out[name] = TG.out[name] || {})[code] = L;
    if (document.documentElement.scrollWidth > max) TG.wide.add(`${code} ${name}: page ${document.documentElement.scrollWidth} > ${max}`);
    for (const e of root.querySelectorAll('button,b,h1,h2,h3,p,span,small,label,li')) { if (!e.offsetParent || e.closest('svg,.wheel,.live .who2')) continue; const q = e.getBoundingClientRect(); if (q.right > max + 1 || (e.scrollWidth > e.clientWidth + 2 && e.clientWidth && getComputedStyle(e).display !== 'inline')) TG.wide.add(`${code} ${name}: <${e.tagName.toLowerCase()} ${e.className || e.id}> "${e.textContent.trim().slice(0, 40)}"`); }
    if (open && close) { esc(); await w(40); }
  }
  return TG.out[name].es.slice(0, 14).join(' / ');
};
window.inAllResult = () => { const left = []; for (const n in TG.out) for (const c of ['es', 'fr', 'it', 'pt']) for (const r of ['de', 'en']) { const s = new Set(TG.out[n][r]); for (const x of TG.out[n][c]) if (s.has(x) && /\p{L}{4}/u.test(x)) left.push(`${c} ${n}: ${x.slice(0, 50)}`); } return { wide: [...TG.wide], left: [...new Set(left)] }; };
