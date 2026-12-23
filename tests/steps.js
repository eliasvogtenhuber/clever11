/* Test helper for the online game, step by step, run in each page (needs helpers.js): snap() says what this player sees. */
window.tap = el => { if (typeof el === 'string') el = document.querySelector(el); if (!el) return 'missing'; el.dispatchEvent(new MouseEvent('click', { bubbles: true })); return 'ok'; };
window.G = () => __c11.S().game; window.R = () => G().round; window.NM = i => (i >= 0 ? G().players[i].name : '-');
window.meI = () => G().players.findIndex(p => p.id === __c11.net().id);
window.create = async name => { tap('#hOnline') === 'ok' || tap('.tile.on'); await until(() => document.getElementById('oName')); set('oName', name); document.getElementById('oCreate').click(); await until(() => document.getElementById('lStart'), 15000); return __c11.net().code; };
window.enter = async (name, code) => { tap('#hOnline'); await until(() => document.getElementById('oName')); set('oName', name); document.getElementById('oCode').value = code; tap('#oJoin'); return await until(() => __c11.net() && __c11.net().in && 'in', 15000); };
window.sayFor = (c, i, ok) => { const n = ['de', 'en', 'es', 'fr', 'it', 'pt'].indexOf(__c11.S().lang), f = a => (Array.isArray(a) ? a[n] || a[1] || a[0] : a); return !ok ? 'Quatsch' : c.type === 'num' ? String(c.o[i][1]) : c.type === 'choice' ? (x => x[n ? 2 : 1])(c.ch.find(x => x[0] === [].concat(c.o[i][1])[0])) : f(c.o[i][1][0]); };
/* opens a free slice; typing: letter by letter with ms in between; send = false: leave the box open */
window.answer = async (ok, o = {}) => {
  const c = __c11.BY[R().cardId], el = document.querySelector('.sl.open'); if (!el) return 'not my turn';
  const i = +el.dataset.o; tap(el); await w(60);
  if (c.type === 'tf') return tap(`.sheet [data-g="${+(!!c.o[i][1] === ok)}"]`);
  if (c.type === 'rank') return tap(ok ? `.sheet [data-g="${i + 1}"]` : `.sheet [data-g]:not([disabled]):not([data-g="${i + 1}"])`);
  const v = o.text || sayFor(c, i, ok), a = document.getElementById('ansIn');
  if (o.ms) for (let k = 1; k <= v.length; k++) { a.value = v.slice(0, k); a.dispatchEvent(new Event('input')); await w(o.ms); } else { a.value = v; a.dispatchEvent(new Event('input')); }
  if (o.send === false) return 'typed ' + v;
  document.getElementById('tin').requestSubmit(); return 'sent ' + v;
};
window.snap = () => { const g = G(), r = g && g.round, q = s => { const e = document.querySelector(s); return e && e.offsetParent !== null ? e.innerText.replace(/\s*\n+\s*/g, ' / ') : null; };
  if (!g) return { view: __c11.view() };
  const md = !document.getElementById('modal').hidden; return { no: g.roundNo, turn: NM(r.turn), done: r.done, pend: r.pending, log: r.log.map(e => e.t + e.p + (e.t === 'a' ? (e.ov ? !e.auto : e.auto) ? '+' : '-' : e.out ? 'T' : '')).join(' '), over: !!g.over, sheet: md ? document.querySelector('.sheet').innerText.replace(/\s*\n+\s*/g, ' / ').slice(0, 330) : null, live: q('.live'), hub: q('.hub'), status: q('.status'), sc: g.players.map(p => p.score).join('/') }; };
/* plays by itself: o.look = ms every result stays open, o.acts = what to do turn by turn: {ok, ms} typed answer, 'pass', 'wait' (let the time run out) */
window.sim = async o => {
  const end = Date.now() + o.for; let k = 0;
  while (Date.now() < end) {
    const y = [...document.querySelectorAll('.sheet [data-y], #vYes, #vNo')], nx = document.getElementById('vNext');
    if (y.length) { await w(400); tap(document.querySelectorAll('.sheet [data-y], #vYes, #vNo')[o.vote === false ? 1 : 0]); await w(200); continue; }
    if (nx) { const key = document.getElementById('modal').dataset.key; if (o.flip && document.getElementById('vFlip') && document.querySelector('.verdict.bad') && G() && Math.abs(o.flip--)) { await w(o.flipAfter || 500); tap('#vFlip'); await w(300); continue; } const t = Date.now(); while (Date.now() - t < o.look && document.getElementById('modal').dataset.key === key) await w(50); if (document.getElementById('modal').dataset.key === key) tap('#vNext'); await w(60); continue; }
    if (G() && !G().over && document.getElementById('hubPass') && document.getElementById('modal').hidden && k < o.acts.length) {
      const a = o.acts[k++], n = R().log.length; if (a === 'pass') tap('#hubPass'); else if (a !== 'wait') await answer(a.ok, a); else await until(() => R().log.length !== n, 60000);
      await w(150); continue;
    }
    await w(50);
  }
};
/* writes down every change of what is on screen: [time, what] */
window.rec = ms => { const L = window.REC = [], end = Date.now() + ms; let was = {}; const id = setInterval(() => {
  if (Date.now() > end) return clearInterval(id);
  const g = G(), md = document.getElementById('modal'), v = document.querySelector('.sheet .verdict'), tl = [...document.querySelectorAll('[data-tl]')].filter(e => !e.hidden).pop();
  const now = { typed: document.getElementById('liveTx') ? document.getElementById('liveTx').textContent : null, sees: md.hidden ? 'wheel' : v ? 'result ' + document.querySelector('.sheet .who2').textContent + (v.classList.contains('ok') ? ' ok' : ' bad') : g && g.vote ? 'vote' : document.getElementById('tin') ? 'box' : 'other', turn: g && g.round ? NM(g.round.turn) + (g.round.done ? ' done' : g.round.pending != null ? ' pending' : '') : null, clock: tl ? tl.lastChild.textContent.replace(/^(\d*[1-46-9]) s$/, '…') : null, sols: document.querySelectorAll('.lab.has').length, me: g && g.round ? g.round.log.map(e => e.t + e.p + (e.t === 'a' ? (e.ov ? !e.auto : e.auto) ? '+' : '-' : '')).join(' ') : '' };
  for (const k in now) if (now[k] !== was[k]) L.push([Date.now(), k, now[k]]); was = now; }, 40); };
/* the announcements on screen right now, and the coloured band */
window.newsNow = () => ({ news: [...document.querySelectorAll('#news .flash')].map(e => e.innerText.replace(/\s*\n+\s*/g, ' | ')), band: document.querySelector('.turnbar')?.innerText.replace(/\s+/g, ' ') ?? null, frame: document.body.classList.contains('myturn'), boxes: [...document.querySelectorAll('.players .pb')].map(e => e.textContent) });
