/* Test helper for a one-device game, run in the page: plays with the real buttons.
 * bots: one {p: chance of a right answer, pass: chance to pass, wait: ms, typo: chance of a typo} per player */
window.playGame = async (bots, maxRounds = 40) => {
  const w = ms => new Promise(r => setTimeout(r, ms)), S = () => __c11.S(), log = [];
  const right = (c, i) => { const o = c.o[i], lang = S().lang, n = ['de', 'en', 'es', 'fr', 'it', 'pt'].indexOf(lang), first = a => (Array.isArray(a) ? a[n] || a[1] || a[0] : a); return c.type === 'tf' ? !!o[1] : c.type === 'rank' ? i + 1 : c.type === 'num' ? String(o[1]) : c.type === 'choice' ? (x => (x[5] && x[5][lang] ? x[5][lang][0] : x[n ? 2 : 1]))(c.ch.find(x => x[0] === [].concat(o[1])[0])) : first(o[1][0]); };
  const wrong = (c, i) => (c.type === 'tf' ? !c.o[i][1] : c.type === 'rank' ? (i + 3) % 11 + 1 : c.type === 'num' ? '99999' : 'Quatsch');
  while (S().game && !S().game.over && S().game.roundNo <= maxRounds) {
    const g = S().game, r = g.round, c = __c11.BY[r.cardId];
    if (r.done) { log.push(c.id); document.getElementById('hubNext').click(); await w(5); continue; }
    if (r.pending != null) { document.getElementById('vNext').click(); await w(5); continue; }
    const b = bots[r.turn], open = [...document.querySelectorAll('.sl.open')], had = r.log.filter(e => e.p === r.turn && e.t === 'a').length;
    await w(b.wait * (0.6 + Math.random() * 0.8));
    if (had && Math.random() < b.pass) { document.getElementById('hubPass').click(); await w(5); continue; }
    const free = open.filter(e => { if (c.type !== 'rank') return true; return true; }), el = free[Math.floor(Math.random() * free.length)], i = +el.dataset.o;
    el.dispatchEvent(new MouseEvent('click', { bubbles: true })); await w(5);
    if (c.type === 'party') {
      const yes = Math.random() < b.p, n = document.getElementById('ansIn'); if (Math.random() < .7) { n.value = 'Antwort ' + (b.text || '') + log.length; n.dispatchEvent(new Event('input')); }
      if (g.limit) { document.getElementById('tin').requestSubmit(); await w(5); }
      document.querySelector(`.sheet [data-j="${yes ? 1 : 0}"]`).click(); await w(5); continue;
    }
    let v = Math.random() < b.p ? right(c, i) : wrong(c, i);
    if (c.type === 'tf') document.querySelector(`.sheet [data-g="${v ? 1 : 0}"]`).click();
    else if (c.type === 'rank') { const n = document.querySelector(`.sheet [data-g="${v}"]`); (n && !n.disabled ? n : document.querySelector('.sheet [data-g]:not([disabled])')).click(); }
    else {
      if (typeof v === 'string' && v.length > 7 && Math.random() < (b.typo || 0)) v = v.slice(0, 3) + v.slice(4);
      const n = document.getElementById('ansIn'); n.value = v; n.dispatchEvent(new Event('input')); document.getElementById('tin').requestSubmit();
    }
    await w(5);
    if (b.flip && S().game.round.pending != null && !S().game.round.log.at(-1).auto && Math.random() < b.flip) { document.getElementById('vFlip').click(); await w(5); }
  }
  return log;
};
