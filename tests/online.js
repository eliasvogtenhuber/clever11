/* Test helper for the online game, run in each page: act as soon as something is asked of this player.
 * o: {p: chance to vote yes, stop: rounds, text, wait} */
window.autoPlay = async o => {
  const w = ms => new Promise(r => setTimeout(r, ms)), end = Date.now() + (o.ms || 40000), did = [];
  const tap = el => { el.dispatchEvent(new MouseEvent('click', { bubbles: true })); };
  while (Date.now() < end) {
    const g = __c11.S().game; if (!g) { await w(100); continue; }
    if (g.over || g.roundNo > (o.stop || 3)) break;
    const vote = [...document.querySelectorAll('.sheet [data-y]')];
    if (vote.length) { const y = Math.random() < o.p; did.push(y ? '+' : '-'); tap(vote[y ? 0 : 1]); await w(150); continue; }
    const next = document.getElementById('vNext'); if (next) { tap(next); await w(150); continue; }
    if (g.round.done) { const h = document.getElementById('hubNext'); if (h) { tap(h); did.push('R'); } await w(200); continue; }
    const pass = document.getElementById('hubPass');
    if (pass && document.getElementById('modal').hidden) {
      if (o.sleep) { await w(100); continue; }
      const mine = g.round.log.filter(e => e.t === 'a' && g.players[e.p].id === __c11.net().id).length;
      if (mine > 1) { tap(pass); did.push('P'); await w(200); continue; }
      const sl = document.querySelector('.sl.open'); if (sl) tap(sl); await w(60);
      const f = document.getElementById('tin'); if (f) { document.getElementById('ansIn').value = o.text + ' ' + did.length; f.requestSubmit(); did.push('A'); }
      await w(200); continue;
    }
    await w(80);
  }
  const g = __c11.S().game;
  return { did: did.join(''), round: g && g.roundNo, over: g && g.over, scores: g && g.players.map(p => p.name + ' ' + p.score), log: g && (g.history || []).map(h => h.log.map(e => e.t === 'p' ? (e.out ? 'T' : 'P') + e.p : 'A' + e.p + (e.auto ? '✓' : '✗') + (e.y || []).join(':')).join(' ')) };
};
