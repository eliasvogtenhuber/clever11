/* Test helper for an online quiz game, run in each page: answers in the language of this page when it is this player's turn.
 * o: {p: chance of a right answer, pass: chance to pass after the first answer, idle: chance to let the time run out, look: ms to look at each result, ms} → {right given, refused, …} */
window.quizBot = async o => {
  const w = ms => new Promise(r => setTimeout(r, ms)), S = () => __c11.S(), end = Date.now() + (o.ms || 50000), res = { given: 0, refused: [], timeouts: 0, rounds: 0, lang: S().lang };
  const n = ['de', 'en', 'es', 'fr', 'it', 'pt'].indexOf(S().lang), first = a => (Array.isArray(a) ? a[n] || a[1] || a[0] : a);
  const me = () => S().game.players.findIndex(p => p.id === __c11.net().id), tap = el => el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
  while (Date.now() < end) {
    const g = S().game; if (!g) { await w(100); continue; } if (g.over) break;
    const r = g.round, c = __c11.BY[r.cardId], next = document.getElementById('vNext'), hub = document.getElementById('hubNext');
    const vote = document.querySelector('.sheet [data-y]'); if (vote) { tap(vote); await w(200); continue; }
    if (next) { if (o.look) await w(o.look); tap(document.getElementById('vNext') || next); await w(150); continue; }
    if (r.pending != null) { await w(100); continue; }
    if (r.done) { if (hub) { res.rounds++; tap(hub); } await w(250); continue; }
    if (r.turn !== me() || !document.getElementById('hubPass')) { await w(80); continue; }
    if (o.idle && Math.random() < o.idle) { const k = r.log.length; while (S().game.round === r && r.log.length === k && Date.now() < end) await w(200); res.timeouts++; continue; }
    if (r.log.some(e => e.p === me() && e.t === 'a') && Math.random() < o.pass) { tap(document.getElementById('hubPass')); await w(250); continue; }
    const open = [...document.querySelectorAll('.sl.open')], el = open[Math.floor(Math.random() * open.length)]; if (!el) { await w(80); continue; }
    const i = +el.dataset.o, ok = Math.random() < o.p, no = r.log.length; tap(el); await w(60);
    if (c.type === 'tf') { const b = document.querySelector(`.sheet [data-g="${+!!c.o[i][1] === +ok ? 1 : 0}"]`); if (b) tap(b); }
    else if (c.type === 'rank') { const b = document.querySelector(`.sheet [data-g="${ok ? i + 1 : (i + 3) % 11 + 1}"]`) || document.querySelector('.sheet [data-g]'); if (b) tap(b.disabled ? document.querySelector('.sheet [data-g]:not([disabled])') : b); }
    else { const f = document.getElementById('tin'), a = document.getElementById('ansIn'); if (!f || !a) { await w(80); continue; } a.value = !ok ? 'Quatsch' : c.type === 'num' ? String(c.o[i][1]) : first(c.o[i][1][0]); a.dispatchEvent(new Event('input')); const v = a.value; f.requestSubmit();
      await w(500); const e = S().game && S().game.round.log[no]; if (ok) { res.given++; if (e && !e.auto) res.refused.push(c.id + ': ' + v); } }
    await w(150);
  }
  const g = S().game; res.over = g && g.over; res.scores = g && g.players.map(p => p.name + ' ' + p.score); return res;
};
