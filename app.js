{
  /* ================================================================ data & helpers */
  const CARDS = window.CARDS;
  const BY = Object.fromEntries(CARDS.map(c => [c.id, c]));
  const M = window.C11Match;
  const N = 11;
  const SLICE = ['#ff6b6b', '#ffa94d', '#ffd43b', '#c0eb75', '#69db7c', '#38d9a9', '#3bc9db', '#74c0fc', '#91a7ff', '#b197fc', '#f783ac'];
  const PCOL = ['#e8590c', '#1971c2', '#c2255c', '#2b8a3e', '#7048e8', '#e67700', '#0c8599', '#5f3dc4'];

  const flatAns = a => a.flatMap(x => (Array.isArray(x) ? x : [x]));
  const chWords = ch => [ch[1], ch[2], ...(ch[4] || [])];
  const choiceAnswers = (card, keys) => [].concat(keys).flatMap(k => { const ch = card.ch.find(x => x[0] === k); return ch ? chWords(ch) : []; });
  {
    const words = [...(window.CONFUSABLES || [])];
    for (const c of CARDS) {
      if (c.type === 'text') for (const o of c.o) words.push(...flatAns(o[1]));
      if (c.type === 'choice') for (const ch of c.ch) words.push(...chWords(ch));
    }
    M.setDictionary(words);
  }
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const UI = {
    de: {
      tag: 'Das Quizspiel mit elf Antworten auf einem Rad', lang: 'Sprache', players: 'Spieler', player: 'Spieler', names: 'Namen',
      target: 'Gespielt wird bis', points: 'Punkte', start: 'Spiel starten', rules: 'Spielregeln', resume: 'Spiel fortsetzen',
      round: 'Runde', goal: 'Ziel', undo: 'Rückgängig', menu: 'Menü', pass: 'Passen', skip: 'Karte überspringen',
      skipHint: 'Geht nur, solange noch niemand geantwortet hat.', turn: 'ist dran', alone: 'ist als Einzige(r) übrig und darf so lange antworten, bis sie/er passt.',
      pick: 'Tippe ein Feld an oder passe.', tTrue: 'Wahr', tFalse: 'Falsch', submit: 'Antworten', cancel: 'Abbrechen',
      placeholder: 'Antwort eingeben …', numPh: 'Zahl eingeben …', correct: 'Richtig!', wrong: 'Leider falsch', given: 'Antwort', solution: 'Lösung',
      flipToOk: 'Doch richtig werten', flipToBad: 'Doch falsch werten', overridden: 'Von euch geändert', next: 'Weiter',
      roundOver: 'Runde vorbei', nextRound: 'Nächste Runde', answers: 'Antworten dieser Runde', none: 'Niemand hat geantwortet.',
      passed: 'gepasst', out: 'raus', inRound: 'im Spiel', rank: 'Platz', wins: 'gewinnt!', winsTie: 'Gleichstand an der Spitze – es geht weiter, bis einer vorne liegt.',
      rematch: 'Revanche', newGame: 'Neues Spiel', credits: 'Bildnachweise', close: 'Schließen', confirmNew: 'Das laufende Spiel beenden und ein neues starten?',
      yes: 'Ja, neues Spiel', no: 'Nein', tf: 'Wahr oder falsch?', choice: 'Wähle die passende Antwort', rankT: 'Bringe in die richtige Reihenfolge',
      text: 'Freie Antwort', num: 'Zahl', total: 'Gesamt', lost: 'alles verloren', banked: 'gesichert', yours: 'Du bist dran',
      typoNote: 'Groß-/Kleinschreibung egal, kleine Tippfehler werden verziehen.', photo: 'Foto', flagsSrc: 'Flaggen: flagcdn.com (gemeinfrei)',
      photosSrc: 'Fotos: Wikimedia Commons. Lizenzen siehe Links.', leader: 'Spitze', cardsLeft: 'Karten im Stapel', resetDeck: 'Kartenstapel neu mischen',
      deckReset: 'Alle Karten sind wieder im Stapel.', tapHint: 'Antippen, um zu antworten',
      gameSum: 'Spielzusammenfassung', roundsPlayed: 'Runden gespielt', roundPlayed: 'Runde gespielt', historyGap: 'Runden aus der Zeit vor diesem Update fehlen.',
      sEarned: 'erspielt', sLost: 'verloren', sEarnedL: 'Erspielt (inkl. verlorener)', sLostL: 'Verlorene Punkte', sWrong: 'Fehler',
      sPass: 'Gepasst', sAcc: 'Trefferquote', sBest: 'Beste Runde', allMistakes: 'Alle Fehler', noMistakes: 'Keine Fehler – stark!',
      recap: 'Rückblick: alle Runden', passesAct: 'passt', history: 'Spielverlauf',
      allSol: 'Alle gültigen Antworten', typosToo: 'Jede dieser Schreibweisen zählt – kleine Tippfehler darin werden zusätzlich verziehen.'
    },
    en: {
      tag: 'The quiz game with eleven answers on a wheel', lang: 'Language', players: 'Players', player: 'Player', names: 'Names',
      target: 'Play up to', points: 'points', start: 'Start game', rules: 'Rules', resume: 'Resume game',
      round: 'Round', goal: 'Goal', undo: 'Undo', menu: 'Menu', pass: 'Pass', skip: 'Skip card',
      skipHint: 'Only possible before anyone has answered.', turn: 'to play', alone: 'is the last one in and may keep answering until they pass.',
      pick: 'Tap a slice or pass.', tTrue: 'True', tFalse: 'False', submit: 'Answer', cancel: 'Cancel',
      placeholder: 'Type your answer …', numPh: 'Type a number …', correct: 'Correct!', wrong: 'Sorry, wrong', given: 'Answer', solution: 'Solution',
      flipToOk: 'Count as correct', flipToBad: 'Count as wrong', overridden: 'Changed by you', next: 'Continue',
      roundOver: 'Round over', nextRound: 'Next round', answers: 'Answers this round', none: 'Nobody answered.',
      passed: 'passed', out: 'out', inRound: 'in play', rank: 'Place', wins: 'wins!', winsTie: 'Tied at the top – play on until someone leads.',
      rematch: 'Rematch', newGame: 'New game', credits: 'Image credits', close: 'Close', confirmNew: 'End the current game and start a new one?',
      yes: 'Yes, new game', no: 'No', tf: 'True or false?', choice: 'Pick the right answer', rankT: 'Put them in the right order',
      text: 'Free answer', num: 'Number', total: 'Total', lost: 'lost everything', banked: 'banked', yours: 'Your turn',
      typoNote: 'Case doesn’t matter, small typos are forgiven.', photo: 'Photo', flagsSrc: 'Flags: flagcdn.com (public domain)',
      photosSrc: 'Photos: Wikimedia Commons. See links for licences.', leader: 'Leader', cardsLeft: 'cards left in the deck', resetDeck: 'Reshuffle the full deck',
      deckReset: 'All cards are back in the deck.', tapHint: 'Tap to answer',
      gameSum: 'Game summary', roundsPlayed: 'rounds played', roundPlayed: 'round played', historyGap: 'Rounds from before this update are missing.',
      sEarned: 'earned', sLost: 'lost', sEarnedL: 'Earned (incl. lost)', sLostL: 'Points lost', sWrong: 'Mistakes',
      sPass: 'Passes', sAcc: 'Accuracy', sBest: 'Best round', allMistakes: 'All mistakes', noMistakes: 'No mistakes – impressive!',
      recap: 'Recap: every round', passesAct: 'passes', history: 'Game so far',
      allSol: 'All accepted answers', typosToo: 'Each of these spellings counts – small typos in them are forgiven on top.'
    }
  };
  const RULES = {
    de: `<h2>Spielregeln</h2>
      <p>Jede Karte hat eine Frage und <b>11 Antwortfelder</b> auf dem Rad.</p>
      <ol>
        <li>Wer dran ist, wählt <b>ein</b> Feld und beantwortet es – oder <b>passt</b>. Danach ist die nächste Person dran.</li>
        <li><b>Richtig</b>: +1 Punkt für diese Runde. <b>Falsch</b>: alle Punkte dieser Runde sind weg und man ist bis zum Rundenende raus.</li>
        <li><b>Passen</b> sichert die Rundenpunkte, danach darf man in dieser Runde nicht mehr antworten.</li>
        <li>Ist nur noch eine Person übrig, darf sie beliebig viele Felder nacheinander beantworten, bis sie passt oder sich irrt.</li>
        <li>Die Runde endet, wenn alle Felder beantwortet sind oder niemand mehr im Spiel ist. Wer noch drin ist, sichert seine Punkte.</li>
        <li>Wer nach einer Runde das Punkteziel erreicht und vorne liegt, gewinnt.</li>
      </ol>
      <p><b>Kartentypen:</b> Wahr/Falsch und Reihenfolge (Platz 1 bis 11) per Knopf; alles andere – Farben, Länder, Namen, Zahlen – wird frei eingetippt.</p>
      <p><b>Freie Antworten</b>: Groß-/Kleinschreibung egal, Umlaute dürfen als ae/oe/ue geschrieben werden, Tippfehler werden verziehen (ab 6 Buchstaben bis zu 2, bei 4–5 Buchstaben einer, kürzere Antworten müssen stimmen). Deutsche und englische Namen sowie gängige Synonyme zählen.</p>
      <p><b>Entscheidung ändern</b>: Seid ihr euch einig, dass die Wertung unfair ist, dreht „Doch richtig/falsch werten“ sie um – direkt nach der Antwort oder am Rundenende in der Übersicht. <b>Rückgängig</b> nimmt die letzte Aktion zurück.</p>
      <p><b>Karte überspringen</b> geht, solange in der Runde noch niemand geantwortet hat.</p>`,
    en: `<h2>Rules</h2>
      <p>Every card has a question and <b>11 answer slices</b> on the wheel.</p>
      <ol>
        <li>On your turn, pick <b>one</b> slice and answer it – or <b>pass</b>. Then it is the next person’s turn.</li>
        <li><b>Correct</b>: +1 point for this round. <b>Wrong</b>: you lose all points of this round and are out until the round ends.</li>
        <li><b>Passing</b> banks your round points; you can’t answer again this round.</li>
        <li>When only one person is left, they may answer as many slices in a row as they like, until they pass or get one wrong.</li>
        <li>The round ends when all slices are answered or nobody is left in. Everyone still in banks their points.</li>
        <li>Whoever has reached the target after a round and is in the lead wins.</li>
      </ol>
      <p><b>Card types:</b> true/false and ranking (place 1 to 11) use buttons; everything else – colours, countries, names, numbers – is typed freely.</p>
      <p><b>Free answers</b>: case doesn’t matter, accents are optional, typos are forgiven (up to 2 for 6+ letters, 1 for 4–5 letters, shorter answers must be exact). German and English names and common synonyms count.</p>
      <p><b>Override</b>: if you agree a call was unfair, “Count as correct/wrong” flips it – right after the answer or in the summary at the end of the round. <b>Undo</b> takes back the last action.</p>
      <p><b>Skip card</b> works as long as nobody has answered yet this round.</p>`
  };

  /* ================================================================ state */
  const KEY = 'clever11.state.v1', SEEN = 'clever11.seen.v1';
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const navLang = (navigator.language || 'de').toLowerCase().startsWith('de') ? 'de' : 'en';
  let S = store.get(KEY);
  if (!S || !S.setup) S = { lang: navLang, setup: { n: 2, names: ['', ''], target: 30 }, game: null };
  if (S.game && S.game.round && !BY[S.game.round.cardId]) S.game = null; // card removed in an update
  let modal = null;           // transient: {type, ...}
  const save = () => store.set(KEY, S);

  const t = k => UI[S.lang][k];
  const tx = v => (v == null ? '' : Array.isArray(v) ? (S.lang === 'de' ? v[0] : (v[1] ?? v[0])) : String(v));
  const pname = i => S.game.players[i].name;

  /* ================================================================ card logic */
  function labelText(o) {
    const l = o[0];
    if (l && typeof l === 'object' && !Array.isArray(l)) return l.name ? tx(l.name) : '';
    return tx(l);
  }
  const labelImg = o => (o[0] && typeof o[0] === 'object' && !Array.isArray(o[0]) ? o[0] : null);
  const chLabel = (card, key) => { const c = card.ch.find(x => x[0] === key); return c ? (S.lang === 'de' ? c[1] : c[2]) : key; };

  function solution(card, i) {
    const o = card.o[i];
    switch (card.type) {
      case 'tf': return o[1] ? t('tTrue') : t('tFalse');
      case 'choice': return [].concat(o[1]).map(k => chLabel(card, k)).join(' / ');
      case 'rank': return `${t('rank')} ${i + 1}`;
      case 'num': return String(o[1]);
      case 'text': { const a = o[1][0]; return Array.isArray(a) ? tx(a) : a; }
    }
  }
  const info = (card, i) => (card.type === 'rank' ? tx(card.o[i][1]) : tx(card.o[i][2]));
  function givenText(card, g) {
    if (card.type === 'tf') return g ? t('tTrue') : t('tFalse');
    if (card.type === 'rank') return `${t('rank')} ${g}`;
    return String(g);
  }
  function judge(card, i, g) {
    const o = card.o[i];
    switch (card.type) {
      case 'tf': return g === !!o[1];
      case 'choice': return M.check(g, choiceAnswers(card, o[1])).ok;
      case 'rank': return Number(g) === i + 1;
      case 'num': { const n = parseInt(String(g).replace(/[^\d-]/g, ''), 10); return n === o[1]; }
      case 'text': return M.check(g, flatAns(o[1])).ok;
    }
    return false;
  }

  /* ================================================================ game logic */
  /* replays a round's log: points, status, and stats (correct, wrong, points lost, passes) per player */
  function analyze(log, n) {
    const z = () => Array(n).fill(0);
    const pts = z(), right = z(), wrong = z(), lost = z(), passes = z(), st = Array(n).fill('in'), ans = {}, lostAt = {};
    log.forEach((e, idx) => {
      if (e.t === 'a') {
        ans[e.i] = e;
        if (st[e.p] !== 'in') { e.void = true; return; }
        e.void = false;
        if (okOf(e)) { pts[e.p]++; right[e.p]++; }
        else { lost[e.p] += pts[e.p]; lostAt[idx] = pts[e.p]; pts[e.p] = 0; wrong[e.p]++; st[e.p] = 'out'; }
      } else if (e.t === 'p' && st[e.p] === 'in') { st[e.p] = 'passed'; passes[e.p]++; }
    });
    const banked = pts.map((x, p) => (st[p] === 'out' ? 0 : x));
    const open = N - Object.keys(ans).length;
    return { pts, st, ans, banked, open, over: open === 0 || !st.includes('in'), right, wrong, lost, passes, lostAt };
  }
  function derive(r) { return analyze(r.log, S.game.players.length); }
  const okOf = e => (e.ov ? !e.auto : e.auto);

  function seenList() { return store.get(SEEN) || []; }
  function drawCard(avoid) {
    let seen = seenList().filter(id => BY[id]);
    let pool = CARDS.filter(c => !seen.includes(c.id) && c.id !== avoid);
    if (!pool.length) { seen = []; pool = CARDS.filter(c => c.id !== avoid); }
    const c = pool[Math.floor(Math.random() * pool.length)];
    seen.push(c.id); store.set(SEEN, seen);
    return c;
  }
  function newRound() {
    const g = S.game;
    const prev = g.round ? g.round.cardId : null;
    g.roundNo = (g.roundNo || 0) + 1;
    g.starter = g.round ? (g.starter + 1) % g.players.length : g.starter;
    const c = drawCard(prev);
    g.round = { cardId: c.id, pos: shuffle([...Array(N).keys()]), log: [], turn: g.starter, base: g.players.map(p => p.score), done: false, pending: null };
  }
  function startGame(names) {
    S.game = { players: names.map(name => ({ name, score: 0 })), target: S.setup.target, roundNo: 0, starter: Math.floor(Math.random() * names.length), round: null, over: false };
    newRound();
    save(); render();
  }
  function nextIn(st, from) {
    const n = st.length;
    for (let k = 1; k <= n; k++) { const q = (from + k) % n; if (st[q] === 'in') return q; }
    return -1;
  }
  function advance(from) {
    const r = S.game.round, d = derive(r);
    if (d.over) { r.done = true; r.turn = -1; }
    else r.turn = nextIn(d.st, from);
  }
  function doAnswer(i, g) {
    const r = S.game.round, card = BY[r.cardId];
    r.log.push({ t: 'a', p: r.turn, i, g, auto: judge(card, i, g), ov: false, turn: r.turn });
    r.pending = r.log.length - 1;
    modal = { type: 'verdict' };
    save(); render();
  }
  function closeVerdict() {
    const r = S.game.round;
    if (r.pending == null) { modal = null; render(); return; }
    const e = r.log[r.pending];
    r.pending = null; modal = null;
    advance(e.p);
    save(); render();
    if (r.done) setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  function doPass() {
    const r = S.game.round;
    r.log.push({ t: 'p', p: r.turn, turn: r.turn });
    advance(r.turn);
    save(); render();
  }
  function undo() {
    const r = S.game && S.game.round;
    if (!r || !r.log.length) return;
    const e = r.log.pop();
    r.turn = e.turn; r.done = false; r.pending = null; modal = null;
    derive(r);
    save(); render();
  }
  function skipCard() {
    const r = S.game.round;
    if (r.log.length) return;
    const c = drawCard(r.cardId);
    r.cardId = c.id; r.pos = shuffle([...Array(N).keys()]);
    save(); render();
  }
  function finishRound() {
    const g = S.game, r = g.round, d = derive(r);
    g.players.forEach((p, i) => { p.score = r.base[i] + d.banked[i]; });
    (g.history = g.history || []).push({ no: g.roundNo, cardId: r.cardId, log: JSON.parse(JSON.stringify(r.log)) });
    const top = Math.max(...g.players.map(p => p.score));
    const leaders = g.players.map((p, i) => i).filter(i => g.players[i].score === top);
    if (top >= g.target && leaders.length === 1) { g.over = true; g.winner = leaders[0]; save(); render(); return; }
    g.tieNote = top >= g.target && leaders.length > 1;
    newRound(); save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ================================================================ rendering */
  const app = document.getElementById('app');
  const meta = document.getElementById('meta');
  const ov = document.getElementById('modal');

  function render() {
    document.documentElement.lang = S.lang;
    document.getElementById('bLang').textContent = S.lang === 'de' ? 'EN' : 'DE';
    document.getElementById('bLang').setAttribute('aria-label', S.lang === 'de' ? 'Switch to English' : 'Auf Deutsch umschalten');
    document.getElementById('bMenu').textContent = t('menu');
    const bU = document.getElementById('bUndo');
    bU.textContent = t('undo');
    const g = S.game;
    bU.hidden = !(g && !g.over);
    bU.disabled = !(g && g.round && g.round.log.length);
    if (!g) { meta.textContent = ''; renderSetup(); }
    else if (g.over) { meta.textContent = ''; renderWinner(); }
    else renderGame();
    renderModal();
  }

  function renderSetup() {
    const s = S.setup;
    while (s.names.length < s.n) s.names.push('');
    const left = CARDS.length - seenList().filter(id => BY[id]).length;
    app.innerHTML = `
      <section class="setup">
        <div class="hero">
          ${heroWheel()}
          <div class="herotext"><h2>Clever<span>11</span></h2><p>${esc(t('tag'))}</p></div>
        </div>
        <form class="panel" id="setupForm">
          <div class="row"><span class="lbl">${t('lang')}</span>
            <div class="seg" role="group">
              <button type="button" data-lang="de" aria-pressed="${S.lang === 'de'}">Deutsch</button>
              <button type="button" data-lang="en" aria-pressed="${S.lang === 'en'}">English</button>
            </div></div>
          <div class="row"><span class="lbl">${t('players')}</span>
            <div class="stepper"><button type="button" id="pMinus" aria-label="−">−</button><output id="pN">${s.n}</output><button type="button" id="pPlus" aria-label="+">+</button></div></div>
          <div class="names">${Array.from({ length: s.n }, (_, i) => `
            <label class="name"><span class="dot" style="background:${PCOL[i]}"></span>
              <input data-i="${i}" maxlength="18" value="${esc(s.names[i] || '')}" placeholder="${t('player')} ${i + 1}" autocomplete="off"></label>`).join('')}
          </div>
          <div class="row"><span class="lbl">${t('target')}</span>
            <div class="chips">${[10, 15, 20, 30, 50].map(v => `<button type="button" class="chip" data-target="${v}" aria-pressed="${s.target === v}">${v}</button>`).join('')}
              <input type="number" id="tCustom" min="3" max="500" value="${s.target}" aria-label="${t('target')}"> <span>${t('points')}</span></div></div>
          <button class="go" type="submit">${t('start')}</button>
          <div class="sub"><button type="button" class="link" data-open="rules">${t('rules')}</button>
            <span>${CARDS.length - left}/${CARDS.length} · ${left} ${t('cardsLeft')}</span>
            <button type="button" class="link" id="resetDeck">${t('resetDeck')}</button></div>
        </form>
      </section>`;
    app.querySelectorAll('[data-lang]').forEach(b => b.onclick = () => { S.lang = b.dataset.lang; save(); render(); });
    app.querySelector('#pMinus').onclick = () => { if (s.n > 2) { s.n--; s.names.length = s.n; save(); render(); } };
    app.querySelector('#pPlus').onclick = () => { if (s.n < 8) { s.n++; save(); render(); } };
    app.querySelectorAll('.names input').forEach(inp => inp.oninput = () => { s.names[+inp.dataset.i] = inp.value; save(); });
    app.querySelectorAll('[data-target]').forEach(b => b.onclick = () => { s.target = +b.dataset.target; save(); render(); });
    app.querySelector('#tCustom').onchange = e => { const v = Math.max(3, Math.min(500, parseInt(e.target.value, 10) || 30)); s.target = v; save(); render(); };
    app.querySelector('#resetDeck').onclick = () => { store.set(SEEN, []); render(); toast(t('deckReset')); };
    app.querySelector('#setupForm').onsubmit = e => {
      e.preventDefault();
      const names = Array.from({ length: s.n }, (_, i) => (s.names[i] || '').trim() || `${t('player')} ${i + 1}`);
      startGame(names);
    };
  }

  function heroWheel() {
    const paths = SLICE.map((c, k) => `<path d="${slicePath(k, 98, 34)}" fill="${c}"/>`).join('');
    return `<svg class="mini" viewBox="-100 -100 200 200" aria-hidden="true">${paths}<circle r="31" fill="var(--hub)"/><text y="9" text-anchor="middle" class="minitxt">11</text></svg>`;
  }
  function slicePath(k, R, r) {
    const a0 = (-90 + k * 360 / N) * Math.PI / 180, a1 = (-90 + (k + 1) * 360 / N) * Math.PI / 180;
    const p = (rad, a) => `${(rad * Math.cos(a)).toFixed(2)} ${(rad * Math.sin(a)).toFixed(2)}`;
    return `M${p(r, a0)} L${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)} Z`;
  }

  function renderGame() {
    const g = S.game, r = g.round, card = BY[r.cardId], d = derive(r);
    meta.innerHTML = `${t('round')} ${g.roundNo} · ${t('goal')} ${g.target}`;
    const typeLabel = { tf: t('tf'), choice: t('text'), rank: t('rankT'), text: t('text'), num: t('num') }[card.type];
    const alone = !r.done && d.st.filter(x => x === 'in').length === 1 && g.players.length > 1;

    const chips = g.players.map((p, i) => {
      const shown = r.base[i] + (r.done || d.st[i] === 'passed' ? d.banked[i] : 0);
      const st = d.st[i];
      const cls = [r.turn === i && !r.done ? 'now' : '', st].join(' ');
      const badge = r.done ? '' : st === 'passed' ? t('passed') : st === 'out' ? t('out') : (r.turn === i ? t('turn') : '');
      const pct = Math.min(100, Math.round(shown / g.target * 100));
      return `<li class="pl ${cls}" style="--pc:${PCOL[i]}">
        <span class="pn">${esc(p.name)}</span>
        <span class="ps">${shown}${d.pts[i] && st !== 'passed' && !r.done ? `<em>+${d.pts[i]}</em>` : ''}</span>
        <span class="pb">${esc(badge)}</span>
        <span class="bar"><i style="width:${pct}%"></i></span></li>`;
    }).join('');

    const slices = r.pos.map((oi, k) => {
      const e = d.ans[oi];
      const cls = e ? (e.void ? 'void' : okOf(e) ? 'ok' : 'bad') : r.done ? 'rev' : 'open';
      const clickable = !r.done && !e;
      return `<path d="${slicePath(k, 99, 33)}" fill="${SLICE[k]}" class="sl ${cls}" data-o="${oi}" ${clickable ? `tabindex="0" role="button" aria-label="${esc(labelText(card.o[oi]) || (t('player') + ' ' + (k + 1)))}"` : 'aria-hidden="true"'}/>`;
    }).join('');

    const labels = r.pos.map((oi, k) => {
      const o = card.o[oi], e = d.ans[oi], img = labelImg(o);
      const a = (-90 + (k + 0.5) * 360 / N) * Math.PI / 180;
      const x = 50 + 33.2 * Math.cos(a), y = 50 + 33.2 * Math.sin(a);
      const txt = labelText(o);
      const showSol = !!e || r.done;
      const mark = e ? (e.void ? '' : okOf(e) ? '<b class="mk ok">✓</b>' : '<b class="mk bad">✗</b>') : '';
      const who = e ? `<i class="who" style="background:${PCOL[e.p]}" title="${esc(pname(e.p))}"></i>` : '';
      let body;
      if (img) body = `<img src="${esc(img.img)}" alt="" class="${img.img.includes('flag-') ? 'flag' : 'photo'}" draggable="false">`;
      else body = `<span class="lt" style="font-size:${fit(txt)}em">${esc(txt)}</span>`;
      const sol = showSol ? `<span class="sol">${solHtml(card, oi)}</span>` : '';
      return `<div class="lab ${showSol ? 'has' : ''}" style="left:${x}%;top:${y}%">${who}${mark}${body}${sol}</div>`;
    }).join('');

    let hub;
    if (r.done) hub = `<div class="hub"><strong>${t('roundOver')}</strong><button class="hubbtn" id="hubNext">${t('nextRound')}</button></div>`;
    else hub = `<div class="hub" style="--pc:${PCOL[r.turn]}"><span class="hn">${esc(pname(r.turn))}</span>
        <span class="hp">+${d.pts[r.turn]}</span><button class="hubbtn" id="hubPass">${t('pass')}</button></div>`;

    let status = '';
    if (!r.done) status = alone ? `<b>${esc(pname(r.turn))}</b> ${esc(t('alone'))}` : `<b>${esc(pname(r.turn))}</b> ${esc(t('turn'))}. ${esc(t('pick'))}`;
    if (g.tieNote && !r.log.length) status = esc(t('winsTie')) + '<br>' + status;

    app.innerHTML = `
      <section class="game">
        <ul class="players">${chips}</ul>
        <div class="qcard">
          <p class="qtype">${esc(typeLabel)}</p>
          <h2 class="q">${esc(tx(card.q))}</h2>
          ${card.hint ? `<p class="hint">${esc(tx(card.hint))}</p>` : ''}
          ${!r.log.length && !r.done ? `<button class="skip" id="bSkip" title="${esc(t('skipHint'))}">${t('skip')}</button>` : ''}
        </div>
        <div class="wheelwrap"><div class="wheel" id="wheel">
          <svg viewBox="-100 -100 200 200" class="wsvg">${slices}<circle r="33" class="hubbg"/></svg>
          ${labels}${hub}
        </div></div>
        <p class="status" aria-live="polite">${status}</p>
        ${r.done ? summaryHtml(card, d) : ''}
      </section>`;
    sizeWheel();
    app.querySelectorAll('.sl.open').forEach(pth => {
      const open = () => { modal = { type: 'answer', i: +pth.dataset.o }; renderModal(); };
      pth.addEventListener('click', open);
      pth.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); open(); } });
    });
    app.querySelector('#hubPass')?.addEventListener('click', doPass);
    app.querySelector('#hubNext')?.addEventListener('click', finishRound);
    app.querySelector('#sumNext')?.addEventListener('click', finishRound);
    app.querySelector('#bSkip')?.addEventListener('click', skipCard);
    app.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => { const e = r.log[+b.dataset.flip]; e.ov = !e.ov; save(); render(); });
  }
  function fit(s) { const n = s.length; return n > 34 ? 0.72 : n > 24 ? 0.8 : n > 15 ? 0.9 : 1; }
  function solHtml(card, i) {
    if (card.type === 'choice' && card.ch[0][3]) {
      return [].concat(card.o[i][1]).map(k => { const c = card.ch.find(x => x[0] === k); return `<i class="sw" style="background:${c[3]}"></i>${esc(S.lang === 'de' ? c[1] : c[2])}`; }).join(' ');
    }
    const s = card.type === 'rank' ? `#${i + 1}` : solution(card, i);
    const inf = card.type === 'rank' ? ` · ${tx(card.o[i][1])}` : '';
    return esc(s + inf);
  }
  function sizeWheel() {
    const w = document.getElementById('wheel');
    if (!w) return;
    const set = () => w.style.setProperty('--w', w.clientWidth + 'px');
    set();
    if (!sizeWheel.ro) { sizeWheel.ro = new ResizeObserver(() => { const el = document.getElementById('wheel'); if (el) el.style.setProperty('--w', el.clientWidth + 'px'); }); }
    sizeWheel.ro.disconnect(); sizeWheel.ro.observe(w);
  }

  function summaryHtml(card, d) {
    const g = S.game, r = g.round;
    const rows = g.players.map((p, i) => {
      const st = d.st[i];
      const what = st === 'out' ? `0 · ${t('lost')}` : `+${d.banked[i]}${st === 'passed' ? ' · ' + t('passed') : ''}`;
      return `<li style="--pc:${PCOL[i]}"><span class="dot"></span><b>${esc(p.name)}</b><span>${what}</span><span class="tot">${t('total')}: ${r.base[i] + d.banked[i]}</span></li>`;
    }).join('');
    const ans = r.log.map((e, idx) => {
      if (e.t !== 'a') return '';
      const ok = okOf(e);
      return `<li class="${e.void ? 'void' : ok ? 'ok' : 'bad'}">
        <span class="dot" style="background:${PCOL[e.p]}"></span>
        <span class="aw"><b>${esc(pname(e.p))}</b> – ${esc(labelText(card.o[e.i]) || '#' + (r.pos.indexOf(e.i) + 1))}<br>
        <small>${t('given')}: ${esc(givenText(card, e.g))} · ${t('solution')}: ${esc(solution(card, e.i))}${e.ov ? ' · ' + t('overridden') : ''}</small></span>
        ${e.void ? '' : `<button class="flip" data-flip="${idx}">${ok ? t('flipToBad') : t('flipToOk')}</button>`}</li>`;
    }).join('');
    return `<section class="summary" id="summary">
      <h3>${t('roundOver')}</h3>
      <ul class="sumrows">${rows}</ul>
      <h4>${t('answers')}</h4>
      ${ans ? `<ul class="anslist">${ans}</ul>` : `<p>${t('none')}</p>`}
      <h4>${t('allSol')}</h4>
      ${card.type === 'text' || card.type === 'choice' ? `<p class="note">${t('typosToo')}</p>` : ''}
      <ul class="sollist">${card.o.map((o, i) => solRow(card, i)).join('')}</ul>
      <button class="go" id="sumNext">${t('nextRound')}</button>
    </section>`;
  }

  /* every answer that counts for option i (exact spellings; typos are accepted on top) */
  function acceptedList(card, i) {
    const o = card.o[i];
    if (card.type === 'text') {
      let list = flatAns(o[1]);
      if (Array.isArray(o[1][0]) && S.lang === 'en') list = [o[1][0][1], o[1][0][0], ...list.slice(2)];
      const seen = new Set();
      return list.filter(a => { const k = a.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    }
    if (card.type === 'choice') {
      const seen = new Set();
      return [].concat(o[1]).flatMap(k => { const ch = card.ch.find(x => x[0] === k); return S.lang === 'de' ? chWords(ch) : [ch[2], ch[1], ...(ch[4] || [])]; })
        .filter(a => { const k = a.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
    }
    return [solution(card, i)];
  }
  function solRow(card, i) {
    const o = card.o[i], img = labelImg(o), txt = labelText(o), inf = info(card, i);
    const thumb = img ? `<img src="${esc(img.img)}" alt="" class="${img.img.includes('flag-') ? 'flag' : 'photo'}">` : '';
    const acc = acceptedList(card, i).map(a => `<span class="acc">${esc(a)}</span>`).join('');
    return `<li><span class="so">${thumb}${txt ? `<b>${esc(txt)}</b>` : ''}</span>
      <span class="sa">${acc}${inf ? `<small>${esc(inf)}</small>` : ''}</span></li>`;
  }

  function renderWinner() {
    const g = S.game;
    const ranked = g.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score);
    app.innerHTML = `<section class="winner">
      ${heroWheel()}
      <h2><span style="color:${PCOL[g.winner]}">${esc(g.players[g.winner].name)}</span> ${t('wins')}</h2>
      <ol class="final">${ranked.map(p => `<li style="--pc:${PCOL[p.i]}"><span class="dot"></span><b>${esc(p.name)}</b><span>${p.score} ${t('points')}</span></li>`).join('')}</ol>
      <div class="btns"><button class="go" id="bRematch">${t('rematch')}</button><button class="ghost" id="bNew">${t('newGame')}</button></div>
      <section class="summary gsum">${gameSummaryHtml(g)}</section>
    </section>`;
    app.querySelector('#bRematch').onclick = () => startGame(g.players.map(p => p.name));
    app.querySelector('#bNew').onclick = () => { S.game = null; save(); render(); };
  }

  /* ================================================================ game summary */
  function optLabelHtml(card, i) {
    const o = card.o[i], img = labelImg(o), txt = labelText(o);
    return (img ? `<img src="${esc(img.img)}" alt="" class="mini-${img.img.includes('flag-') ? 'flag' : 'photo'}">` : '') + (txt ? esc(txt) : '');
  }
  function gameSummaryHtml(g) {
    const n = g.players.length;
    const H = (g.history || []).filter(h => BY[h.cardId]);
    const tot = g.players.map(() => ({ right: 0, wrong: 0, lost: 0, passes: 0, best: 0, bestNo: 0 }));
    const mistakes = [];
    const rounds = H.map(h => {
      const card = BY[h.cardId], a = analyze(h.log, n);
      tot.forEach((s, p) => {
        s.right += a.right[p]; s.wrong += a.wrong[p]; s.lost += a.lost[p]; s.passes += a.passes[p];
        if (a.banked[p] > s.best) { s.best = a.banked[p]; s.bestNo = h.no; }
      });
      h.log.forEach((e, idx) => { if (e.t === 'a' && !e.void && !okOf(e)) mistakes.push({ h, card, e, lost: a.lostAt[idx] || 0 }); });
      return { h, card, a };
    });
    const finished = g.over ? g.roundNo : g.roundNo - 1;
    const order = g.players.map((p, i) => i).sort((a, b) => g.players[b].score - g.players[a].score);

    const cards = order.map(p => {
      const s = tot[p], tries = s.right + s.wrong;
      const pct = tries ? Math.round(s.right / tries * 100) : 0;
      return `<article class="pst" style="--pc:${PCOL[p]}">
        <h4><span class="dot"></span>${esc(g.players[p].name)}</h4>
        <p class="pbig">${g.players[p].score} <small>${t('points')}</small></p>
        <p class="calc">${s.right} ${t('sEarned')} − ${s.lost} ${t('sLost')}</p>
        <dl class="tiles">
          <div><dt>${t('sEarnedL')}</dt><dd>${s.right}</dd></div>
          <div><dt>${t('sLostL')}</dt><dd class="neg">−${s.lost}</dd></div>
          <div><dt>${t('sWrong')}</dt><dd>${s.wrong}</dd></div>
          <div><dt>${t('sPass')}</dt><dd>${s.passes}</dd></div>
          <div><dt>${t('sAcc')}</dt><dd>${tries ? pct + ' %' : '–'}</dd></div>
          <div><dt>${t('sBest')}</dt><dd>${s.best ? `+${s.best} <small>(${t('round')} ${s.bestNo})</small>` : '–'}</dd></div>
        </dl></article>`;
    }).join('');

    const mist = mistakes.map(({ h, card, e, lost }) => `<li style="--pc:${PCOL[e.p]}">
        <span class="dot"></span>
        <span><small>${t('round')} ${h.no} · ${esc(tx(card.q))}</small><br>
        <b>${esc(pname(e.p))}</b> – ${optLabelHtml(card, e.i)}: „${esc(givenText(card, e.g))}“ · ${t('solution')}: <b>${esc(solution(card, e.i))}</b>
        ${lost ? `<em class="neg">−${lost}</em>` : ''}${e.ov ? ` <small>(${t('overridden')})</small>` : ''}</span></li>`).join('');

    const recap = rounds.map(({ h, card, a }) => {
      const res = g.players.map((p, i) => {
        const st = a.st[i];
        const v = st === 'out' ? `✗ ${a.lost[i] ? '−' + a.lost[i] : '0'}` : `+${a.banked[i]}`;
        return `<span class="rc ${st}" style="--pc:${PCOL[i]}">${esc(p.name)} ${v}</span>`;
      }).join('');
      const ev = h.log.map(e => {
        if (e.t === 'p') return `<li class="pass"><span class="dot" style="background:${PCOL[e.p]}"></span><span><b>${esc(pname(e.p))}</b> ${t('passesAct')}</span></li>`;
        const ok = okOf(e);
        return `<li class="${e.void ? 'void' : ok ? 'ok' : 'bad'}"><span class="dot" style="background:${PCOL[e.p]}"></span>
          <span><b>${esc(pname(e.p))}</b> – ${optLabelHtml(card, e.i)}: „${esc(givenText(card, e.g))}“ ${e.void ? '' : ok ? '✓' : `✗ · ${esc(solution(card, e.i))}`}${e.ov ? ` <small>(${t('overridden')})</small>` : ''}</span></li>`;
      }).join('');
      return `<details><summary><b>${t('round')} ${h.no}</b> · ${esc(tx(card.q))}<span class="rcs">${res}</span></summary>
        ${ev ? `<ul class="anslist">${ev}</ul>` : `<p>${t('none')}</p>`}</details>`;
    }).join('');

    return `<h3>${t('gameSum')}</h3>
      <p class="note">${finished} ${finished === 1 ? t('roundPlayed') : t('roundsPlayed')}${H.length < finished ? ` · ${t('historyGap')}` : ''}</p>
      <div class="pstats">${cards}</div>
      <h4>${t('allMistakes')} (${mistakes.length})</h4>
      ${mist ? `<ul class="mist">${mist}</ul>` : `<p>${t('noMistakes')}</p>`}
      <h4>${t('recap')}</h4>
      ${recap ? `<div class="recap">${recap}</div>` : `<p>${t('none')}</p>`}`;
  }

  /* ================================================================ modals */
  function renderModal() {
    const g = S.game;
    if (g && g.round && g.round.pending != null && !g.over) modal = { type: 'verdict' };
    if (!modal) { ov.hidden = true; ov.querySelector('.sheet').innerHTML = ''; document.body.classList.remove('locked'); return; }
    const sheet = ov.querySelector('.sheet');
    ov.hidden = false; document.body.classList.add('locked');
    if (modal.type === 'answer') answerModal(sheet);
    else if (modal.type === 'verdict') verdictModal(sheet);
    else if (modal.type === 'rules') { sheet.innerHTML = `<div class="rules">${RULES[S.lang]}</div><button class="go" data-close>${t('close')}</button>`; }
    else if (modal.type === 'credits') creditsModal(sheet);
    else if (modal.type === 'history') sheet.innerHTML = `<div class="gsum">${gameSummaryHtml(S.game)}</div><button class="go" data-close>${t('close')}</button>`;
    else if (modal.type === 'menu') menuModal(sheet);
    else if (modal.type === 'confirmNew') {
      sheet.innerHTML = `<p class="big">${t('confirmNew')}</p><div class="btns"><button class="go" id="yesNew">${t('yes')}</button><button class="ghost" data-close>${t('no')}</button></div>`;
      sheet.querySelector('#yesNew').onclick = () => { S.game = null; modal = null; save(); render(); };
    }
    sheet.querySelectorAll('[data-close]').forEach(b => b.onclick = () => { modal = null; renderModal(); });
    sheet.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { modal = { type: b.dataset.open }; renderModal(); });
  }

  function optionHead(card, i) {
    const o = card.o[i], img = labelImg(o), cr = img && img.credit && window.CREDITS && window.CREDITS[img.credit];
    const txt = labelText(o);
    let h = `<p class="mq">${esc(tx(card.q))}${card.hint ? ` <span>(${esc(tx(card.hint))})</span>` : ''}</p>`;
    if (img) h += `<figure class="big ${img.img.includes('flag-') ? 'flag' : ''}"><img src="${esc(img.img)}" alt="">${cr ? `<figcaption>${t('photo')}: ${esc(cr.artist)} · ${esc(cr.license)}</figcaption>` : ''}</figure>`;
    if (txt && !(img && card.type === 'text' && !modal.reveal)) h += `<h3 class="opt">${esc(txt)}</h3>`;
    return h;
  }

  function answerModal(sheet) {
    const g = S.game, r = g.round, card = BY[r.cardId], i = modal.i, d = derive(r);
    let input = '';
    if (card.type === 'tf') input = `<div class="tfb"><button class="tt" data-g="1">${t('tTrue')}</button><button class="tff" data-g="0">${t('tFalse')}</button></div>`;
    else if (card.type === 'rank') {
      const taken = new Set(Object.values(d.ans).map(e => e.i + 1));
      input = `<div class="rkb">${Array.from({ length: N }, (_, k) => k + 1).map(n => `<button data-g="${n}" ${taken.has(n) ? 'disabled' : ''}>${n}</button>`).join('')}</div>`;
    } else {
      const num = card.type === 'num';
      input = `<form class="tin" id="tin"><input id="ansIn" ${num ? 'inputmode="numeric" pattern="-?[0-9]*"' : ''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${num ? t('numPh') : t('placeholder')}">
        <button class="go" type="submit">${t('submit')}</button></form>${num ? '' : `<p class="note">${t('typoNote')}</p>`}`;
    }
    sheet.innerHTML = `<p class="who2" style="--pc:${PCOL[r.turn]}">${esc(pname(r.turn))} · ${t('yours')}</p>${optionHead(card, i)}${input}
      <button class="ghost" data-close>${t('cancel')}</button>`;
    sheet.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
      let v = b.dataset.g;
      if (card.type === 'tf') v = v === '1';
      else if (card.type === 'rank') v = +v;
      doAnswer(i, v);
    });
    const f = sheet.querySelector('#tin');
    if (f) {
      const inp = sheet.querySelector('#ansIn');
      setTimeout(() => inp.focus(), 30);
      f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) { inp.focus(); return; } doAnswer(i, v); };
    }
  }

  function verdictModal(sheet) {
    const r = S.game.round, card = BY[r.cardId], e = r.log[r.pending];
    const ok = okOf(e), inf = info(card, e.i);
    modal.reveal = true;
    sheet.innerHTML = `<div class="verdict ${ok ? 'ok' : 'bad'}">
        <p class="vbig">${ok ? '✓ ' + t('correct') : '✗ ' + t('wrong')}</p>
        <p class="who2" style="--pc:${PCOL[e.p]}">${esc(pname(e.p))}</p>
      </div>
      ${optionHead(card, e.i)}
      <dl class="vd"><dt>${t('given')}</dt><dd>${esc(givenText(card, e.g))}</dd>
        <dt>${t('solution')}</dt><dd><b>${esc(solution(card, e.i))}</b>${inf ? `<br><small>${esc(inf)}</small>` : ''}</dd></dl>
      ${e.ov ? `<p class="note">${t('overridden')}</p>` : ''}
      <div class="btns"><button class="go" id="vNext">${t('next')}</button><button class="ghost" id="vFlip">${ok ? t('flipToBad') : t('flipToOk')}</button></div>`;
    sheet.querySelector('#vNext').onclick = closeVerdict;
    sheet.querySelector('#vFlip').onclick = () => { e.ov = !e.ov; save(); render(); };
    setTimeout(() => sheet.querySelector('#vNext')?.focus(), 30);
  }

  function menuModal(sheet) {
    const g = S.game;
    sheet.innerHTML = `<h2>Clever11</h2><div class="menu">
      ${g && g.history && g.history.length ? `<button class="ghost" data-open="history">${t('history')}</button>` : ''}
      <button class="ghost" data-open="rules">${t('rules')}</button>
      <button class="ghost" data-open="credits">${t('credits')}</button>
      ${g ? `<button class="ghost" data-open="confirmNew">${t('newGame')}</button>` : ''}
      <button class="go" data-close>${t('close')}</button></div>`;
  }

  function creditsModal(sheet) {
    const C = window.CREDITS || {};
    const names = {};
    for (const c of CARDS) for (const o of c.o) { const im = labelImg(o); if (im && im.credit) names[im.credit] = tx(im.name); }
    sheet.innerHTML = `<h2>${t('credits')}</h2><p>${t('flagsSrc')}<br>${t('photosSrc')}</p>
      <ul class="cred">${Object.keys(names).map(k => C[k] ? `<li><b>${esc(names[k])}</b> – ${esc(C[k].artist)}, ${esc(C[k].license)} · <a href="${esc(C[k].page)}" target="_blank" rel="noopener">Commons</a></li>` : '').join('')}</ul>
      <button class="go" data-close>${t('close')}</button>`;
  }

  function toast(msg) {
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el); setTimeout(() => el.remove(), 2200);
  }

  /* ================================================================ wiring */
  document.getElementById('bLang').onclick = () => { S.lang = S.lang === 'de' ? 'en' : 'de'; save(); render(); };
  document.getElementById('bMenu').onclick = () => { modal = { type: 'menu' }; renderModal(); };
  document.getElementById('bUndo').onclick = undo;
  ov.addEventListener('click', e => {
    if (e.target !== ov) return;
    if (modal && modal.type === 'verdict') return; // must be confirmed with Continue
    modal = null; renderModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && modal.type !== 'verdict') { modal = null; renderModal(); }
  });
  render();
  window.__c11 = { S: () => S, judge, derive, BY };
}
