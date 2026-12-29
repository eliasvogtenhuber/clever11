{
  /* ================================================================ data & helpers */
  const ROOT = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, '') : ''; // folder of the app, also for the page in /en/
  const CARDS = window.CARDS;
  const PARTY = window.C11Party || { packs: {}, cards: [] }; // party mode: prompts without a fixed answer, the other players decide
  const BY = Object.fromEntries([...CARDS, ...PARTY.cards].map(c => [c.id, c]));
  const M = window.C11Match;
  const N = 11;
  const SLICE = ['#ff6b6b', '#ffa94d', '#ffd43b', '#c0eb75', '#69db7c', '#38d9a9', '#3bc9db', '#74c0fc', '#91a7ff', '#b197fc', '#f783ac'];
  const PCOL = ['#e8590c', '#1971c2', '#c2255c', '#2b8a3e', '#7048e8', '#e67700', '#0c8599', '#5f3dc4'];
  const col = i => PCOL[i % PCOL.length] || PCOL[0];

  const flatAns = a => a.flatMap(x => (Array.isArray(x) ? x : [x])).filter(Boolean);
  const chWords = ch => [ch[1], ch[2], ...(ch[4] || []), ...Object.values(ch[5] || {}).flat()];
  const choiceAnswers = (card, keys) => [].concat(keys).flatMap(k => { const ch = card.ch.find(x => x[0] === k); return ch ? chWords(ch) : []; });
  const PACK = {}; // the languages that are loaded, see localize
  function learnWords() { // every name the game knows, so that a typo never turns one into another
    const words = [...(window.CONFUSABLES || [])];
    for (const c of CARDS) {
      if (c.type === 'text') for (const o of c.o) words.push(...flatAns(o[1]));
      if (c.type === 'choice') for (const ch of c.ch) words.push(...chWords(ch));
    }
    for (const l in PACK) { const has = new Set(words.map(x => x.toLowerCase())), { w } = PACK[l]; for (const k in w) if (has.has(k.replace(/^[^|]*\|/, '').toLowerCase())) words.push(...[].concat(w[k]).map(x => x.replace(/^~/, ''))); }
    M.setDictionary(words);
  }
  learnWords();
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const UI = {
    de: {
      tag: 'Das Quizspiel mit elf Antworten auf einem Rad', lang: 'Sprache', players: 'Spieler', player: 'Spieler', names: 'Namen',
      target: 'Gespielt wird bis', points: 'Punkte', start: 'Spiel starten', rules: 'Spielregeln', resume: 'Spiel fortsetzen',
      round: 'Runde', goal: 'Ziel', undo: 'Rückgängig', menu: 'Menü', pass: 'Passen', skip: 'Karte überspringen',
      option: 'Feld', heldBy: 'hat schon geantwortet. Die Auflösung kommt, sobald die Zeit zum Überspringen vorbei ist.', answered: 'hat geantwortet', skipHint: 'Geht nur, solange noch niemand geantwortet hat.', turn: 'ist dran', alone: 'ist als Einzige(r) übrig und darf so lange antworten, bis sie/er passt.',
      pick: 'Tippe ein Feld an oder passe.', tTrue: 'Wahr', tFalse: 'Falsch', submit: 'Antworten', cancel: 'Abbrechen',
      placeholder: 'Antwort eingeben …', numPh: 'Zahl eingeben …', correct: 'Richtig!', wrong: 'Leider falsch', given: 'Antwort', solution: 'Lösung',
      flipToOk: 'Doch richtig werten', flipToBad: 'Doch falsch werten', overridden: 'Von euch geändert', next: 'Weiter',
      roundOver: 'Runde vorbei', nextRound: 'Nächste Runde', answers: 'Antworten dieser Runde', none: 'Niemand hat geantwortet.',
      passed: 'gepasst', out: 'raus', inRound: 'im Spiel', rank: 'Platz', wins: 'gewinnt!', winsTie: 'Gleichstand an der Spitze – es geht weiter, bis einer vorne liegt.',
      rematch: 'Revanche', newGame: 'Neues Spiel', credits: 'Bildnachweise', close: 'Schließen', confirmNew: 'Das laufende Spiel beenden und ein neues starten?',
      yes: 'Ja, neues Spiel', no: 'Nein', tf: 'Wahr oder falsch?', choice: 'Wähle die passende Antwort', rankT: 'Bringe in die richtige Reihenfolge',
      text: 'Freie Antwort', num: 'Zahl', total: 'Gesamt', lost: 'alles verloren', banked: 'gesichert', yours: 'Du bist dran',
      hideO: 'Antworten der anderen nicht einblenden', hideL: 'Antworten der anderen', hideS: 'einblenden', hideH: 'ausblenden', hideN: 'Gilt nur für dich. Im Antwortverlauf kannst du alles nachlesen.', logT: 'Antwortverlauf', logTip: 'Tippen für Details', logNone: 'Noch keine Antworten auf dieser Karte.',
      typoNote: 'Groß-/Kleinschreibung egal, kleine Tippfehler werden verziehen.', photo: 'Foto', flagsSrc: 'Flaggen: flagcdn.com (gemeinfrei)',
      photosSrc: 'Fotos: Wikimedia Commons. Lizenzen siehe Links.', leader: 'Spitze', cardsLeft: 'neu', resetDeck: 'Alle Fragen neu mischen',
      deckReset: 'Alle Fragen sind wieder dabei.', tapHint: 'Antippen, um zu antworten',
      questions: 'Fragen', qN: 'Fragen', qN1: 'Frage', point1: 'Punkt', mixAll: 'Normal', mixPick: 'Kategorien wählen', mixNote: 'Bunt gemischt aus allen {n} Kategorien', lvL: 'Schwierigkeit', lvE: 'Sehr leicht', lvM: 'Mittel', lvH: 'Sehr schwer', lvNone: 'Wähle mindestens eine Schwierigkeit.', pcNote: 'Farbe und Prozent zeigen, wie viele der {n} Mitspielenden das Feld richtig hatten.', pcRow: '{x} hatten das richtig', pcWait: 'Sobald mehr Leute gespielt haben, siehst du hier, wie viel Prozent jedes Feld richtig hatten.', cat1: 'Kategorie', catN: 'Kategorien', catNone: 'Wähle mindestens eine Kategorie.', gAvg: 'Ø Antwortzeit', gQuick: 'Schnellste richtige', gRun: 'Richtige in Folge', gTop: 'Beste Kategorie', gFlop: 'Angstkategorie', facts: 'Zahlen und Kurioses', fAll: 'Antworten insgesamt', fAvg: 'Durchschnittliche Antwortzeit', fSum: 'zusammen', fOf: 'davon', fQuick: 'Schnellste richtige Antwort', fSlow: 'Längste Denkpause', fDear: 'Teuerster Fehler', fHard: 'Schwerste Frage', fEasy: 'Leichteste Frage', fCat: 'Eure beste Kategorie', once: 'einmal', nTimes: '-mal', perAnswer: 'pro Antwort', aRight: 'richtig', aLost: '{n} Punkte verzockt', aPassed: '{n} gepasst', aWrong: '{n} danebengelegt', aFlipped: '{n} doch noch recht bekommen', aTypo: '{n} trotz Tippfehler richtig', aStreak: '{n} richtige Antworten in Folge', aBest: '{n} Punkte in einer einzigen Runde', aHasty: 'falsch nach nur {n}', aCool: '{n} richtig, als fast nichts mehr frei war', aLate: '{n} % der Punkte erst in der zweiten Hälfte', aEarly: '{n} % der Punkte schon in der ersten Hälfte', aNerd: '{n} richtig bei „{c}“', aSafe: 'keinen einzigen Punkt verloren', aSlip: '{n} gleich mit der ersten Antwort raus', aTf: '{n} richtig bei Wahr oder Falsch', aSpare1: 'was drin steckt, weiß niemand', aSpare2: 'hat sich nichts anmerken lassen', aSpare3: 'angenehm unauffällig', aSpare4: 'das Glück kommt nächstes Mal', aSpare5: 'ganz ohne Stress', aSpare6: 'einfach einzigartig', aSpare7: 'passt in keine Schublade', aSpare8: 'mit eigener Logik', mode: 'Spielart', quiz: 'Quiz', party: 'Party', quizNote: 'Fragen mit festen Antworten.', partyNote: 'Keine festen Antworten: Lass dir etwas einfallen, die anderen entscheiden, ob es zählt.', limitL: 'Zeitlimit pro Antwort', limOff: 'aus', chSet: 'Einstellungen ändern', setNext: 'Gilt ab der nächsten Runde. Die Punkte bleiben.', setDone: 'Die neuen Einstellungen gelten ab der nächsten Runde.', apply: 'Übernehmen', endRound: 'Runde beenden', endRoundQ: 'Die Runde jetzt beenden? Wer noch im Spiel ist, behält die Punkte dieser Runde.', endGame: 'Spiel beenden', endGameQ: 'Das Spiel jetzt beenden? Alle Punkte bis hierhin zählen.', tie: 'Unentschieden!', toMenu: 'Zum Startmenü', liveL: 'Live mitlesen', liveOn: 'an', liveOff: 'aus', liveNote: 'Alle sehen sofort, was die Person am Zug eintippt.', liveYou: 'Die anderen sehen live, was du tippst.', moreAns: 'Weitere Antworten danach: {n}', toWheel: 'Direkt zum Rad', limNote: 'Läuft die Zeit ab, wird automatisch gepasst. Die Punkte der Runde bleiben.', passes: 'passt', autoPass: 'Automatisch gepasst', timeUp: 'Zeit abgelaufen', partyT: 'Die anderen entscheiden', topics: 'Themen', prompts: 'Aufgaben', topicNone: 'Wähle mindestens ein Thema.', said: 'Antwort steht', sayPh: 'Laut sagen oder eintippen', judgeNet: 'Abstimmen lassen', judgeQ: 'Zählt das?', judgeNote: 'Die anderen entscheiden gemeinsam.', counts: 'Zählt', countsNot: 'Zählt nicht', judgeTie: 'Bei Gleichstand zählt die Antwort.', judgeWait: 'Die anderen stimmen ab …', jRes: '{y} dafür, {n} dagegen', loud: '(laut gesagt)', hall: 'Eure besten Antworten', aCrowd: '{n} % der Antworten kamen durch', aBooed: '{n} abgelehnt', aLong: 'eine Antwort mit {n} Zeichen', aSleep: '{n} die Zeit verschlafen', sWrongP: 'Abgelehnt', allMistakesP: 'Abgelehnte Antworten', noMistakesP: 'Alles kam durch!', aRightP: 'angenommen', sAccP: 'Erfolgsquote', gQuickP: 'Schnellste, die zählte', gRunP: 'Angenommen in Folge', gTopP: 'Bestes Thema', gFlopP: 'Angstthema', fQuickP: 'Schnellste angenommene Antwort', fDearP: 'Teuerster Reinfall', fCatP: 'Euer bestes Thema', aStreakP: '{n} angenommen in Folge', aCoolP: '{n} angenommen, als fast nichts mehr frei war', aNerdP: '{n} angenommen bei „{c}“', aSlipP: '{n} gleich mit der ersten Antwort raus', gameSum: 'Spielzusammenfassung', roundsPlayed: 'Runden gespielt', roundPlayed: 'Runde gespielt', historyGap: 'Runden aus der Zeit vor diesem Update fehlen.',
      sEarned: 'erspielt', sLost: 'verloren', sEarnedL: 'Erspielt (inkl. verlorener)', sLostL: 'Verlorene Punkte', sWrong: 'Fehler',
      sPass: 'Gepasst', sAcc: 'Trefferquote', sBest: 'Beste Runde', allMistakes: 'Alle Fehler', noMistakes: 'Keine Fehler – stark!',
      recap: 'Rückblick: alle Runden', passesAct: 'passt', history: 'Spielverlauf',
      dailyTitle: 'Tages-Challenge', dailyNo: 'Nr.', spin: 'Tages-Challenge starten', spinMe: 'Dreh mich!', oneTry: 'Ein Versuch, fünfeinhalb Minuten', goOn: 'Weiter', seeResult: 'Ergebnis ansehen', done: 'geschafft', nextWheel: 'Nächste Challenge in',
      onlineSub: 'Mit Code oder Link', localSub: '2 bis 8 Personen, ein Handy', backToRoom: 'Zurück in den Raum', voteNow: 'Abstimmung läuft!', day: 'Tag', days: 'Tage', dPick: 'Tippe ein Feld an. Die Reihenfolge ist egal.', dontKnow: 'Weiß ich nicht', noAnswer: 'nicht beantwortet',
      praise: ['Perfekt!', 'Richtig stark!', 'Gut gemacht!', 'Solide!', 'Harte Nuss heute.'], dScore: '{s} von 11 richtig in {t} Minuten.', dStreak: 'Dein {n}. Tag in Folge!', shareResult: 'Ergebnis teilen', resultCopied: 'Ergebnis kopiert!', rankSoon: 'Die Rangliste gegen alle anderen folgt mit dem Login.', dQuestion: 'Die Frage', yourAnswer: 'Deine Antwort', dRunning: 'Deine Uhr läuft schon, auch wenn du hier bist.',
      profile: 'Profil', namePh: 'Wie heißt du?', dailyStats: 'Deine Challenge-Statistik', sPlayed: 'Gespielt', sAvg: 'Schnitt', sTop: 'Bestes Ergebnis', sStreak: 'Serie', sLongest: 'Längste Serie', sTime: 'Ø Zeit', sDist: 'Deine Ergebnisse', distNote: 'Links: richtige Antworten. Rechts: an wie vielen Tagen.', noDaily: 'Noch keine Tages-Challenge gespielt. Danach siehst du hier deine Serie, deinen Schnitt und deine Ergebnisse.', toDaily: 'Zur Tages-Challenge', onlyHere: 'Deine Statistik ist nur auf diesem Gerät gespeichert.',
      oneDevice: 'An einem Gerät', online: 'Online mit Freunden', yourName: 'Dein Name', create: 'Raum erstellen', orJoin: 'oder einem Raum beitreten', codePh: 'Code oder Link', join: 'Beitreten',
      onlineHint: 'Jede Person spielt auf dem eigenen Gerät. Du bekommst einen Code und einen Link zum Verschicken.', needName: 'Bitte gib deinen Namen ein.', badCode: 'Das ist kein gültiger Code. Er hat 6 Zeichen, z. B. K7M-2QX.',
      room: 'Raum', roomCode: 'Raumcode', copyLink: 'Link kopieren', copied: 'Link kopiert!', share: 'Teilen', shareText: 'Spiel mit mir Clever11!', seats: 'Spielerzahl', free: 'frei', host: 'Host', you: 'du', offline: 'offline',
      allowBack: 'Wieder zulassen', kick: 'Entfernen', kickSure: 'Wirklich entfernen?', needTwo: 'Mindestens zwei Personen müssen im Raum sein.', waitHostStart: 'Warte, bis der Host das Spiel startet …', waitHost: 'Warte auf den Host …', waitFor: 'Weiter geht’s, sobald {n} oder der Host auf „Weiter“ tippt.',
      otherTab: 'Dein Raum ist schon in einem anderen Tab geöffnet.', connecting: 'Verbinde …', noNet: 'Keine Verbindung zu den Spielservern. Prüfe dein Internet. Online spielen geht auf clever11-quiz.web.app.', noCard: 'Die Tages-Challenge lässt sich gerade nicht laden. Prüfe dein Internet und versuch es noch mal.', noRoom: 'Der Raum antwortet nicht. Stimmt der Code? Der Host muss die Seite geöffnet haben.', hostGone: 'Host nicht erreichbar – das Spiel wartet, bis er zurück ist.', lostNet: 'Verbindung unterbrochen – verbinde neu …',
      full: 'Der Raum ist voll. Der Host kann die Spielerzahl erhöhen.', banned: 'Der Host hat dich aus dem Raum entfernt.', version: 'Ihr habt verschiedene Versionen. Bitte ladet beide die Seite neu.', closed: 'Der Host hat den Raum geschlossen.', leave: 'Raum verlassen', leaveSure: 'Den Raum wirklich verlassen?', leaveHost: 'Wenn du gehst, wird der Raum für alle geschlossen. Wirklich verlassen?',
      yesLeave: 'Ja, verlassen', toLobby: 'Zurück zur Lobby', thinking: 'überlegt …', looksAt: 'überlegt bei', forcePass: 'Passen lassen', nextIn: 'ab nächster Runde', watching: 'Du spielst ab der nächsten Runde mit.', sending: 'Wird gesendet …', notSent: 'Das kam nicht an. Bitte versuch es noch mal.', left: 'hat den Raum verlassen', byVote: 'Abstimmung',
      vote: 'Abstimmung', vFlipOk: '{a} möchte: Die Antwort von {b} soll doch als richtig zählen.', vFlipBad: '{a} möchte: Die Antwort von {b} soll doch als falsch zählen.', vUndo: '{a} möchte die letzte Aktion rückgängig machen.', vSkip: '{a} möchte diese Karte überspringen.',
      vYes: 'Ja', vNo: 'Nein', vNeed: '{k} von {n} müssen zustimmen', vMine: 'Deine Stimme ist gezählt.', vPassed: 'Angenommen', vFailed: 'Abgelehnt', lastAct: 'Letzte Aktion', secs: 's',
      aLogin: 'Anmelden', aCreate: 'Konto erstellen', aOpen: 'Anmelden oder Konto erstellen', aWhy: 'Mit einem Konto hast du deinen Namen und deine Statistik auf jedem Gerät. In die Rangliste kommst du auch ohne.', aGoogle: 'Mit Google anmelden', aOr: 'oder mit E-Mail',
      aMail: 'E-Mail', aPw: 'Passwort', aPwNew: 'Passwort (mindestens 8 Zeichen)', aToNew: 'Neu hier? Konto erstellen', aToIn: 'Schon ein Konto? Anmelden', aForgot: 'Passwort vergessen?', aResetSent: 'Falls es dieses Konto gibt, ist eine E-Mail unterwegs.', aWait: 'Einen Moment …',
      aName: 'Dein Name in der Rangliste', aNameNote: 'Diesen Namen sehen alle. Es muss nicht dein echter sein.', aPrivacy: 'Datenschutz', aWelcome: 'Fast fertig!', aGuestQ: 'Auf diesem Gerät wurde schon ohne Login gespielt ({n}). Gehören diese Ergebnisse dir?', aGuestToday: 'heute: {s} von 11', aGuestRun: 'heute: läuft gerade',
      aMine: 'Ja, übernehmen', aNotMine: 'Nein', aDone: 'Fertig', aHello: 'Hallo, {n}!', aBye: 'Du bist abgemeldet.', aOut: 'Abmelden', aAs: 'Angemeldet als {m}', aSaved: 'Name gespeichert.', aKept: 'Deine Ergebnisse sind in deinem Konto gespeichert und auf jedem Gerät da.',
      aDel: 'Konto löschen', aDelSure: 'Konto wirklich löschen? Dein Name, deine Statistik und deine Plätze in allen Ranglisten werden endgültig gelöscht.', aDelPw: 'Gib zur Sicherheit dein Passwort ein.', aDelGoogle: 'Google fragt dich gleich noch einmal, ob du es bist.', aDelGo: 'Endgültig löschen', aDeleted: 'Dein Konto ist gelöscht.',
      eLogin: 'E-Mail oder Passwort stimmt nicht.', eUsed: 'Zu dieser E-Mail gibt es schon ein Konto. Melde dich an.', eWeak: 'Das Passwort braucht mindestens 8 Zeichen.', eMail: 'Diese E-Mail-Adresse stimmt nicht.', eMany: 'Zu viele Versuche. Warte ein paar Minuten.', eNet: 'Keine Verbindung. Prüfe dein Internet und versuch es noch einmal.', ePopup: 'Dein Browser hat das Google-Fenster blockiert. Erlaube Pop-ups oder nimm deine E-Mail.', eOther: 'Melde dich mit E-Mail und Passwort an, so hast du das Konto erstellt.', eAny: 'Das hat nicht geklappt. Versuch es noch einmal.', eName: 'Bitte gib einen Namen ein.', eUser: 'Das ist ein anderes Google-Konto.',
      ranking: 'Rangliste', rkSub: 'Wer war heute am besten?', rkToday: 'Heute', rkYest: 'Gestern', rkPrev: 'Tag davor', rkNext: 'Tag danach', rkPlace: 'Platz {p} von {n}', rkBetter: 'Besser als {x} % der anderen.', rkTop: 'Niemand war besser!', rkOnly: 'Du bist bisher allein in der Rangliste.', rkGuest: 'Damit wärst du auf Platz {p} von {n}.',
      rkIn: 'Eintragen', rkAll: 'Ganze Rangliste', rkLoad: 'Rangliste lädt …', rkSend: 'Dein Ergebnis wird eingetragen …', rkOff: 'Keine Verbindung. Dein Ergebnis wird eingetragen, sobald du wieder online bist.', rkLate: 'Dieses Ergebnis steht nicht in der Rangliste, weil es nicht am selben Tag angekommen ist.', rkErr: 'Die Rangliste lässt sich gerade nicht laden.', rkRetry: 'Noch einmal versuchen',
      rkNone: 'An diesem Tag steht noch niemand in der Rangliste.', rkCount1: '1 Person in der Rangliste', rkCount: '{n} Personen in der Rangliste', guest: 'Gast', gAs: 'Dort stehst du als {n}.', gPick: 'Namen wählen', gChange: 'Namen ändern', gHide: 'Mich nicht in der Rangliste zeigen', gHidden: 'Dein Ergebnis steht nicht in der Rangliste.', rkNote: 'Mehr richtige Antworten zählen immer zuerst. Bei gleich vielen entscheidet die schnellere Zeit.', rkPlay: 'Heute spielen',
      allSol: 'Alle gültigen Antworten', typosToo: 'Jede dieser Schreibweisen zählt – kleine Tippfehler darin werden zusätzlich verziehen.'
    },
    en: {
      tag: 'The quiz game with eleven answers on a wheel', lang: 'Language', players: 'Players', player: 'Player', names: 'Names',
      target: 'Play up to', points: 'points', start: 'Start game', rules: 'Rules', resume: 'Resume game',
      round: 'Round', goal: 'Goal', undo: 'Undo', menu: 'Menu', pass: 'Pass', skip: 'Skip card',
      option: 'Slice', heldBy: 'has already answered. The result shows once the time to skip is over.', answered: 'has answered', skipHint: 'Only possible before anyone has answered.', turn: 'to play', alone: 'is the last one in and may keep answering until they pass.',
      pick: 'Tap a slice or pass.', tTrue: 'True', tFalse: 'False', submit: 'Answer', cancel: 'Cancel',
      placeholder: 'Type your answer …', numPh: 'Type a number …', correct: 'Correct!', wrong: 'Sorry, wrong', given: 'Answer', solution: 'Solution',
      flipToOk: 'Count as correct', flipToBad: 'Count as wrong', overridden: 'Changed by you', next: 'Continue',
      roundOver: 'Round over', nextRound: 'Next round', answers: 'Answers this round', none: 'Nobody answered.',
      passed: 'passed', out: 'out', inRound: 'in play', rank: 'Place', wins: 'wins!', winsTie: 'Tied at the top – play on until someone leads.',
      rematch: 'Rematch', newGame: 'New game', credits: 'Image credits', close: 'Close', confirmNew: 'End the current game and start a new one?',
      yes: 'Yes, new game', no: 'No', tf: 'True or false?', choice: 'Pick the right answer', rankT: 'Put them in the right order',
      text: 'Free answer', num: 'Number', total: 'Total', lost: 'lost everything', banked: 'banked', yours: 'Your turn',
      hideO: 'Don’t pop up other players’ answers', hideL: 'Other players’ answers', hideS: 'show', hideH: 'hide', hideN: 'Only applies to you. You can look everything up in the answer history.', logT: 'Answer history', logTip: 'Tap for details', logNone: 'No answers on this card yet.',
      typoNote: 'Case doesn’t matter, small typos are forgiven.', photo: 'Photo', flagsSrc: 'Flags: flagcdn.com (public domain)',
      photosSrc: 'Photos: Wikimedia Commons. See links for licences.', leader: 'Leader', cardsLeft: 'new', resetDeck: 'Reshuffle all questions',
      deckReset: 'All questions are back in.', tapHint: 'Tap to answer',
      questions: 'Questions', qN: 'questions', qN1: 'question', point1: 'point', mixAll: 'Normal', mixPick: 'Pick categories', mixNote: 'A mix of all {n} categories', lvL: 'Difficulty', lvE: 'Very easy', lvM: 'Medium', lvH: 'Very hard', lvNone: 'Pick at least one difficulty.', pcNote: 'Colour and percentage show how many of the {n} players got that slice right.', pcRow: '{x} got this right', pcWait: 'Once more people have played, you’ll see here what percentage got each slice right.', cat1: 'category', catN: 'categories', catNone: 'Pick at least one category.', gAvg: 'Avg. answer time', gQuick: 'Fastest correct', gRun: 'Best streak', gTop: 'Best category', gFlop: 'Dreaded category', facts: 'Fun facts', fAll: 'Answers in total', fAvg: 'Average answer time', fSum: 'together', fOf: 'of which', fQuick: 'Fastest correct answer', fSlow: 'Longest think', fDear: 'Most expensive mistake', fHard: 'Hardest question', fEasy: 'Easiest question', fCat: 'Your best category as a group', once: 'once', nTimes: ' times', perAnswer: 'per answer', aRight: 'correct', aLost: 'gambled away {n} points', aPassed: 'passed {n}', aWrong: 'wrong {n}', aFlipped: 'talked a wrong answer right {n}', aTypo: 'right {n} despite a typo', aStreak: '{n} correct answers in a row', aBest: '{n} points in a single round', aHasty: 'wrong after just {n}', aCool: 'right {n} with almost nothing left', aLate: '{n}% of the points came in the second half', aEarly: '{n}% of the points came in the first half', aNerd: 'right {n} in “{c}”', aSafe: 'didn’t lose a single point', aSlip: 'out on the very first answer {n}', aTf: 'right {n} at true or false', aSpare1: 'nobody knows what’s inside', aSpare2: 'gave nothing away', aSpare3: 'pleasantly low-key', aSpare4: 'luck comes next time', aSpare5: 'no stress at all', aSpare6: 'simply one of a kind', aSpare7: 'doesn’t fit any drawer', aSpare8: 'with a logic of their own', mode: 'Game type', quiz: 'Quiz', party: 'Party', quizNote: 'Questions with fixed answers.', partyNote: 'No fixed answers: come up with something and the others decide whether it counts.', limitL: 'Time limit per answer', limOff: 'off', chSet: 'Change settings', setNext: 'Applies from the next round. Points stay.', setDone: 'The new settings apply from the next round.', apply: 'Apply', endRound: 'End round', endRoundQ: 'End the round now? Everyone still in keeps their points of this round.', endGame: 'End game', endGameQ: 'End the game now? All points so far count.', tie: 'It’s a tie!', toMenu: 'To the start menu', liveL: 'Live typing', liveOn: 'on', liveOff: 'off', liveNote: 'Everyone sees what the person whose turn it is types, letter by letter.', liveYou: 'The others can see what you type.', moreAns: 'More answers after this one: {n}', toWheel: 'Straight to the wheel', limNote: 'When the time runs out, you pass automatically. You keep the points of the round.', passes: 'passes', autoPass: 'Passed automatically', timeUp: 'Time’s up', partyT: 'The others decide', topics: 'Topics', prompts: 'prompts', topicNone: 'Pick at least one topic.', said: 'That’s my answer', sayPh: 'Say it out loud or type it', judgeNet: 'Put it to the vote', judgeQ: 'Does it count?', judgeNote: 'The others decide together.', counts: 'Counts', countsNot: 'Doesn’t count', judgeTie: 'If the vote is tied, the answer counts.', judgeWait: 'The others are voting …', jRes: '{y} for, {n} against', loud: '(said out loud)', hall: 'Your best answers', aCrowd: '{n}% of the answers were accepted', aBooed: 'turned down {n}', aLong: 'an answer with {n} characters', aSleep: 'ran out of time {n}', sWrongP: 'Turned down', allMistakesP: 'Answers turned down', noMistakesP: 'Everything got through!', aRightP: 'accepted', sAccP: 'Success rate', gQuickP: 'Fastest that counted', gRunP: 'Accepted in a row', gTopP: 'Best topic', gFlopP: 'Nightmare topic', fQuickP: 'Fastest accepted answer', fDearP: 'Most expensive flop', fCatP: 'Your best topic', aStreakP: '{n} accepted in a row', aCoolP: 'accepted {n} when hardly anything was left', aNerdP: 'accepted {n} in “{c}”', aSlipP: 'out with the very first answer {n}', gameSum: 'Game summary', roundsPlayed: 'rounds played', roundPlayed: 'round played', historyGap: 'Rounds from before this update are missing.',
      sEarned: 'earned', sLost: 'lost', sEarnedL: 'Earned (incl. lost)', sLostL: 'Points lost', sWrong: 'Mistakes',
      sPass: 'Passes', sAcc: 'Accuracy', sBest: 'Best round', allMistakes: 'All mistakes', noMistakes: 'No mistakes – impressive!',
      recap: 'Recap: every round', passesAct: 'passes', history: 'Game so far',
      dailyTitle: 'Daily Challenge', dailyNo: 'No.', spin: 'Start the Daily Challenge', spinMe: 'Spin me!', oneTry: 'One try, five and a half minutes', goOn: 'Continue', seeResult: 'See your result', done: 'done', nextWheel: 'Next challenge in',
      onlineSub: 'With a code or link', localSub: '2 to 8 people, one phone', backToRoom: 'Back to the room', voteNow: 'Vote in progress!', day: 'day', days: 'days', dPick: 'Tap a slice. The order doesn’t matter.', dontKnow: 'I don’t know', noAnswer: 'not answered',
      praise: ['Perfect!', 'Really strong!', 'Well done!', 'Solid!', 'Tough one today.'], dScore: '{s} out of 11 correct in {t}.', dStreak: 'Day {n} in a row!', shareResult: 'Share result', resultCopied: 'Result copied!', rankSoon: 'The ranking against everyone else comes with the login.', dQuestion: 'The question', yourAnswer: 'Your answer', dRunning: 'Your clock is already running, even while you are here.',
      profile: 'Profile', namePh: 'What’s your name?', dailyStats: 'Your challenge stats', sPlayed: 'Played', sAvg: 'Average', sTop: 'Best result', sStreak: 'Streak', sLongest: 'Longest streak', sTime: 'Avg. time', sDist: 'Your results', distNote: 'Left: correct answers. Right: on how many days.', noDaily: 'No Daily Challenge played yet. Afterwards you’ll see your streak, average and results here.', toDaily: 'To today’s challenge', onlyHere: 'Your stats are only stored on this device.',
      oneDevice: 'On one device', online: 'Online with friends', yourName: 'Your name', create: 'Create room', orJoin: 'or join a room', codePh: 'Code or link', join: 'Join',
      onlineHint: 'Everyone plays on their own device. You get a code and a link to send around.', needName: 'Please enter your name.', badCode: 'That is not a valid code. It has 6 characters, e.g. K7M-2QX.',
      room: 'Room', roomCode: 'Room code', copyLink: 'Copy link', copied: 'Link copied!', share: 'Share', shareText: 'Play Clever11 with me!', seats: 'Number of players', free: 'free', host: 'Host', you: 'you', offline: 'offline',
      allowBack: 'Let back in', kick: 'Remove', kickSure: 'Really remove?', needTwo: 'At least two people must be in the room.', waitHostStart: 'Waiting for the host to start …', waitHost: 'Waiting for the host …', waitFor: 'Continues as soon as {n} or the host taps “Continue”.',
      otherTab: 'Your room is already open in another tab.', connecting: 'Connecting …', noNet: 'No connection to the game servers. Check your internet. Online play works at clever11-quiz.web.app.', noCard: 'Today’s challenge can’t be loaded right now. Check your internet and try again.', noRoom: 'The room is not answering. Is the code right? The host must have the page open.', hostGone: 'Host unreachable – the game waits until they are back.', lostNet: 'Connection lost – reconnecting …',
      full: 'The room is full. The host can raise the number of players.', banned: 'The host removed you from the room.', version: 'You have different versions. Please both reload the page.', closed: 'The host closed the room.', leave: 'Leave room', leaveSure: 'Really leave the room?', leaveHost: 'If you leave, the room closes for everyone. Really leave?',
      yesLeave: 'Yes, leave', toLobby: 'Back to the lobby', thinking: 'is thinking …', looksAt: 'is looking at', forcePass: 'Make them pass', nextIn: 'from next round', watching: 'You join in from the next round.', sending: 'Sending …', notSent: 'That didn’t get through. Please try again.', left: 'left the room', byVote: 'vote',
      vote: 'Vote', vFlipOk: '{a} says: {b}’s answer should count as correct.', vFlipBad: '{a} says: {b}’s answer should count as wrong.', vUndo: '{a} wants to undo the last action.', vSkip: '{a} wants to skip this card.',
      vYes: 'Yes', vNo: 'No', vNeed: '{k} of {n} must agree', vMine: 'Your vote is counted.', vPassed: 'Accepted', vFailed: 'Rejected', lastAct: 'Last action', secs: 's',
      aLogin: 'Log in', aCreate: 'Create account', aOpen: 'Log in or create an account', aWhy: 'With an account you have your name and stats on every device. You’re in the ranking without one, too.', aGoogle: 'Continue with Google', aOr: 'or with email',
      aMail: 'Email', aPw: 'Password', aPwNew: 'Password (at least 8 characters)', aToNew: 'New here? Create an account', aToIn: 'Already have an account? Log in', aForgot: 'Forgot your password?', aResetSent: 'If that account exists, an email is on its way.', aWait: 'One moment …',
      aName: 'Your name in the ranking', aNameNote: 'Everyone can see this name. It doesn’t have to be your real one.', aPrivacy: 'Privacy', aWelcome: 'Almost done!', aGuestQ: 'Someone already played on this device without a login ({n}). Are these results yours?', aGuestToday: 'today: {s} out of 11', aGuestRun: 'today: in progress',
      aMine: 'Yes, keep them', aNotMine: 'No', aDone: 'Done', aHello: 'Hello, {n}!', aBye: 'You are logged out.', aOut: 'Log out', aAs: 'Logged in as {m}', aSaved: 'Name saved.', aKept: 'Your results are saved in your account and available on every device.',
      aDel: 'Delete account', aDelSure: 'Really delete your account? Your name, your stats and your places in all rankings will be erased for good.', aDelPw: 'Enter your password to confirm.', aDelGoogle: 'Google will ask you once more if it’s you.', aDelGo: 'Delete for good', aDeleted: 'Your account is deleted.',
      eLogin: 'Email or password is wrong.', eUsed: 'There is already an account with this email. Please log in.', eWeak: 'The password needs at least 8 characters.', eMail: 'This email address isn’t valid.', eMany: 'Too many attempts. Wait a few minutes.', eNet: 'No connection. Check your internet and try again.', ePopup: 'Your browser blocked the Google window. Allow pop-ups or use your email.', eOther: 'Log in with email and password, that’s how you created the account.', eAny: 'That didn’t work. Please try again.', eName: 'Please enter a name.', eUser: 'That is a different Google account.',
      ranking: 'Ranking', rkSub: 'Who did best today?', rkToday: 'Today', rkYest: 'Yesterday', rkPrev: 'Day before', rkNext: 'Day after', rkPlace: 'Place {p} of {n}', rkBetter: 'Better than {x}% of the others.', rkTop: 'Nobody did better!', rkOnly: 'You’re the only one in the ranking so far.', rkGuest: 'That would be place {p} of {n}.',
      rkIn: 'Add me', rkAll: 'Full ranking', rkLoad: 'Loading the ranking …', rkSend: 'Adding your result …', rkOff: 'No connection. Your result will be added as soon as you’re back online.', rkLate: 'This result isn’t in the ranking because it didn’t arrive on the same day.', rkErr: 'The ranking can’t be loaded right now.', rkRetry: 'Try again',
      rkNone: 'Nobody is in the ranking for this day yet.', rkCount1: '1 person in the ranking', rkCount: '{n} people in the ranking', guest: 'Guest', gAs: 'You appear there as {n}.', gPick: 'Choose a name', gChange: 'Change name', gHide: 'Don’t show me in the ranking', gHidden: 'Your result isn’t in the ranking.', rkNote: 'More correct answers always come first. With the same number, the faster time wins.', rkPlay: 'Play today',
      allSol: 'All accepted answers', typosToo: 'Each of these spellings counts – small typos in them are forgiven on top.'
    }
  };
  const RULES = {
    de: `<h2>Spielregeln</h2>
      <p><b>Tages-Challenge</b>: jeden Tag um Mitternacht (deutsche Zeit) eine neue Karte, für alle dieselbe. Du beantwortest alle 11 Felder allein, jede richtige Antwort zählt einen Punkt, Fehler kosten nichts. Du hast einen Versuch und insgesamt 5:30 Minuten, die Uhr läuft auch bei geschlossener Seite weiter. Danach siehst du deinen Platz in der Rangliste: Mehr richtige Antworten zählen immer zuerst, bei gleich vielen entscheidet die schnellere Zeit. Ein Konto brauchst du dafür nicht.</p>
      <h3>Zusammen spielen</h3>
      <p>Jede Karte hat eine Frage und <b>11 Antwortfelder</b> auf dem Rad.</p>
      <ol>
        <li>Wer dran ist, wählt <b>ein</b> Feld und beantwortet es – oder <b>passt</b>. Danach ist die nächste Person dran.</li>
        <li><b>Richtig</b>: +1 Punkt für diese Runde. <b>Falsch</b>: alle Punkte dieser Runde sind weg und man ist bis zum Rundenende raus.</li>
        <li><b>Passen</b> sichert die Rundenpunkte, danach darf man in dieser Runde nicht mehr antworten.</li>
        <li>Ist nur noch eine Person übrig, darf sie beliebig viele Felder nacheinander beantworten, bis sie passt oder sich irrt.</li>
        <li>Die Runde endet, wenn alle Felder beantwortet sind oder niemand mehr im Spiel ist. Wer noch drin ist, sichert seine Punkte.</li>
        <li>Wer nach einer Runde das Punkteziel erreicht und vorne liegt, gewinnt.</li>
      </ol>
      <p><b>Partymodus:</b> Hier gibt es keine festen Antworten. Du wählst ein Feld und lässt dir etwas dazu einfallen, die anderen entscheiden, ob es zählt. An einem Gerät tippt ihr das Ergebnis gemeinsam ein, online stimmt jeder für sich ab. Bei Gleichstand zählt die Antwort.</p>
      <p><b>Zeitlimit:</b> Vor dem Spiel lässt sich eine Zeit pro Antwort einstellen. Ist sie abgelaufen, gilt das als Passen: Die Punkte der Runde bleiben.</p>
      <p><b>Zwischendurch ändern:</b> Nach jeder Runde könnt ihr die Einstellungen ändern oder das Spiel beenden, die Punkte bleiben. Eine laufende Runde lässt sich über das Menü beenden. Online macht das der Host.</p>
      <p><b>Kartentypen:</b> Wahr/Falsch und Reihenfolge (Platz 1 bis 11) per Knopf; alles andere – Farben, Länder, Namen, Zahlen – wird frei eingetippt.</p>
      <p><b>Freie Antworten</b>: Groß-/Kleinschreibung egal, Umlaute dürfen als ae/oe/ue geschrieben werden, Tippfehler werden verziehen (ab 6 Buchstaben bis zu 2, bei 4–5 Buchstaben einer, kürzere Antworten müssen stimmen). Deutsche und englische Namen sowie gängige Synonyme zählen.</p>
      <p><b>Entscheidung ändern</b>: Seid ihr euch einig, dass die Wertung unfair ist, dreht „Doch richtig/falsch werten“ sie um – direkt nach der Antwort oder am Rundenende in der Übersicht. <b>Rückgängig</b> nimmt die letzte Aktion zurück.</p>
      <p><b>Antwortverlauf</b>: Während der Runde stehen alle bisherigen Antworten der Karte beim Rad. Ein Tipp auf eine Antwort öffnet sie noch einmal, auch um die Wertung zu ändern.</p>
      <p><b>Karte überspringen</b> geht, solange in der Runde noch niemand geantwortet hat.</p>
      <p><b>Online mit Freunden</b>: Der Host erstellt einen Raum und verschickt Code oder Link. Er legt die Spielerzahl fest (2 bis 8), kann sie auch während des Spiels ändern und Personen entfernen. Wer später dazukommt, spielt ab der nächsten Runde mit. „Doch richtig/falsch werten“, „Rückgängig“ und „Karte überspringen“ starten online eine <b>Abstimmung</b>: Mehr als die Hälfte aller Mitspielenden muss zustimmen, zu zweit also beide. Nach 30 Sekunden zählen fehlende Stimmen als Nein. Überspringen könnt ihr bis zur ersten Antwort: Wer in den ersten 5 Sekunden einer Karte antwortet, dessen Antwort wird erst nach Ablauf dieser Zeit gezeigt. Stimmt die Mehrheit fürs Überspringen, verfällt sie. Das Ergebnis einer Antwort schließt jede Person selbst, wann sie möchte. Wer das nicht bei jeder Antwort tun will, setzt das Häkchen bei „Antworten der anderen nicht einblenden“. Mit Zeitlimit beginnt die Zeit der nächsten Person 3 Sekunden, nachdem das Ergebnis erscheint. Schaltet der Host „Live mitlesen“ ein, sehen alle sofort, was gerade eingetippt wird.</p>`,
    en: `<h2>Rules</h2>
      <p><b>Daily Challenge</b>: a new card every day at midnight (German time), the same for everyone. You answer all 11 slices on your own; each correct answer is one point and mistakes cost nothing. You get one try and 5:30 minutes in total, and the clock keeps running if you close the page. Then you see your place in the ranking: more correct answers always come first, and with the same number the faster time wins. You don’t need an account for this.</p>
      <h3>Playing together</h3>
      <p>Every card has a question and <b>11 answer slices</b> on the wheel.</p>
      <ol>
        <li>On your turn, pick <b>one</b> slice and answer it – or <b>pass</b>. Then it is the next person’s turn.</li>
        <li><b>Correct</b>: +1 point for this round. <b>Wrong</b>: you lose all points of this round and are out until the round ends.</li>
        <li><b>Passing</b> banks your round points; you can’t answer again this round.</li>
        <li>When only one person is left, they may answer as many slices in a row as they like, until they pass or get one wrong.</li>
        <li>The round ends when all slices are answered or nobody is left in. Everyone still in banks their points.</li>
        <li>Whoever has reached the target after a round and is in the lead wins.</li>
      </ol>
      <p><b>Party mode:</b> there are no fixed answers. You pick a slice and come up with something, and the others decide whether it counts. On one device you tap in the result together; online everyone votes for themselves. If the vote is tied, the answer counts.</p>
      <p><b>Time limit:</b> before the game you can set a time per answer. When it runs out, that counts as passing: you keep your points of the round.</p>
      <p><b>Changes along the way:</b> after every round you can change the settings or end the game; points stay. A running round can be ended from the menu. Online, the host does this.</p>
      <p><b>Card types:</b> true/false and ranking (place 1 to 11) use buttons; everything else – colours, countries, names, numbers – is typed freely.</p>
      <p><b>Free answers</b>: case doesn’t matter, accents are optional, typos are forgiven (up to 2 for 6+ letters, 1 for 4–5 letters, shorter answers must be exact). German and English names and common synonyms count.</p>
      <p><b>Override</b>: if you agree a call was unfair, “Count as correct/wrong” flips it – right after the answer or in the summary at the end of the round. <b>Undo</b> takes back the last action.</p>
      <p><b>Answer history</b>: during the round, all answers given on this card so far are listed next to the wheel. Tap an answer to open it again, also to change the decision.</p>
      <p><b>Skip card</b> works as long as nobody has answered yet this round.</p>
      <p><b>Online with friends</b>: the host creates a room and shares the code or link. They set the number of players (2 to 8), can change it during the game and can remove people. Latecomers join in from the next round. Online, “Count as correct/wrong”, “Undo” and “Skip card” start a <b>vote</b>: more than half of all players must agree, so with two players both. After 30 seconds, missing votes count as no. You can skip until the first answer: if someone answers within the first 5 seconds of a card, the answer is only shown once that time is up. If the majority votes to skip, it is dropped. Everyone closes the result of an answer themselves, whenever they like. If you don’t want to do that for every answer, tick “Don’t pop up other players’ answers”. With a time limit, the next person’s time starts 3 seconds after the result appears. If the host turns on “Live typing”, everyone sees what is being typed right away.</p>`
  };

  /* ================================================================ state */
  const KEY = 'clever11.state.v1', SEEN = 'clever11.seen.v1';
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem(k); } catch (e) { /* storage unavailable */ } }
  };
  if (location.hash.startsWith('#alt=')) { // moved here from the old address: take the running game and the cards already seen along
    try {
      const old = JSON.parse(decodeURIComponent(location.hash.slice(5)));
      if (new URL(document.referrer).hostname === 'eliasvogtenhuber.github.io') for (const k of [KEY, SEEN]) if (old[k] && !store.get(k)) store.set(k, old[k]);
    } catch (e) { /* nothing usable */ }
    history.replaceState(history.state, '', location.pathname);
  }
  /* German and English are part of the cards; the other languages come as a pack (lang/es.js …), loaded when somebody uses them:
   *   C11Lang('es', { ui: {…}, rules: '…', w: { 'English text': 'texto' | ['texto', 'other accepted name', '~accepted but not listed'] } })
   * A key "card-id|English text" is for that card only. */
  const LANGS = { de: ['Deutsch', 'de-DE'], en: ['English', 'en-GB'], es: ['Español', 'es-ES'], fr: ['Français', 'fr-FR'], it: ['Italiano', 'it-IT'], pt: ['Português', 'pt-BR'] };
  const CODES = Object.keys(LANGS), LANGV = 5;
  function localize(card, code) {
    const { w } = PACK[code], own = (card.l || {})[code] || {}, n = CODES.indexOf(code), get = v => { const e = Array.isArray(v) ? v[1] ?? v[0] : v, k = card.id + '|' + e, x = own[k] ?? own[e] ?? w[k] ?? w[e]; return x == null ? null : [].concat(x); };
    const put = v => { const x = v == null ? null : get(v); if (!x) return v; const a = Array.isArray(v) ? v : [v, v]; a[n] = x[0]; return a; };
    card.q = put(card.q); if (card.hint) card.hint = put(card.hint);
    if (card.ch) for (const c of card.ch) { const x = get([c[1], c[2]]); if (x) (c[5] = c[5] || {})[code] = x.map(y => y.replace(/^~/, '')); }
    for (const o of card.o) {
      if (o[0] && typeof o[0] === 'object' && !Array.isArray(o[0])) { if (o[0].name) o[0] = { ...o[0], name: put(o[0].name) }; } else o[0] = put(o[0]);
      if (card.type === 'rank') o[1] = put(o[1]); else if (o[2]) o[2] = put(o[2]);
      if (card.type !== 'text') continue;
      o[1] = o[1].filter(y => !(Array.isArray(y) && y[0] == null && y[1] == null && (y[n] ?? y[n + CODES.length]) != null)); // a saved card brings the names of an earlier visit along
      const x = get(o[1][0]);
      if (x) { o[1] = [put(o[1][0]), ...o[1].slice(1), ...x.slice(1).map(y => { const a = []; if (y[0] === '~') a[n + CODES.length] = y.slice(1); else a[n] = y; return a; })]; if (o.length) M.forget?.(card); }
    }
  }
  const packs = {};
  window.C11Lang = (code, p) => { PACK[code] = p; for (const id in BY) localize(BY[id], code); learnWords(); };
  function loadLang(code) { // true as soon as everything can be shown in this language
    if (code === 'de' || code === 'en' || PACK[code]) return Promise.resolve(true);
    return packs[code] || (packs[code] = new Promise(done => {
      const el = document.createElement('script');
      el.onload = el.onerror = () => { el.remove(); delete packs[code]; done(!!PACK[code]); };
      el.src = `${ROOT}lang/${code}.js?v=${LANGV}`;
      document.head.appendChild(el);
    }));
  }
  async function setLang(code) {
    if (code === S.lang) return;
    if (!await loadLang(code)) { toast(t('eNet')); return; }
    S.lang = code; save(); if (CLOUD) CLOUD.lang(code); if (net && net.role === 'client') hello(); render();
  }
  /* "/" is the German page, "/en/", "/es/" … the others; search engines get the language of the page */
  const TITLE = document.title, PAGE = LANGS[document.documentElement.lang] ? document.documentElement.lang : 'de';
  const browserLang = (navigator.languages || [navigator.language || 'de']).map(x => x.slice(0, 2).toLowerCase()).find(x => LANGS[x]) || 'en';
  const navLang = PAGE !== 'de' || /bot|crawl|spider|slurp|lighthouse/i.test(navigator.userAgent) ? PAGE : browserLang;
  let S = store.get(KEY);
  S = { lang: navLang, game: null, ...S, setup: { n: 2, names: ['', ''], target: 30, ...(S && S.setup) } }; // missing settings get their usual value
  if (S.game && S.game.round && !BY[S.game.round.cardId]) S.game = null; // card removed in an update
  if (!LANGS[S.lang]) S.lang = navLang;
  if (PAGE !== 'de') try { if (sessionStorage.getItem('clever11.page') !== PAGE) S.lang = PAGE; sessionStorage.setItem('clever11.page', PAGE); } catch (e) { S.lang = PAGE; }
  let modal = null;           // transient: {type, ...}
  let view = 'home';          // home | daily | online | play | profile
  let net = null;             // online room, see "online" below
  let stash = null;           // the one-device game, parked while online
  const save = () => { store.set(KEY, net ? { ...S, game: stash } : S); if (net) netSave(); };

  const PWORDS = new Set(['sWrong', 'allMistakes', 'noMistakes', 'aRight', 'sAcc', 'gQuick', 'gRun', 'gTop', 'gFlop', 'fQuick', 'fDear', 'fCat', 'aStreak', 'aCool', 'aNerd', 'aSlip']); // nothing is right or wrong in the party mode
  const t = k0 => { const k = view === 'play' && S.game && S.game.mode === 'party' && PWORDS.has(k0) ? k0 + 'P' : k0; return (UI[S.lang] || (PACK[S.lang] || {}).ui || UI.en)[k] ?? UI.en[k]; };
  const QUOTES = { de: '„“', es: '«»', fr: ['«\u202f', '\u202f»'], it: '«»' }, quote = x => { const [a, b] = QUOTES[S.lang] || '“”'; return a + x + b; };
  const tx = v => { const x = v == null ? '' : Array.isArray(v) ? v[CODES.indexOf(S.lang)] ?? ((PACK[S.lang] || {}).w || {})['ui|' + v[1]] ?? v[1] ?? v[0] : String(v); return S.lang !== 'de' && x.includes('„') ? x.replace(/„([^“”]*)[“”]/g, (m, y) => quote(y)) : x; };
  const locale = () => LANGS[S.lang][1];
  const pname = i => S.game.players[i].name;

  /* ================================================================ card logic */
  function labelText(o) {
    const l = o[0];
    if (l && typeof l === 'object' && !Array.isArray(l)) return l.name ? tx(l.name) : '';
    return tx(l);
  }
  const labelImg = o => (o[0] && typeof o[0] === 'object' && !Array.isArray(o[0]) ? o[0] : null);
  const chLabel = (card, key) => { const c = card.ch.find(x => x[0] === key); return c ? chName(c) : key; };
  const chName = c => ((c[5] || {})[S.lang] || [S.lang === 'de' ? c[1] : c[2]])[0];

  function solution(card, i) {
    const o = card.o[i];
    switch (card.type) {
      case 'tf': return o[1] ? t('tTrue') : t('tFalse');
      case 'choice': return [].concat(o[1]).map(k => chLabel(card, k)).join(' / ');
      case 'rank': return `${t('rank')} ${i + 1}`;
      case 'num': return String(o[1]);
      case 'text': { const a = o[1][0]; return Array.isArray(a) ? tx(a) : a; }
    }
    return '';
  }
  const info = (card, i) => (card.type === 'rank' ? tx(card.o[i][1]) : tx(card.o[i][2]));
  function givenText(card, g) {
    if (card.type === 'tf') return g ? t('tTrue') : t('tFalse');
    if (card.type === 'rank') return `${t('rank')} ${g}`;
    return String(g) || t('loud');
  }
  const isDay = card => card.id.startsWith('day-'); // scheduled daily cards have the most forgiving check, nobody can overrule it there
  function judge(card, i, g) {
    const o = card.o[i];
    switch (card.type) {
      case 'tf': return g === !!o[1];
      case 'choice': return M.check(g, choiceAnswers(card, o[1])).ok;
      case 'rank': return Number(g) === i + 1;
      case 'num': if (isDay(card)) return M.number(g) === o[1]; { const n = parseInt(String(g).replace(/[^\d-]/g, ''), 10); return n === o[1]; }
      case 'text': return isDay(card) ? M.checkDaily(g, card, i).ok : M.check(g, flatAns(o[1]), labelText(o)).ok;
    }
    return false;
  }

  /* ================================================================ game logic */
  /* replays a round's log: points, status, and stats (correct, wrong, points lost, passes) per player */
  function analyze(log, n, absent) {
    const z = () => Array(n).fill(0);
    const pts = z(), right = z(), wrong = z(), lost = z(), passes = z(), st = Array(n).fill('in'), ans = {}, lostAt = {};
    for (const p of absent || []) st[p] = 'absent'; // online: joined later or already gone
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
  function derive(r) { return analyze(r.log, S.game.players.length, r.absent); }
  const okOf = e => (e.ov ? !e.auto : e.auto);

  /* cards about German words, TV or places: fine in German and English, left out in the other languages */
  const HOME = new Set((window.C11Words || {}).home || []);
  function seenList() { return store.get(SEEN) || []; }
  /* categories (cats.js); no choice = all of them mixed */
  const CATS = { ...(window.C11Cats || {}) }, CKEYS = Object.keys(CATS), CAT = {};
  for (const k of CKEYS) for (const id of CATS[k][3].split(/\s+/)) if (id) CAT[id] = k;
  const PKEYS = Object.keys(PARTY.packs); // topics of the party mode work like categories
  Object.assign(CATS, PARTY.packs);
  for (const c of PARTY.cards) CAT[c.id] = c.pack;
  const catName = k => tx([CATS[k][0], CATS[k][1]]), catTag = id => (CAT[id] ? `${CATS[CAT[id]][2]} ${catName(CAT[id])}` : '');
  /* difficulty (C11Level): e = very easy, h = very hard, everything else m = medium; an empty list = all levels (games from before) */
  const LEVELS = ['e', 'm', 'h'], LEVEL = {};
  for (const l of ['e', 'h']) for (const id of String((window.C11Level || {})[l] || '').split(/\s+/)) if (id) LEVEL[id] = l;
  const lvOf = id => LEVEL[id] || 'm', lvName = l => t({ e: 'lvE', m: 'lvM', h: 'lvH' }[l]), cleanLv = v => (Array.isArray(v) ? LEVELS.filter(l => v.includes(l)) : []);
  const myLv = () => (Array.isArray(S.setup.lv) ? cleanLv(S.setup.lv) : ['m']); // only medium unless somebody wants it otherwise
  const cleanCats = v => (Array.isArray(v) ? [...CKEYS, ...PKEYS].filter(k => v.includes(k)) : []);
  const homey = () => [S.lang, ...(net ? net.room.members.map(m => m.lang) : [])].every(l => !l || l === 'de' || l === 'en');
  const deckFor = (cats, mode, lv) => (mode === 'party' ? PARTY.cards.filter(c => !cats || !cats.length || cats.includes(c.pack)) : CARDS).filter(c => (homey() || !HOME.has(c.id)) && (!cats || !cats.length || cats.includes(CAT[c.id])) && (mode === 'party' || !lv || !lv.length || lv.includes(lvOf(c.id))));
  const liveCats = () => CKEYS.filter(k => deckFor([k]).length); // some categories have no cards in some languages
  /* what the setup form or the lobby says: game type, categories or topics, seconds per answer (0 = no limit) */
  const cleanMode = v => (v === 'party' && PKEYS.length ? 'party' : 'quiz'), cleanLimit = v => Math.max(0, Math.min(600, Math.trunc(Number(v)) || 0));
  const packKeys = online => PKEYS.filter(k => !(online && CATS[k][5])); // acting things out needs everybody in one room
  const myPacks = online => cleanCats(S.setup.packs || PKEYS.filter(k => !CATS[k][4])).filter(k => packKeys(online).includes(k)); // adult topics only when chosen
  const chosen = (online = !!net) => (cleanMode(S.setup.mode) === 'party' ? myPacks(online) : S.setup.pick ? cleanCats(S.setup.cats).filter(k => liveCats().includes(k)) : []);
  const opts = (online = !!net) => ({ mode: cleanMode(S.setup.mode), cats: chosen(online), lv: cleanMode(S.setup.mode) === 'party' ? [] : myLv(), limit: cleanLimit(S.setup.limit), ...(online ? { live: !!S.setup.live } : {}) });
  function drawCard(avoid) {
    let seen = seenList().filter(id => BY[id]);
    const { cats, mode, lv } = S.game || {}, other = l => l.filter(c => c.id !== avoid);
    let fits = other(deckFor(cats, mode, lv));
    if (!fits.length) fits = other(deckFor(cats, mode)); // too few cards of that level, e.g. after changing the language
    if (!fits.length) fits = other(deckFor(null, mode));
    let pool = fits.filter(c => !seen.includes(c.id));
    if (!pool.length) { seen = seen.filter(id => !fits.some(c => c.id === id)); pool = fits; }
    const c = pool[Math.floor(Math.random() * pool.length)];
    seen.push(c.id); store.set(SEEN, seen);
    return c;
  }
  function newRound() {
    const g = S.game;
    const prev = g.round ? g.round.cardId : null;
    g.roundNo = (g.roundNo || 0) + 1;
    const absent = net ? seatPlayers() : [];
    g.starter = g.round ? (g.starter + 1) % g.players.length : g.starter;
    for (let k = 0; k < g.players.length && absent.includes(g.starter); k++) g.starter = (g.starter + 1) % g.players.length;
    const c = drawCard(prev);
    g.round = { cardId: c.id, pos: shuffle([...Array(N).keys()]), log: [], turn: g.starter, base: g.players.map(p => p.score), done: false, pending: null, absent, since: Date.now() };
    if (net) g.round.openAt = Date.now() + SKIP_MS;
  }
  function startGame(names) {
    S.game = { players: names.map(name => ({ name, score: 0 })), target: S.setup.target, ...opts(), roundNo: 0, starter: Math.floor(Math.random() * names.length), round: null, over: false };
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
    r.since = Date.now();
  }
  /* how long somebody thought about an answer; r.since = when their turn began. Very long means the game was left lying around: not counted */
  const thought = r => { const ms = Date.now() - r.since; return ms >= 0 && ms <= 300000 ? ms : null; };
  let away = 0;
  function clock() { // the clock of the one-device game stands still while nobody is looking at it
    const r = !net && S.game && S.game.round;
    if (document.hidden || view !== 'play') away = away || Date.now();
    else if (away) { if (r && r.since) r.since += Math.max(0, Date.now() - Math.max(away, r.since)); away = 0; }
  }
  /* time limit: who takes too long has passed. Guests get the time left from the host, clocks differ. */
  function timeLeft() {
    const g = S.game, r = g && g.round;
    if (!r || g.over || !g.limit || r.done || r.pending != null || g.vote || r.held || (modal && modal.said)) return null;
    if (net && net.role !== 'host') return net.dead ? net.dead - Date.now() : null;
    return g.limit * 1000 - ((!net && away ? away : Date.now()) - r.since);
  }
  const tlHtml = () => (S.game.limit ? '<div class="tl" data-tl hidden><i></i><b></b></div>' : '');
  function limitTick() {
    const g = S.game, ms = timeLeft();
    document.querySelectorAll('[data-tl]').forEach(el => {
      el.hidden = ms == null; if (ms == null) return;
      const n = Math.max(0, Math.min(g.limit, Math.ceil(ms / 1000)));
      el.firstChild.style.width = Math.max(0, Math.min(100, ms / g.limit / 10)) + '%'; el.lastChild.textContent = n > 99 ? mmss(n * 1000) : `${n} s`; el.classList.toggle('hurry', n <= 5);
    });
    if (ms == null || ms > 0 || (!net && away)) return;
    const mine = net && g.round.turn === myP();
    if (net && net.role !== 'host') { if (mine && net.late !== stamp()) { net.late = stamp(); if (modal && modal.type === 'answer') modal = null; render(); } return; }
    if (net && !mine && ms > -1500) return; // the answer may still be on its way
    const r = g.round;
    if (modal && modal.type === 'answer') modal = null;
    r.look = null; r.log.push({ t: 'p', p: r.turn, turn: r.turn, out: true });
    advance(r.turn); save(); render();
    if (r.done) setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  setInterval(limitTick, 200);
  /* news everybody should notice: somebody passed, somebody's time ran out, it is your turn */
  function flash(icon, big, small, color) {
    let box = document.getElementById('news');
    if (!box) { box = document.createElement('div'); box.id = 'news'; box.setAttribute('role', 'status'); document.body.appendChild(box); }
    const el = document.createElement('div'); el.className = 'flash'; el.style.setProperty('--pc', color);
    el.innerHTML = `<span aria-hidden="true">${icon}</span><div><b>${esc(big)}</b>${small ? `<small>${esc(small)}</small>` : ''}</div>`;
    box.appendChild(el); while (box.children.length > 3) box.firstChild.remove();
    setTimeout(() => el.remove(), 3600);
  }
  let newsAt = null; // how far this device has told the news
  function news() {
    const g = S.game, r = g && g.round, was = newsAt;
    if (!r || g.over) { newsAt = null; return; }
    const id = [g.gid || '', g.roundNo, r.cardId].join(), n = r.log.length, turn = r.done || r.pending != null || r.held ? -1 : r.turn, d = derive(r);
    newsAt = { id, n, turn };
    if (view !== 'play') return; // told when it happens, not later
    for (let i = !was ? n : was.id === id ? was.n : 0; i < n; i++) {
      const e = r.log[i]; if (e.gone) continue;
      if (e.t === 'a') { if (hides(e)) { const c = BY[r.cardId], ok = okOf(e), pt = c.type === 'party'; flash(pt ? (ok ? '👍' : '👎') : ok ? '✓' : '✗', `${pname(e.p)}: ${labelText(c.o[e.i]) || t('option') + ' ' + (r.pos.indexOf(e.i) + 1)}`, `${quote(givenText(c, e.g))} · ${t(pt ? (ok ? 'counts' : 'countsNot') : ok ? 'correct' : 'wrong')}`, col(e.p)); } continue; }
      if (e.t !== 'p') continue;
      const kept = d.banked[e.p] ? `+${d.banked[e.p]} ${t(d.banked[e.p] === 1 ? 'point1' : 'points')}` : '';
      if (e.out) flash('⌛', `${pname(e.p)}: ${t('timeUp')}`, [t('autoPass'), kept].filter(Boolean).join(' · '), col(e.p));
      else flash('✋', `${pname(e.p)} ${t('passes')}`, kept, col(e.p));
    }
    if (net && turn >= 0 && turn === myP() && !(was && was.id === id && was.turn === turn)) {
      if (!shown) flash('👉', t('yours'), '', col(turn));
      try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(180); } catch (e) { /* not allowed here */ }
    }
  }
  function judged(a) { // party mode on one device: the group has decided, no extra dialog
    const p = S.game.round.turn; doAnswer(a.i, a.g, a.ok, a.ms); closeVerdict();
    toast(a.ok ? `👍 ${pname(p)}: +1` : `👎 ${pname(p)}: ${t('out')}`);
  }
  function doAnswer(i, g, ok, ms) {
    const r = S.game.round, card = BY[r.cardId];
    r.log.push({ t: 'a', p: r.turn, i, g, auto: judge(card, i, g) || ok === true, ov: false, turn: r.turn, ms: ms === undefined ? thought(r) : ms });
    if (net) { // the answer that ends the round waits for its author: the solutions show after that, and it can still be overruled
      modal = null;
      if (derive(r).over) r.pending = r.log.length - 1; else { advance(r.turn); r.since += VIEW_MS; }
    } else { r.pending = r.log.length - 1; modal = { type: 'verdict' }; }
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
    r.turn = e.turn; r.done = false; r.pending = null; r.look = null; r.since = Date.now(); modal = null;
    derive(r);
    save(); render();
  }
  function skipCard() {
    const r = S.game.round;
    if (r.log.length) return;
    const c = drawCard(r.cardId);
    r.cardId = c.id; r.pos = shuffle([...Array(N).keys()]); r.since = Date.now();
    save(); render();
  }
  function stopRound() { // whoever is still in keeps the points of the round
    delete S.game.vote; modal = null;
    Object.assign(S.game.round, { held: null, pending: null, look: null, done: true, turn: -1 });
    save(); render();
    setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  function finishRound(stop) { // stop = the game ends here, whoever is in the lead wins
    const g = S.game, r = g.round, d = derive(r);
    const neu = g.next; delete g.next; // settings changed in between: the goal counts now, the rest from the next card on
    if (neu && !stop) g.target = neu.target;
    if (stop) { delete g.vote; modal = null; Object.assign(r, { held: null, pending: null, look: null, done: true, turn: -1 }); }
    g.players.forEach((p, i) => { p.score = r.base[i] + d.banked[i]; });
    if (r.log.length || !stop) (g.history = g.history || []).push({ no: g.roundNo, cardId: r.cardId, log: JSON.parse(JSON.stringify(r.log)), n: g.players.length, absent: r.absent || [] });
    const here = g.players.map((p, i) => i).filter(i => isMember(i));
    const top = Math.max(...here.map(i => g.players[i].score));
    const leaders = here.filter(i => g.players[i].score === top);
    if (stop && !(g.history || []).length) { S.game = null; save(); render(); return; } // nothing was played yet
    if (stop || (top >= g.target && leaders.length === 1)) { g.over = true; g.winner = leaders[0]; g.tie = leaders.length > 1; save(); render(); window.scrollTo({ top: 0 }); return; }
    g.tieNote = top >= g.target && leaders.length > 1;
    if (neu) Object.assign(g, neu);
    newRound(); save(); render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ================================================================ rendering */
  const app = document.getElementById('app');
  const meta = document.getElementById('meta');
  const ov = document.getElementById('modal');

  function render() {
    clock();
    if (net) newViews();
    document.body.classList.remove('myturn');
    document.documentElement.lang = S.lang;
    document.getElementById('bLang').textContent = S.lang.toUpperCase();
    document.getElementById('bLang').setAttribute('aria-label', `${t('lang')}: ${LANGS[S.lang][0]}`);
    document.getElementById('bMenu').textContent = t('menu');
    const bU = document.getElementById('bUndo'), daily0 = view === 'daily' && !spinning && !dRec(dDay());
    if (daily0) view = 'home';
    const playing = view === 'play';
    bU.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5 4 10l5 5M4 10h10a5.5 5.500 0 0 1 0 11h-3"/></svg><span>${t('undo')}</span>`; bU.setAttribute('aria-label', t('undo'));
    avatar();
    document.body.dataset.view = view;
    const about = document.getElementById('about'); // text below the menu, written in the language of the page
    if (about) about.hidden = view !== 'home' || S.lang !== PAGE;
    try { sessionStorage.setItem('clever11.view', view); } catch (e) { /* storage unavailable */ }
    const g = S.game;
    bU.hidden = !(playing && g && !g.over);
    bU.disabled = !(g && g.round && (net ? mayPropose('undo') : g.round.log.length));
    const bR = document.getElementById('bRoom');
    bR.hidden = !(playing && net && g); bR.textContent = t('room');
    const openRecap = [...app.querySelectorAll('.recap details')].map(d => d.open);
    if (view === 'home') renderHome();
    else if (view === 'daily') renderDaily();
    else if (view === 'profile') { if (!document.activeElement || document.activeElement.id !== 'pName') renderProfile(); } // room news must not interrupt typing
    else if (view === 'rank' && CLOUD) renderRank();
    else if (view === 'online' && !net) { meta.textContent = ''; renderSetup(true); }
    else if (net && !g) { meta.textContent = ''; renderLobby(); }
    else if (!g) { meta.textContent = ''; renderSetup(); }
    else if (g.over) { meta.textContent = ''; renderWinner(); }
    else renderGame();
    if (net && net.fast) setTimeout(() => net && fastTick());
    if (view === 'play' && g) { limitTick(); }
    if (net) { app.querySelectorAll('.recap details').forEach((d, i) => { d.open = !!openRecap[i]; }); netRendered(); }
    dSeen = dKey();
    document.title = net && g && !g.over && canPlay() ? '▶ ' + t('yours') + ' – Clever11' : TITLE;
    renderModal();
    news();
  }

  function renderSetup(online) {
    const s = S.setup;
    while (s.names.length < s.n) s.names.push('');
    const deck = online ? deckFor() : deckFor(chosen(), cleanMode(S.setup.mode), myLv()), seen = new Set(seenList()), left = deck.filter(c => !seen.has(c.id)).length;
    app.innerHTML = `
      <section>
        <form class="panel lobby" id="setupForm">
          <h2>${online ? t('online') : t('oneDevice')}</h2>
          ${online ? onlineForm() : `<div class="row"><span class="lbl">${t('players')}</span>
            <div class="stepper"><button type="button" id="pMinus" aria-label="−">−</button><output id="pN">${s.n}</output><button type="button" id="pPlus" aria-label="+">+</button></div></div>
          <div class="names">${Array.from({ length: s.n }, (_, i) => `
            <label class="name"><span class="dot" style="background:${col(i)}"></span>
              <input data-i="${i}" maxlength="18" value="${esc(s.names[i] || '')}" placeholder="${t('player')} ${i + 1}" autocomplete="off"></label>`).join('')}
          </div>
          <div class="row"><span class="lbl">${t('target')}</span>
            <div class="chips">${[10, 15, 20, 30, 50].map(v => `<button type="button" class="chip" data-target="${v}" aria-pressed="${s.target === v}">${v}</button>`).join('')}
              <input type="number" id="tCustom" min="3" max="500" value="${s.target}" aria-label="${t('target')}"> <span>${t('points')}</span></div></div>
          ${optsHtml(true, opts())}
          <button class="go" type="submit" ${noneChosen() ? 'disabled' : ''}>${t('start')}</button>`}
          <div class="sub"><button type="button" class="link" data-open="rules">${t('rules')}</button>
            <span>${left} / ${deck.length} ${t('cardsLeft')}</span>
            <button type="button" class="link" id="resetDeck">${t('resetDeck')}</button></div>
        </form>
      </section>`;
    app.querySelector('#resetDeck').onclick = () => { store.set(SEEN, []); render(); toast(t('deckReset')); };
    app.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { modal = { type: b.dataset.open }; renderModal(); });
    if (online) return wireOnlineForm();
    wireCats();
    app.querySelector('#pMinus').onclick = () => { if (s.n > 2) { s.n--; s.names.length = s.n; save(); render(); } };
    app.querySelector('#pPlus').onclick = () => { if (s.n < 8) { s.n++; save(); render(); } };
    app.querySelectorAll('.names input').forEach(inp => inp.oninput = () => { s.names[+inp.dataset.i] = inp.value; save(); });
    app.querySelectorAll('[data-target]').forEach(b => b.onclick = () => { s.target = +b.dataset.target; save(); render(); });
    app.querySelector('#tCustom').onchange = e => { s.target = clampTarget(e.target.value); save(); render(); };
    app.querySelector('#setupForm').onsubmit = e => {
      e.preventDefault();
      if (noneChosen()) return;
      const names = Array.from({ length: s.n }, (_, i) => (s.names[i] || '').trim() || `${t('player')} ${i + 1}`);
      startGame(names);
    };
  }

  /* game type, questions, time limit; edit = false: just say what the host picked */
  const LIMITS = [0, 10, 15, 20, 30, 45, 60, 90, 120, 180, 300];
  function optsHtml(edit, R) {
    const mode = cleanMode(R.mode), lim = cleanLimit(R.limit), name = v => (!v ? t('limOff') : v < 120 || v % 60 ? `${v} s` : `${v / 60} min`);
    if (!edit) return `<div class="row"><span class="lbl">${t('mode')}</span><b>${t(mode)}</b></div>${mode === 'party' ? '' : `<div class="row"><span class="lbl">${t('lvL')}</span><b>${(cleanLv(R.lv).length ? cleanLv(R.lv) : LEVELS).map(lvName).join(' · ')}</b></div>`}${catsHtml(false, cleanCats(R.cats), mode)}<div class="row"><span class="lbl">${t('limitL')}</span><b>${name(lim)}</b></div>${net ? `<div class="row"><span class="lbl">${t('liveL')}</span><b>${t(R.live ? 'liveOn' : 'liveOff')}</b></div>` : ''}`;
    return `${PKEYS.length ? `<div class="row"><span class="lbl">${t('mode')}</span><div class="seg mix" role="group" aria-label="${t('mode')}">${['quiz', 'party'].map(m => `<button type="button" data-mode="${m}" aria-pressed="${m === mode}">${t(m)}</button>`).join('')}</div></div>
      <p class="note catsum">${t(mode + 'Note')}</p>` : ''}
      ${mode === 'party' ? '' : `<div class="row"><span class="lbl" id="lvl">${t('lvL')}</span><div class="chips lvs" role="group" aria-labelledby="lvl">${LEVELS.map(l => `<button type="button" class="chip" data-lv="${l}" aria-pressed="${myLv().includes(l)}">${lvName(l)} <small>${deckFor(chosen(), mode, [l]).length}</small></button>`).join('')}</div></div>`}
      ${catsHtml(true, null, mode)}
      <div class="row"><span class="lbl">${t('limitL')}</span><div class="chips">${LIMITS.map(v => `<button type="button" class="chip" data-lim="${v}" aria-pressed="${v === lim}">${name(v)}</button>`).join('')}</div></div>
      ${lim ? `<p class="note catsum">${t('limNote')}</p>` : ''}
      ${net ? `<div class="row"><span class="lbl">${t('liveL')}</span><div class="seg mix" role="group" aria-label="${t('liveL')}">${[0, 1].map(v => `<button type="button" data-live="${v || ''}" aria-pressed="${!!v === !!R.live}">${t(v ? 'liveOn' : 'liveOff')}</button>`).join('')}</div></div>
      <p class="note catsum">${t('liveNote')}</p>` : ''}`;
  }
  function catsHtml(edit, now, mode) {
    const chips = (keys, mine) => `<div class="cats">${keys.map(k => `<button type="button" class="cat" data-cat="${k}" aria-pressed="${mine.includes(k)}"><span aria-hidden="true">${CATS[k][2]}</span><b>${esc(catName(k))}</b><small>${myLv().length || mode === 'party' ? deckFor([k], mode, myLv()).length : 0}</small></button>`).join('')}</div>`;
    if (mode === 'party') {
      if (!edit) return `<div class="row"><span class="lbl">${t('topics')}</span><b>${now.map(k => `<span class="cattag">${CATS[k][2]} ${esc(catName(k))}</span>`).join(' ')}</b></div>`;
      const mine = myPacks(!!net);
      return `<span class="lbl">${t('topics')}</span>${chips(packKeys(!!net), mine)}<p class="note catsum" role="status">${mine.length ? `${deckFor(mine, mode).length} ${t('prompts')}` : t('topicNone')}</p>`;
    }
    const n = l => deckFor(l, mode, myLv()).length, q = l => `${n(l)} ${t(n(l) === 1 ? 'qN1' : 'qN')}`;
    if (!edit) return `<div class="row"><span class="lbl">${t('questions')}</span><b>${now.length ? now.map(k => `<span class="cattag">${CATS[k][2]} ${esc(catName(k))}</span>`).join(' ') : t('mixAll')}</b></div>`;
    const pick = !!S.setup.pick, mine = cleanCats(S.setup.cats);
    return `<div class="row"><span class="lbl">${t('questions')}</span>
        <div class="seg mix" role="group" aria-label="${t('questions')}"><button type="button" data-mix="" aria-pressed="${!pick}">${t('mixAll')}</button><button type="button" data-mix="1" aria-pressed="${pick}">${t('mixPick')}</button></div></div>
      ${pick ? chips(liveCats(), mine) : ''}
      <p class="note catsum" role="status">${!myLv().length ? t('lvNone') : pick ? (mine.length ? `${mine.length} ${t(mine.length === 1 ? 'cat1' : 'catN')} · ${q(mine)}` : t('catNone')) : `${t('mixNote').replace('{n}', liveCats().length)} · ${q()}`}</p>`;
  }
  function wireCats(done, root = app) {
    const set = (sel, change) => { change(); if (done) done(); save(); render(); root.querySelector(sel)?.focus({ preventScroll: true }); };
    root.querySelectorAll('[data-mix]').forEach(b => b.onclick = () => set(`[data-mix="${b.dataset.mix}"]`, () => { S.setup.pick = !!b.dataset.mix; }));
    root.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => set(`[data-lv="${b.dataset.lv}"]`, () => { const l = b.dataset.lv, m = myLv(); S.setup.lv = m.includes(l) ? m.filter(x => x !== l) : cleanLv([...m, l]); }));
    root.querySelectorAll('[data-cat]').forEach(b => b.onclick = () => set(`[data-cat="${b.dataset.cat}"]`, () => { const k = b.dataset.cat, party = PKEYS.includes(k), l = party ? myPacks() : cleanCats(S.setup.cats); S.setup[party ? 'packs' : 'cats'] = l.includes(k) ? l.filter(x => x !== k) : [...l, k]; }));
    root.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => set(`[data-mode="${b.dataset.mode}"]`, () => { S.setup.mode = b.dataset.mode; }));
    root.querySelectorAll('[data-lim]').forEach(b => b.onclick = () => set(`[data-lim="${b.dataset.lim}"]`, () => { S.setup.limit = +b.dataset.lim; }));
    root.querySelectorAll('[data-live]').forEach(b => b.onclick = () => set(`[data-live="${b.dataset.live}"]`, () => { S.setup.live = !!b.dataset.live; }));
  }
  const noneChosen = () => { const party = cleanMode(S.setup.mode) === 'party'; return (party || !!S.setup.pick) && !chosen().length || !party && !(myLv().length && deckFor(chosen(), 'quiz', myLv()).length); };

  const clampTarget = v => Math.max(3, Math.min(500, parseInt(v, 10) || 30));
  function heroWheel() {
    const paths = SLICE.map((c, k) => `<path d="${slicePath(k, 98, 34)}" fill="${c}"/>`).join('');
    return `<svg class="mini" viewBox="-100 -100 200 200" aria-hidden="true">${paths}<circle r="31" fill="var(--hub)"/><text y="9" text-anchor="middle" class="minitxt">11</text></svg>`;
  }
  function slicePath(k, R, r) {
    const a0 = (-90 + k * 360 / N) * Math.PI / 180, a1 = (-90 + (k + 1) * 360 / N) * Math.PI / 180;
    const p = (rad, a) => `${(rad * Math.cos(a)).toFixed(2)} ${(rad * Math.sin(a)).toFixed(2)}`;
    return `M${p(r, a0)} L${p(R, a0)} A${R} ${R} 0 0 1 ${p(R, a1)} L${p(r, a1)} A${r} ${r} 0 0 0 ${p(r, a0)} Z`;
  }

  let turnKey = '';
  function renderGame() {
    const g = S.game, r = g.round, card = BY[r.cardId], d = derive(r);
    meta.innerHTML = `${t('round')} ${g.roundNo} · ${t('goal')} ${g.target}`;
    const typeLabel = { tf: t('tf'), choice: t('text'), rank: t('rankT'), text: t('text'), num: t('num'), party: t('partyT') }[card.type], party = card.type === 'party';
    const alone = !r.done && d.st.filter(x => x === 'in').length === 1 && g.players.length > 1;

    const waitChip = m => `<li class="pl out" style="--pc:var(--line)"><span class="pn">${esc(m.name)}</span><span class="pb">${t('nextIn')}</span></li>`;
    const play = canPlay(), off = i => net && !memberOf(i)?.on;
    const chips = g.players.map((p, i) => {
      if (!isMember(i)) return '';
      if (d.st[i] === 'absent') return waitChip(p);
      const shown = r.base[i] + (r.done || d.st[i] === 'passed' ? d.banked[i] : 0);
      const st = d.st[i];
      const cls = [r.turn === i && !r.done ? 'now' : '', r.done && st === 'passed' ? '' : st].join(' ');
      const badge = r.done ? '' : st === 'passed' ? (r.log.some(e => e.out && e.p === i) ? '⌛ ' : '✋ ') + t('passed') : st === 'out' ? '✗ ' + t('out') : (r.turn === i && r.pending == null ? '▶ ' + t('turn') : '');
      const note = [badge, off(i) ? t('offline') : ''].filter(Boolean).join(' · ');
      const pct = Math.min(100, Math.round(shown / g.target * 100));
      return `<li class="pl ${cls}" style="--pc:${col(i)}">
        <span class="pn">${esc(p.name)}${net && p.id === net.id ? ` <small>(${t('you')})</small>` : ''}</span>
        <span class="ps">${shown}${d.pts[i] && st !== 'passed' && !r.done ? `<em>+${d.pts[i]}</em>` : ''}</span>
        <span class="pb">${esc(note)}</span>
        <span class="bar"><i style="width:${pct}%"></i></span></li>`;
    }).join('') + waitingMembers().map(waitChip).join('');

    const wheel = wheelHtml(card, r.pos, oi => {
      const e = d.ans[oi];
      return { e: e && { ok: okOf(e), void: e.void, who: e.p }, click: play && !e, sol: party ? !!(e && e.g) : !!e || r.done, say: e && e.g,
        cls: e ? (e.void ? 'void' : okOf(e) ? 'ok' : 'bad') : r.done ? (party ? 'idle' : 'rev') : (play ? 'open' : 'idle') + (net && r.look === oi ? ' look' : '') };
    });

    let hub;
    if (r.done) hub = `<div class="hub"><strong>${t('roundOver')}</strong>${isHost() ? `<button class="hubbtn" id="hubNext">${t('nextRound')}</button>` : `<span class="hw">${t('waitHost')}</span>`}</div>`;
    else if (net && r.pending != null) hub = `<div class="hub"><strong>${t('roundOver')}</strong>${isHost() || r.log[r.pending].p === myP() ? `<button class="hubbtn" id="hubEnd">${t('next')}</button>` : ''}</div>`;
    else hub = `<div class="hub" style="--pc:${col(r.turn)}"><span class="hn">${esc(pname(r.turn))}</span>
        <span class="hp">+${d.pts[r.turn]}</span>${play ? `<button class="hubbtn" id="hubPass">${t('pass')}</button>`
          : net && isHost() && r.pending == null && off(r.turn) ? `<button class="hubbtn" id="hubForce">${t('forcePass')}</button>` : `<span class="hw">${off(r.turn) ? t('offline') : r.held ? t('answered') : t('thinking')}</span>`}</div>`;

    let status = '';
    const going = !r.done && r.pending == null, me = net && r.turn === myP(), tkey = [g.gid || '', g.roundNo, r.turn].join(), pop = going && tkey !== turnKey;
    turnKey = going ? tkey : '';
    document.body.classList.toggle('myturn', !!(going && me)); if (going) document.body.style.setProperty('--turn', col(r.turn));
    if (!r.done) status = alone ? `<b>${esc(pname(r.turn))}</b> ${esc(t('alone'))}` : play ? esc(t('pick')) : '';
    if (net && !r.done) {
      const lk = !play && r.look != null && card.o[r.look] ? labelText(card.o[r.look]) || t('option') + ' ' + (r.pos.indexOf(r.look) + 1) : '';
      if (lk) status = `<b>${esc(pname(r.turn))}</b> ${esc(t('looksAt'))}: <b>${esc(lk)}</b>`;
      if (r.pending != null) status = esc(t('waitFor').replace('{n}', pname(r.log[r.pending].p)));
      if (r.held) status = `<b>${esc(pname(r.held.p))}</b> ${esc(t('heldBy'))}`;
      if (net.out) status = esc(t('sending'));
    }
    if (net && (myP() < 0 || d.st[myP()] === 'absent')) status += '<br>' + esc(t('watching'));
    if (g.tieNote && !r.log.length) status = esc(t('winsTie')) + '<br>' + status;

    app.innerHTML = `
      <section class="game">
        <ul class="players">${chips}</ul>
        <div class="qcard">
          ${going ? `<p class="turnbar${me ? ' me' : ''}${pop ? ' pop' : ''}" style="--pc:${col(r.turn)}"><span aria-hidden="true">${me ? '👉' : '▶'}</span> ${me ? esc(t('yours')) : `<b>${esc(pname(r.turn))}</b> ${esc(r.held ? t('answered') : t('turn'))}`}</p>` : ''}
          <p class="qtype">${CAT[card.id] ? `<span class="qcat">${esc(catTag(card.id))}${LEVEL[card.id] ? ` · ${esc(lvName(LEVEL[card.id]))}` : ''}</span>` : ''}${esc(typeLabel)}</p>
          <h2 class="q">${esc(tx(card.q))}</h2>
          ${card.hint ? `<p class="hint">${esc(tx(card.hint))}</p>` : ''}
          ${r.done ? '' : tlHtml()}
          ${net && g.live && !r.done && r.pending == null && r.turn !== myP() ? liveHtml(card, r) : ''}
          ${(net ? mayPropose('skip') : !r.log.length && !r.done) ? `<button class="skip" id="bSkip" title="${esc(t('skipHint'))}">${t('skip')}${net ? ` (${t('byVote')})<span id="skLeft"></span>` : ''}</button>` : ''}
        </div>
        <div class="wheelwrap"><div class="wheel${going ? ' turn' : ''}" style="--pc:${going ? col(r.turn) : 'var(--line)'}" id="wheel">
          ${wheel}${hub}
        </div></div>
        <p class="status" aria-live="polite">${status}</p>
        ${r.done ? summaryHtml(card, d) : logHtml(card, r)}
      </section>`;
    sizeWheel();
    wireSlices(i => { modal = { type: 'answer', i, card: card.id }; sendLook(i); renderModal(); });
    app.querySelector('#hubPass')?.addEventListener('click', () => act({ k: 'pass' }));
    app.querySelector('#hubEnd')?.addEventListener('click', () => act({ k: 'next' }));
    app.querySelector('#hubForce')?.addEventListener('click', () => act({ k: 'force' }));
    app.querySelector('#hubNext')?.addEventListener('click', () => act({ k: 'round' }));
    app.querySelector('#sumNext')?.addEventListener('click', () => act({ k: 'round' }));
    app.querySelectorAll('[data-dlg]').forEach(b => b.onclick = () => openDlg(b.dataset.dlg));
    app.querySelector('#bSkip')?.addEventListener('click', () => act({ k: 'propose', v: 'skip' }));
    app.querySelectorAll('[data-log]').forEach(b => b.onclick = () => { modal = { type: 'verdict', no: g.roundNo, i: +b.dataset.log, again: true }; renderModal(); });
    wireHide(app);
    app.querySelectorAll('[data-flip]').forEach(b => b.onclick = () => act({ k: 'propose', v: 'flip', x: +b.dataset.flip }));
  }
  /* the wheel itself; look(i) says how slice i is shown: {cls, click, e: {ok, void, who}, sol} */
  function wheelHtml(card, pos, look, extra) { // look: how slice i is drawn; pc (0 to 1) = filled from the middle up to there, with the number at the rim
    const at = pos.map(look), edge = p => 33 + 66 * p;
    const fills = pos.map((oi, k) => (at[k].pc > 0 ? `<path d="${slicePath(k, +edge(at[k].pc).toFixed(2), 33)}" fill="${SLICE[k]}" class="fill" style="--s:${(33 / edge(at[k].pc)).toFixed(3)};--k:${k}" aria-hidden="true"/>` : '')).join('');
    const rim = pos.map((oi, k) => { const a = (-90 + (k + 0.5) * 360 / N) * Math.PI / 180; return at[k].pc == null ? '' : `<span class="pcn" style="left:${(50 + 44.6 * Math.cos(a)).toFixed(2)}%;top:${(50 + 44.6 * Math.sin(a)).toFixed(2)}%">${percent(at[k].pc)}</span>`; }).join('');
    const lines = rim && `<path d="${pos.map((oi, k) => slicePath(k, 99, 33)).join(' ')}" class="edges"/>`;
    const slices = pos.map((oi, k) => `<path d="${slicePath(k, 99, 33)}" fill="${SLICE[k]}" class="sl ${at[k].cls}" data-o="${oi}" ${at[k].click ? `tabindex="0" role="button" aria-label="${esc(labelImg(card.o[oi]) && card.type === 'text' ? t('option') + ' ' + (k + 1) : labelText(card.o[oi]))}"` : 'aria-hidden="true"'}/>`).join('');
    const labels = pos.map((oi, k) => {
      const o = card.o[oi], { e, sol, cls } = at[k], img = labelImg(o), txt = soft(labelText(o));
      const a = (-90 + (k + 0.5) * 360 / N) * Math.PI / 180, far = at[k].pc == null ? 33.2 : 30.5, x = 50 + far * Math.cos(a), y = 50 + far * Math.sin(a);
      const mark = !e || e.void ? '' : e.ok ? '<b class="mk ok">✓</b>' : '<b class="mk bad">✗</b>';
      const who = e && e.who != null ? `<i class="who" style="background:${col(e.who)}" title="${esc(pname(e.who))}"></i>` : '';
      const body = img ? `<img src="${ROOT}${esc(img.img)}" alt="" class="${img.img.includes('flag-') ? 'flag' : 'photo'}" draggable="false">` : `<span class="lt" style="font-size:${fit(txt)}em">${esc(txt)}</span>`;
      return `<div class="lab ${sol ? 'has' : ''}${/just/.test(cls) ? ' just' : ''}" style="left:${x}%;top:${y}%;--k:${k}">${who}${mark}${body}${sol ? `<span class="sol">${card.type === 'party' ? esc(at[k].say.length > 26 ? at[k].say.slice(0, 25) + '…' : at[k].say) : solHtml(card, oi)}</span>` : ''}</div>`;
    }).join('');
    return `<svg viewBox="-100 -100 200 200" class="wsvg">${slices}${fills}${lines}<circle r="33" class="hubbg"/>${extra || ''}</svg>${labels}${rim}`;
  }
  function wireSlices(open) {
    app.querySelectorAll('.sl.open').forEach(p => {
      const go1 = () => open(+p.dataset.o);
      p.addEventListener('click', go1);
      p.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go1(); } });
    });
  }
  /* label size on the wheel: long texts get smaller, and the longest word has to fit on one line */
  /* where very long German compounds may break */
  const SHY = 'Welt|gesundheits|organisation Welt|raum|organisation Unabhängigkeits|krieg Völker|schlacht|denkmal Wind|geschwindigkeit Welt|handels|organisation Unabhängigkeits|erklärung Bundes|verfassungs|gericht Hoch|geschwindigkeits|zug Höchst|geschwindigkeit Rettungs|dienst Ober|schenkel|knochen Bevölkerungs|reichstes Rekord|tor|schütze Welt|meisterschaften Vier|schanzen|tournee Sommer|nachts|traum Gleich|gewichts|sinns Verbrennungs|motor Flüchtlings|hilfs|werk Selbst|zündender Sommer|sonnen|wende Nord|halbkugel Blech|blas|instrument Holz|blas|instrument Quetsch|kommode Hohenzollern|brücke Regenbogen|brücke Wieder|vereinigung Zwillings|schwester'
    .split(' ').map(w => [w.replaceAll('|', ''), w.replaceAll('|', '\u00AD')]);
  const soft = s => { if (s.length > 14) for (const [a, b] of SHY) if (s.includes(a)) s = s.replaceAll(a, b); return s.replace(/\/(?=\p{L})/gu, '/\u200B'); };
  const LABEL_EM = 6.55; // width of a label in units of the wheel's font size
  const ruler = document.createElement('canvas').getContext('2d');
  function fit(s) {
    const n = s.length, byLength = n > 34 ? 0.72 : n > 24 ? 0.8 : n > 15 ? 0.9 : 1;
    ruler.font = '800 100px Nunito, sans-serif';
    const widest = Math.max(...s.split(/\s+|\u200B|(?<=[-–\u00AD])/).map(w => ruler.measureText(w.replace('\u00AD', '-')).width / 100));
    return Math.max(0.66, Math.min(byLength, LABEL_EM / widest)).toFixed(3);
  }
  function solHtml(card, i) {
    if (card.type === 'choice' && card.ch[0][3]) {
      return [].concat(card.o[i][1]).map(k => { const c = card.ch.find(x => x[0] === k); return `<i class="sw" style="background:${c[3]}"></i>${esc(chName(c))}`; }).join(' ');
    }
    const s = card.type === 'rank' ? `#${i + 1}` : solution(card, i);
    const inf = card.type === 'rank' ? ` · ${tx(card.o[i][1])}` : '';
    return esc(s + inf);
  }
  function sizeWheel() {
    const w = document.getElementById('wheel');
    if (!w) return;
    const set = () => { w.style.setProperty('--w', w.clientWidth + 'px'); w.parentNode.style.position = w.clientHeight > innerHeight - 24 ? 'static' : ''; }; // a wheel taller than the window has to scroll along
    set();
    if (!sizeWheel.ro) sizeWheel.ro = new ResizeObserver(() => sizeWheel.set());
    sizeWheel.set = set; sizeWheel.ro.disconnect(); sizeWheel.ro.observe(w);
  }

  /* Browser zoom on a computer (Ctrl and +): wheels and pictures are measured against the window's height, and that gets
     smaller by zooming, so they would stay as they are. --z is the zoom and makes up for it. No browser says how far it is
     zoomed, so it is worked out: the window's outer size stays the same, the inner one and the pixel ratio change. */
  const ZOOMS = [.25, .3, 1 / 3, .5, 2 / 3, .75, .8, .9, 1, 1.1, 1.2, 1.25, 4 / 3, 1.5, 1.7, 1.75, 2, 2.4, 2.5, 3, 4, 5];
  let ownPx = 0; // pixel ratio of the screen itself, without zoom
  function fitZoom() {
    let z = 1;
    if (matchMedia('(hover:hover) and (pointer:fine)').matches && innerWidth && outerWidth) {
      const px = devicePixelRatio, side = l => outerWidth - l * innerWidth, bars = l => outerHeight - l * innerHeight;
      const full = l => side(l) > -8 && side(l) < 45; // the page is as wide as the window
      if ('GestureEvent' in window) z = [.5, .75, .85, 1, 1.15, 1.25, 1.5, 1.75, 2, 2.5, 3].filter(full).pop() || 1; // Safari: the pixel ratio doesn't tell
      else {
        const usual = l => { const q = px / l * 4; return q > 3.95 && Math.abs(q - Math.round(q)) < q * .011; }; // screens have 100, 125, 150 % ...
        const can = ZOOMS.filter(l => usual(l) && side(l) > -8 && side(l) < 600 && bars(l) > -8 && bars(l) < 180), hit = can.filter(full).pop() || (can.length ? 0 : ZOOMS.filter(full).pop());
        if (hit) ownPx = px / hit;
        else if (!ownPx) ownPx = px / (can.sort((a, b) => Math.abs(a - 1) - Math.abs(b - 1))[0] || 1); // a side bar is open
        z = px / ownPx;
      }
      if (z > 1) z = Math.max(1, Math.min(z, outerHeight / innerHeight));
    }
    const root = document.documentElement; root.style.setProperty('--z', z.toFixed(3)); root.classList.toggle('zoomed', z > 1.05);
    if (sizeWheel.set) sizeWheel.set();
  }
  fitZoom(); addEventListener('resize', fitZoom);

  const votesText = e => (e.y ? ` · ${t('jRes').replace('{y}', e.y[0]).replace('{n}', e.y[1])}` : '');
  /* everything that has happened on this card, the latest first; a tap opens an answer again */
  function logHtml(card, r) {
    const rows = r.log.map((e, i) => {
      const who = `<span class="dot" style="background:${col(e.p)}"></span>`;
      if (e.t === 'p') return `<li class="pass"><p>${who}<span><b>${esc(pname(e.p))}</b> ${e.gone ? t('left') : e.out ? `⌛ ${t('timeUp')}` : t('passesAct')}</span></p></li>`;
      const ok = okOf(e), pt = card.type === 'party';
      return `<li class="${e.void ? 'void' : ok ? 'ok' : 'bad'}"><button type="button" data-log="${i}">${who}<span><b>${esc(pname(e.p))}</b> – ${labelText(card.o[e.i]) || !labelImg(card.o[e.i]) ? '' : `${t('option')} ${r.pos.indexOf(e.i) + 1} `}${optLabelHtml(card, e.i)}: ${quote(esc(givenText(card, e.g)))} ${e.void ? '' : ok ? '<b class="y">✓</b>' : `<b class="n">✗</b>${pt ? '' : ` · ${t('solution')}: ${esc(solution(card, e.i))}`}`}${votesText(e)}${e.ov ? ` <small>(${t('overridden')})</small>` : ''}</span><i aria-hidden="true">›</i></button></li>`;
    }).reverse().join('');
    if (!rows && !net) return '';
    return `<section class="log"><h3>${t('logT')}${r.log.some(e => e.t === 'a') ? ` <small>${t('logTip')}</small>` : ''}</h3>${rows ? `<ul class="anslist">${rows}</ul>` : `<p class="note">${t('logNone')}</p>`}${net ? hideHtml() : ''}</section>`;
  }
  /* online, everybody for themselves: the others' answers don't open a screen that has to be closed */
  const hides = e => !!(net && S.setup.hideO && e.p !== myP());
  const hideHtml = () => `<label class="tick"><input type="checkbox" data-hide ${S.setup.hideO ? 'checked' : ''}><span>${t('hideO')}</span></label>`;
  const hideRow = () => `<div class="row"><span class="lbl">${t('hideL')}</span><div class="seg mix" role="group" aria-label="${t('hideL')}">${[0, 1].map(v => `<button type="button" data-hs="${v || ''}" aria-pressed="${!!v === !!S.setup.hideO}">${t(v ? 'hideH' : 'hideS')}</button>`).join('')}</div></div>
      <p class="note catsum">${t('hideN')}</p>`; // the same in the lobby
  function wireHide(root) {
    const c = root.querySelector('[data-hide]'); if (!c) return;
    c.onchange = () => {
      S.setup.hideO = c.checked;
      const open = modal && modal.type === 'verdict' && !modal.again; // the one on screen stays until it is closed
      net.views = net.views.filter((v, k) => (open && !k) || !hides(((logOf(v.no) || { log: [] }).log)[v.i] || {}));
      save(); render(); (root === app ? app : ov).querySelector('[data-hide]')?.focus({ preventScroll: true });
    };
  }
  function summaryHtml(card, d) {
    const g = S.game, r = g.round, party = card.type === 'party';
    const rows = g.players.map((p, i) => {
      const st = d.st[i];
      if (st === 'absent') return '';
      const what = st === 'out' ? `0 · ${t('lost')}` : `+${d.banked[i]}${st === 'passed' ? ' · ' + t('passed') : ''}`;
      return `<li style="--pc:${col(i)}"><span class="dot"></span><b>${esc(p.name)}</b><span>${what}</span><span class="tot">${t('total')}: ${r.base[i] + d.banked[i]}</span></li>`;
    }).join('');
    const ans = r.log.map((e, idx) => {
      if (e.t !== 'a') return '';
      const ok = okOf(e);
      return `<li class="${e.void ? 'void' : ok ? 'ok' : 'bad'}">
        <span class="dot" style="background:${col(e.p)}"></span>
        <span class="aw"><b>${esc(pname(e.p))}</b> – ${esc(labelText(card.o[e.i]) || '#' + (r.pos.indexOf(e.i) + 1))}<br>
        <small>${t('given')}: ${esc(givenText(card, e.g))}${party ? votesText(e) : ` · ${t('solution')}: ${esc(solution(card, e.i))}`}${e.ov ? ' · ' + t('overridden') : ''}</small></span>
        ${e.void || (net && !mayPropose('flip', idx)) ? '' : `<button class="flip" data-flip="${idx}">${ok ? t('flipToBad') : t('flipToOk')}${net ? ` (${t('byVote')})` : ''}</button>`}</li>`;
    }).join('');
    return `<section class="summary" id="summary">
      <h3>${t('roundOver')}</h3>
      <ul class="sumrows">${rows}</ul>
      <h4>${t('answers')}</h4>
      ${ans ? `<ul class="anslist">${ans}</ul>` : `<p>${t('none')}</p>`}
      ${party ? '' : `<h4>${t('allSol')}</h4>
      ${card.type === 'text' || card.type === 'choice' ? `<p class="note">${t('typosToo')}</p>` : ''}
      <ul class="sollist">${card.o.map((o, i) => solRow(card, i)).join('')}</ul>`}
      ${isHost() ? `<button class="go" id="sumNext">${t('nextRound')}</button><div class="btns sumb"><button class="ghost" data-dlg="settings">${t('chSet')}</button><button class="ghost" data-dlg="endGame">${t('endGame')}</button></div>` : `<p class="big center">${t('waitHost')}</p>`}
    </section>`;
  }

  const WORDS = window.C11Words || {}, ONLY = Object.fromEntries(['de', 'en'].map(k => [k, new Set([...(WORDS[k] || []), ...(WORDS.nat || [])])])); // words of one language, not shown in the other
  const BOTH = new Set(WORDS.both || []); // "Taxidermist": English word, but good German as well
  /* every answer that counts for option i, in the language on screen (other languages and typos are accepted on top) */
  function acceptedList(card, i) {
    const o = card.o[i];
    const uniq = list => { const seen = new Set(); return list.filter(a => { const k = String(a).toLowerCase(); if (!a || seen.has(k)) return false; seen.add(k); return true; }); };
    if (card.type === 'text') {
      const n = CODES.indexOf(S.lang), own = n < 2, first = o[1][0], other = Array.isArray(first) ? String(first[1 - n] ?? '').toLowerCase() : '', foreign = own ? ONLY[n ? 'de' : 'en'] : null;
      const rest = o[1].slice(1, card.k ? card.k[i] + (own ? 0 : 1e3) : undefined).map(a => (Array.isArray(a) ? a[n] : own && a.toLowerCase() !== other && !foreign.has(a.toLowerCase()) ? a : ''));
      const also = n ? [] : o[1].slice(0, card.k ? card.k[i] : undefined).flat().filter(a => a && BOTH.has(a.toLowerCase()));
      return uniq([tx(first), ...also, ...rest]);
    }
    if (card.type === 'choice') {
      return uniq([].concat(o[1]).flatMap(k => { const ch = card.ch.find(x => x[0] === k), x = (ch[5] || {})[S.lang]; if (x) return x; const n = S.lang === 'de' ? 1 : 2; return [ch[n], ...(ch[4] || []).filter(a => !ONLY[n === 1 ? 'en' : 'de'].has(a.toLowerCase()))]; }));
    }
    return [solution(card, i)];
  }
  function solRow(card, i) {
    const o = card.o[i], img = labelImg(o), txt = labelText(o), inf = info(card, i);
    const thumb = img ? `<img src="${ROOT}${esc(img.img)}" alt="" class="${img.img.includes('flag-') ? 'flag' : 'photo'}">` : '';
    const acc = acceptedList(card, i).map(a => `<span class="acc">${esc(a)}</span>`).join('');
    return `<li><span class="so">${thumb}${txt ? `<b>${esc(txt)}</b>` : ''}</span>
      <span class="sa">${acc}${inf ? `<small>${esc(inf)}</small>` : ''}</span></li>`;
  }

  let cheered = ''; // the titles pop in once per game
  function renderWinner() {
    const g = S.game, stats = gameStats(g), aw = awards(g, stats.tot), key = [g.gid || '', g.roundNo, g.players.map(p => p.name + p.score).join()].join('|'), pop = cheered !== key;
    cheered = key;
    const ranked = g.players.map((p, i) => ({ ...p, i })).sort((a, b) => b.score - a.score);
    app.innerHTML = `<section class="winner">
      ${heroWheel()}
      <h2>${g.tie ? t('tie') : `<span style="color:${col(g.winner)}">${esc(g.players[g.winner].name)}</span> ${t('wins')}`}</h2>
      <ol class="final ${pop ? 'pop' : ''}">${ranked.map((p, k) => `<li style="--pc:${col(p.i)};--d:${(.5 + k * .45).toFixed(2)}s"><span class="aemo" aria-hidden="true">${aw[p.i].e}</span><span class="awho"><b>${esc(p.name)}</b><em>${esc(aw[p.i].title)}</em><small>${esc(aw[p.i].why)}</small></span><span class="apts">${p.score} ${t(p.score === 1 ? 'point1' : 'points')}</span></li>`).join('')}</ol>
      ${isHost() ? `<div class="btns"><button class="go" id="bRematch">${t('rematch')}</button><button class="ghost" id="bNew">${t('chSet')}</button><button class="ghost" id="bQuit">${t(net ? 'leave' : 'toMenu')}</button></div>` : `<p class="big">${t('waitHost')}</p>`}
      <section class="summary gsum">${gameSummaryHtml(g, stats)}</section>
    </section>`;
    if (!isHost()) return;
    app.querySelector('#bRematch').onclick = () => (net ? startOnline() : startGame(g.players.map(p => p.name)));
    app.querySelector('#bNew').onclick = () => { S.game = null; save(); render(); window.scrollTo({ top: 0 }); }; // back to the form or the lobby, everything still filled in
    app.querySelector('#bQuit').onclick = () => { if (net) { modal = { type: 'confirmLeave' }; renderModal(); } else { S.game = null; save(); goHome(); } };
  }

  /* ================================================================ game summary */
  function optLabelHtml(card, i) {
    const o = card.o[i], img = labelImg(o), txt = labelText(o);
    return (img ? `<img src="${ROOT}${esc(img.img)}" alt="" class="mini-${img.img.includes('flag-') ? 'flag' : 'photo'}">` : '') + (txt ? esc(txt) : '');
  }
  const secs = ms => `${(ms / 1000).toLocaleString(locale(), { maximumFractionDigits: 1, minimumFractionDigits: 1 })} s`;
  /* everything the end of the game knows: numbers per player, finished rounds, mistakes, group facts */
  function gameStats(g) {
    const n = g.players.length, H = (g.history || []).filter(h => BY[h.cardId]), mistakes = [], every = [];
    const tot = g.players.map(() => ({ right: 0, wrong: 0, lost: 0, passes: 0, best: 0, bestNo: 0, bank: 0, late: 0, flips: 0, typos: 0, cool: 0, slips: 0, outs: 0, long: 0, run: 0, streak: 0, tf: 0, times: [], quick: null, hasty: null, cats: {} }));
    const rounds = H.map((h, no) => {
      const card = BY[h.cardId], a = analyze(h.log, n, [...(h.absent || []), ...g.players.map((p, i) => i).filter(i => i >= (h.n ?? n))]), k = CAT[card.id];
      let taken = 0, ok = 0;
      tot.forEach((s, p) => {
        s.right += a.right[p]; s.wrong += a.wrong[p]; s.lost += a.lost[p]; s.passes += a.passes[p]; s.bank += a.banked[p];
        if (a.banked[p] > s.best) { s.best = a.banked[p]; s.bestNo = h.no; }
        if (a.st[p] === 'out' && !a.lost[p] && !a.right[p]) s.slips++; // out with the very first answer
        if (no >= H.length / 2) s.late += a.banked[p];
      });
      h.log.forEach((e, idx) => {
        if (e.out) tot[e.p].outs++;
        if (e.t !== 'a' || e.void) return;
        if (card.type === 'party') tot[e.p].long = Math.max(tot[e.p].long, e.g.length);
        const s = tot[e.p], good = okOf(e), c = k ? (s.cats[k] = s.cats[k] || { r: 0, w: 0 }) : null, x = { p: e.p, h, card, e, good };
        every.push(x); if (good) ok++;
        if (c) c[good ? 'r' : 'w']++;
        s.run = good ? s.run + 1 : 0; s.streak = Math.max(s.streak, s.run);
        if (good && taken >= N - 3) s.cool++; // only the last fields were left
        if (good && card.type === 'tf') s.tf++;
        if (good && e.ov) s.flips++;
        if (good && !e.ov && (card.type === 'text' || card.type === 'choice')) { const m = M.check(e.g, card.type === 'text' ? flatAns(card.o[e.i][1]) : choiceAnswers(card, card.o[e.i][1])); if (m.ok && !m.exact) s.typos++; }
        if (e.ms != null) { s.times.push(e.ms); if (good && (!s.quick || e.ms < s.quick.e.ms)) s.quick = x; if (!good && (!s.hasty || e.ms < s.hasty.e.ms)) s.hasty = x; }
        if (!good) mistakes.push({ h, card, e, lost: a.lostAt[idx] || 0 });
        taken++;
      });
      return { h, card, a, taken, ok };
    });
    for (const s of tot) {
      const l = Object.entries(s.cats), pct = c => c.r / (c.r + c.w);
      s.tries = s.right + s.wrong; s.acc = s.tries ? s.right / s.tries : 0;
      s.avg = s.times.length ? s.times.reduce((a, b) => a + b, 0) / s.times.length : null;
      s.top = l.filter(([, c]) => c.r > 0).sort(([, a], [, b]) => (b.r - b.w) - (a.r - a.w) || pct(b) - pct(a) || b.r - a.r)[0] || null;
      s.flop = l.filter(([k, c]) => c.w > 0 && (!s.top || k !== s.top[0])).sort(([, a], [, b]) => (b.w - b.r) - (a.w - a.r) || pct(a) - pct(b))[0] || null;
    }
    return { tot, rounds, mistakes, every, H };
  }

  /* Funny titles for the end: everybody gets exactly one, the one that sets them apart most from the others.
   * [emoji, title, weight, value (the highest gets it), at least, reason] */
  const times = n => (n === 1 ? t('once') : `${n}${t('nTimes')}`);
  const AWARDS = [
    ['⚡', ['Blitzbirne', 'Lightning Brain'], 1.2, s => (s.times.length > 2 ? 1000 / Math.max(s.avg, 300) : 0), 0.05, s => `Ø ${secs(s.avg)} ${t('perAnswer')}`],
    ['🦥', ['Denkfaultier', 'Deep-Thinking Sloth'], 1, s => (s.times.length > 2 ? s.avg / 1000 : 0), 6, s => `Ø ${secs(s.avg)} ${t('perAnswer')}`],
    ['📖', ['Wandelndes Lexikon', 'Walking Encyclopedia'], 3, s => (s.tries > 4 ? s.acc : 0), 0.6, s => `${Math.round(s.acc * 100)} % ${t('aRight')}`, 'quiz'],
    ['🎤', ['Publikumsliebling', 'Crowd Favourite'], 3, s => (s.tries > 2 ? s.acc : 0), 0.6, s => t('aCrowd').replace('{n}', Math.round(s.acc * 100)), 'party'],
    ['🍅', ['Tomatenmagnet', 'Tough Crowd'], 1, s => s.wrong, 2, s => t('aBooed').replace('{n}', times(s.wrong)), 'party'],
    ['📜', ['Halber Roman', 'Half a Novel'], 0.9, s => s.long, 25, s => t('aLong').replace('{n}', s.long), 'party'],
    ['😴', ['Schlafmütze', 'Sleepyhead'], 1.2, s => s.outs, 1, s => t('aSleep').replace('{n}', times(s.outs))],
    ['🎰', ['Zockerseele', 'Born Gambler'], 1, s => s.lost, 3, s => t('aLost').replace('{n}', s.lost)],
    ['🐔', ['Angsthase', 'Scaredy-Cat'], 1, s => s.passes, 2, s => t('aPassed').replace('{n}', times(s.passes))],
    ['💥', ['Bruchlandung', 'Crash Landing'], 0.9, s => s.wrong, 3, s => t('aWrong').replace('{n}', times(s.wrong)), 'quiz'],
    ['⚖️', ['Glück vor Gericht', 'Courtroom Charmer'], 1.1, s => s.flips, 1, s => t('aFlipped').replace('{n}', times(s.flips))],
    ['🌭', ['Wurstfinger', 'Butterfingers'], 1, s => s.typos, 2, s => t('aTypo').replace('{n}', times(s.typos))],
    ['🔥', ['Heißgelaufen', 'On Fire'], 1.1, s => s.streak, 4, s => t('aStreak').replace('{n}', s.streak)],
    ['🧹', ['Staubsauger', 'Vacuum Cleaner'], 1, s => s.best, 3, s => t('aBest').replace('{n}', s.best)],
    ['🤠', ['Schneller als das Hirn', 'Faster Than Their Brain'], 0.8, s => (s.hasty && s.hasty.e.ms < 5000 ? 5000 / Math.max(s.hasty.e.ms, 300) : 0), 1.2, s => t('aHasty').replace('{n}', secs(s.hasty.e.ms))],
    ['🧊', ['Eiskalt', 'Ice Cold'], 1, s => s.cool, 2, s => t('aCool').replace('{n}', times(s.cool))],
    ['🚀', ['Spätzünder', 'Late Bloomer'], 1, s => (s.bank > 4 ? s.late / s.bank : 0), 0.65, s => t('aLate').replace('{n}', Math.round(s.late / s.bank * 100))],
    ['🌅', ['Frühstart', 'Early Bird'], 0.8, s => (s.bank > 4 ? 1 - s.late / s.bank : 0), 0.65, s => t('aEarly').replace('{n}', Math.round((1 - s.late / s.bank) * 100))],
    ['🤓', ['Nerd-Alarm', 'Certified Nerd'], 1, s => (s.top ? s.top[1].r : 0), 4, s => t('aNerd').replace('{n}', times(s.top[1].r)).replace('{c}', catName(s.top[0]))],
    ['🐿️', ['Sparhörnchen', 'Penny-Pinching Squirrel'], 1.2, s => (s.lost ? 0 : s.bank), 4, () => t('aSafe')],
    ['🍌', ['Bananenschale', 'Banana Peel'], 1, s => s.slips, 2, s => t('aSlip').replace('{n}', times(s.slips))],
    ['🔮', ['Orakel', 'Oracle'], 0.9, s => s.tf, 4, s => t('aTf').replace('{n}', times(s.tf))]
  ];
  const ONLYBEST = ['⚡', '🦥', '📖', '🎤', '🧹', '🔥'];
  const SPARE = [['🎁', ['Wundertüte', 'Mystery Box'], 'aSpare1'], ['🥷', ['Unter dem Radar', 'Under the Radar'], 'aSpare2'], ['🛋️', ['Sofakissen', 'Couch Cushion'], 'aSpare3'], ['🍀', ['Kleeblatt', 'Four-Leaf Clover'], 'aSpare4'], ['🥔', ['Gemütliche Kartoffel', 'Comfy Potato'], 'aSpare5'], ['🦄', ['Einhorn', 'Unicorn'], 'aSpare6'], ['🧦', ['Einzelne Socke', 'Odd Sock'], 'aSpare7'], ['🛸', ['Von einem anderen Stern', 'From Another Planet'], 'aSpare8']];
  function awards(g, tot) {
    const out = g.players.map(() => null), used = new Set(), give = (p, k) => { const A = AWARDS[k]; used.add(k); out[p] = { e: A[0], title: tx(A[1]), why: A[5](tot[p]) }; };
    const val = AWARDS.map(A => tot.map(s => { const v = (s.tries || s.outs) && (!A[6] || A[6] === cleanMode(g.mode)) ? A[3](s) : 0; return v >= A[4] ? v : 0; }));
    const list = [];
    val.forEach((v, k) => v.forEach((x, p) => {
      if (!x) return;
      const next = Math.max(0, ...v.filter((y, q) => q !== p)), raw = Math.max(0, ...tot.filter((s, q) => q !== p && s.tries).map(AWARDS[k][3])); // how far ahead of the next one
      if (x >= next) list.push([AWARDS[k][2] * (x - Math.min(x, raw)) / x + 0.001, p, k]); else if (!ONLYBEST.includes(AWARDS[k][0])) list.push([(x - next) / next, p, k]); // second best: only if nothing better is left
    }));
    list.sort((a, b) => b[0] - a[0] || a[2] - b[2]);
    for (const [, p, k] of list) if (!out[p] && !used.has(k)) give(p, k);
    let i = g.roundNo || 0;
    out.forEach((x, p) => { if (!x) { const A = SPARE[i++ % SPARE.length]; out[p] = { e: A[0], title: tx(A[1]), why: t(A[2]) }; } });
    return out;
  }

  function factsHtml({ tot, rounds, every, mistakes }) {
    if (every.length < 3) return '';
    const li = (e, name, text) => `<li><span aria-hidden="true">${e}</span><span><small>${t(name)}</small><br>${text}</span></li>`, who = p => `<b style="--pc:${col(p)}">${esc(pname(p))}</b>`, out = [];
    const asked = x => `<i>${esc(tx(x.card.q))}</i> ${optLabelHtml(x.card, x.e.i)}: ${quote(esc(givenText(x.card, x.e.g)))}`;
    const right = every.filter(x => x.good).length, timed = every.filter(x => x.e.ms != null), sum = timed.reduce((a, x) => a + x.e.ms, 0), by = (l, f) => l.slice().sort((a, b) => f(a) - f(b))[0];
    out.push(li('🧮', 'fAll', `<b>${every.length}</b>, ${t('fOf')} ${Math.round(right / every.length * 100)} % ${t('aRight')}`));
    if (timed.length) {
      out.push(li('⏱️', 'fAvg', `<b>${secs(sum / timed.length)}</b> · ${t('fSum')} ${mmss(sum)} min`));
      const q = by(timed.filter(x => x.good), x => x.e.ms), l = by(timed, x => -x.e.ms);
      if (q) out.push(li('⚡', 'fQuick', `${who(q.p)}, <b>${secs(q.e.ms)}</b> · ${asked(q)}`));
      if (l && timed.length > 3) out.push(li('🐢', 'fSlow', `${who(l.p)}, <b>${secs(l.e.ms)}</b> · ${asked(l)}`));
    }
    const m = by(mistakes.filter(x => x.lost > 1), x => -x.lost);
    if (m) out.push(li('💸', 'fDear', `${who(m.e.p)}, <b class="neg">−${m.lost}</b> · ${asked(m)}`));
    const pc = x => x.ok / x.taken, R = rounds.filter(x => x.taken > 2), hard = by(R, pc), easy = by(R, x => -pc(x) - x.taken / 1000);
    if (hard && pc(hard) < 1) out.push(li('🗿', 'fHard', `${esc(tx(hard.card.q))} <b>${hard.ok} / ${hard.taken}</b> ${t('aRight')}`));
    if (easy && easy !== hard) out.push(li('🍰', 'fEasy', `${esc(tx(easy.card.q))} <b>${easy.ok} / ${easy.taken}</b> ${t('aRight')}`));
    const all = {}; for (const s of tot) for (const k in s.cats) { all[k] = all[k] || [0, 0]; all[k][0] += s.cats[k].r; all[k][1] += s.cats[k].r + s.cats[k].w; }
    const C = Object.entries(all).filter(([, v]) => v[1] > 2), best = by(C, ([, v]) => -v[0] / v[1] - v[1] / 1000);
    if (C.length > 1) out.push(li('🤝', 'fCat', `<b>${esc(`${CATS[best[0]][2]} ${catName(best[0])}`)}</b>, ${Math.round(best[1][0] / best[1][1] * 100)} % ${t('aRight')}`));
    return `<h4>${t('facts')}</h4><ul class="facts">${out.join('')}</ul>`;
  }

  function hallHtml({ every }) { // party mode: what the group liked, clearest votes first
    const l = every.filter(x => x.good && x.e.g && x.card.type === 'party').sort((a, b) => (b.e.y ? b.e.y[0] - b.e.y[1] : 0) - (a.e.y ? a.e.y[0] - a.e.y[1] : 0)).slice(0, 12);
    return l.length ? `<h4>${t('hall')}</h4><ul class="facts">${l.map(x => `<li><span aria-hidden="true">👍</span><span><small>${esc(tx(x.card.q))} · ${optLabelHtml(x.card, x.e.i)}</small><br><b>${esc(x.e.g)}</b> (${esc(pname(x.p))})</span></li>`).join('')}</ul>` : '';
  }
  function gameSummaryHtml(g, stats = gameStats(g)) {
    const { tot, rounds, mistakes, H } = stats;
    const finished = g.over && (g.history || []).some(h => h.no === g.roundNo) ? g.roundNo : g.roundNo - 1; // a game may be ended before the first answer of a round
    const order = g.players.map((p, i) => i).sort((a, b) => g.players[b].score - g.players[a].score);

    const cards = order.map(p => {
      const s = tot[p], tries = s.right + s.wrong;
      const pct = tries ? Math.round(s.right / tries * 100) : 0;
      return `<article class="pst" style="--pc:${col(p)}">
        <h4><span class="dot"></span>${esc(g.players[p].name)}</h4>
        <p class="pbig">${g.players[p].score} <small>${t('points')}</small></p>
        <p class="calc">${s.right} ${t('sEarned')} − ${s.lost} ${t('sLost')}</p>
        <dl class="tiles">
          <div><dt>${t('sEarnedL')}</dt><dd>${s.right}</dd></div>
          <div><dt>${t('sLostL')}</dt><dd class="${s.lost ? 'neg' : ''}">${s.lost ? '−' + s.lost : 0}</dd></div>
          <div><dt>${t('sWrong')}</dt><dd>${s.wrong}</dd></div>
          <div><dt>${t('sPass')}</dt><dd>${s.passes}</dd></div>
          <div><dt>${t('sAcc')}</dt><dd>${tries ? pct + ' %' : '–'}</dd></div>
          <div><dt>${t('sBest')}</dt><dd>${s.best ? `+${s.best} <small>(${t('round')} ${s.bestNo})</small>` : '–'}</dd></div>
          <div><dt>${t('gAvg')}</dt><dd>${s.avg == null ? '–' : secs(s.avg)}</dd></div>
          <div><dt>${t('gQuick')}</dt><dd>${s.quick ? secs(s.quick.e.ms) : '–'}</dd></div>
          <div><dt>${t('gRun')}</dt><dd>${s.streak || '–'}</dd></div>
          ${s.top ? `<div class="wide"><dt>${t('gTop')}</dt><dd>${CATS[s.top[0]][2]} ${esc(catName(s.top[0]))} <small>${s.top[1].r} ✓${s.top[1].w ? ` · ${s.top[1].w} ✗` : ''}</small></dd></div>` : ''}
          ${s.flop ? `<div class="wide"><dt>${t('gFlop')}</dt><dd>${CATS[s.flop[0]][2]} ${esc(catName(s.flop[0]))} <small>${s.flop[1].r ? `${s.flop[1].r} ✓ · ` : ''}${s.flop[1].w} ✗</small></dd></div>` : ''}
        </dl></article>`;
    }).join('');

    const mist = mistakes.map(({ h, card, e, lost }) => `<li style="--pc:${col(e.p)}">
        <span class="dot"></span>
        <span><small>${t('round')} ${h.no} · ${esc(tx(card.q))}</small><br>
        <b>${esc(pname(e.p))}</b> – ${optLabelHtml(card, e.i)}: ${quote(esc(givenText(card, e.g)))}${card.type === 'party' ? votesText(e) : ` · ${t('solution')}: <b>${esc(solution(card, e.i))}</b>`}
        ${lost ? `<em class="neg">−${lost}</em>` : ''}${e.ov ? ` <small>(${t('overridden')})</small>` : ''}</span></li>`).join('');

    const recap = rounds.map(({ h, card, a }) => {
      const res = g.players.map((p, i) => {
        const st = a.st[i];
        if (st === 'absent') return '';
        const v = st === 'out' ? `✗ ${a.lost[i] ? '−' + a.lost[i] : '0'}` : `+${a.banked[i]}`;
        return `<span class="rc ${st}" style="--pc:${col(i)}">${esc(p.name)} ${v}</span>`;
      }).join('');
      const ev = h.log.map(e => {
        if (e.t === 'p') return `<li class="pass"><span class="dot" style="background:${col(e.p)}"></span><span><b>${esc(pname(e.p))}</b> ${e.gone ? t('left') : e.out ? `⌛ ${t('timeUp')}` : t('passesAct')}</span></li>`;
        const ok = okOf(e);
        return `<li class="${e.void ? 'void' : ok ? 'ok' : 'bad'}"><span class="dot" style="background:${col(e.p)}"></span>
          <span><b>${esc(pname(e.p))}</b> – ${optLabelHtml(card, e.i)}: ${quote(esc(givenText(card, e.g)))} ${e.void ? '' : ok ? '✓' : card.type === 'party' ? '✗' : `✗ · ${esc(solution(card, e.i))}`}${votesText(e)}${e.ov ? ` <small>(${t('overridden')})</small>` : ''}</span></li>`;
      }).join('');
      return `<details><summary><b>${t('round')} ${h.no}</b> · ${esc(tx(card.q))}<span class="rcs">${res}</span></summary>
        ${ev ? `<ul class="anslist">${ev}</ul>` : `<p>${t('none')}</p>`}</details>`;
    }).join('');

    return `<h3>${t('gameSum')}</h3>
      <p class="note">${finished} ${finished === 1 ? t('roundPlayed') : t('roundsPlayed')}${H.length < finished ? ` · ${t('historyGap')}` : ''}</p>
      <div class="pstats">${cards}</div>
      ${(g.history || []).some(h => BY[h.cardId] && BY[h.cardId].type === 'party') ? hallHtml(stats) : ''}
      ${factsHtml(stats)}
      <h4>${t('allMistakes')} (${mistakes.length})</h4>
      ${mist ? `<ul class="mist">${mist}</ul>` : `<p>${t('noMistakes')}</p>`}
      <h4>${t('recap')}</h4>
      ${recap ? `<div class="recap">${recap}</div>` : `<p>${t('none')}</p>`}`;
  }

  /* ================================================================ modals */
  function renderModal() {
    const g = S.game;
    const here = view === 'play', voting = !!(here && net && g && g.vote && !g.over);
    if (modal && modal.again && !(here && g && !g.over && g.round && modal.no === g.roundNo && g.round.log[modal.i])) modal = null;
    if (here && !voting) {
      if (net) {
        if (modal && ((modal.type === 'verdict' && !modal.again) || (modal.type === 'answer' && (!g || g.over || !canPlay() || g.round.cardId !== modal.card)))) modal = null;
        if (!modal && g && net.views.length) modal = { type: 'verdict', ...net.views[0] };
      } else if (g && g.round && g.round.pending != null && !g.over) modal = { type: 'verdict' };
    }
    if (modal && ['settings', 'endRound', 'endGame'].includes(modal.type) && !(here && g && g.round && !g.over && isHost())) modal = null;
    if (setKeep && !(modal && modal.type === 'settings')) { S.setup = setKeep; setKeep = null; save(); }
    shown = voting ? 'vote' : modal ? modal.type : '';
    if (!shown) { ov.hidden = true; ov.dataset.key = ''; ov.querySelector('.sheet').innerHTML = ''; document.body.classList.remove('locked'); return; }
    const sheet = ov.querySelector('.sheet');
    ov.hidden = false; document.body.classList.add('locked');
    // news from other players must not rebuild the answer box somebody is typing in
    const r = g && g.round, key = shown === 'answer' ? ['a', r.cardId, modal.i, r.log.length, modal.said ? 's' : '', S.lang].join('|') : shown === 'verdict' ? ['v', modal.no ?? g.roundNo, modal.i ?? r.pending, modal.again ? 'a' : ''].join('|') : shown === 'dAnswer' ? ['d', modal.day, modal.i, S.lang].join('|') : ACCM[shown] ? [shown, modal.mode, modal.err, modal.busy, S.lang].join('|') : shown === 'settings' ? ['s', JSON.stringify(S.setup), S.lang].join('|') : shown;
    const fresh = ov.dataset.key !== key;
    ov.dataset.key = key;
    if ((shown === 'answer' || shown === 'dAnswer' || shown === 'settings' || ACCM[shown]) && !fresh) return;
    if (voting) voteModal(sheet);
    else if (modal.type === 'answer') answerModal(sheet);
    else if (modal.type === 'verdict') verdictModal(sheet, fresh);
    else if (modal.type === 'dAnswer') dailyAnswerModal(sheet);
    else if (ACCM[modal.type]) ACCM[modal.type](sheet);
    else if (modal.type === 'shareText') sheet.innerHTML = `<h2>${t('shareResult')}</h2><pre class="sharepre">${esc(modal.text)}</pre><button class="go" data-close>${t('close')}</button>`;
    else if (modal.type === 'room') roomModal(sheet);
    else if (modal.type === 'confirmLeave') {
      sheet.innerHTML = `<p class="big">${net && net.role === 'host' ? t('leaveHost') : t('leaveSure')}</p><div class="btns"><button class="go" id="yesLeave">${t('yesLeave')}</button><button class="ghost" data-close>${t('no')}</button></div>`;
      sheet.querySelector('#yesLeave').onclick = () => leaveRoom();
    }
    else if (modal.type === 'settings') settingsModal(sheet);
    else if (modal.type === 'endRound' || modal.type === 'endGame') endModal(sheet, modal.type === 'endGame');
    else if (modal.type === 'lang') langModal(sheet);
    else if (modal.type === 'rules') { sheet.innerHTML = `<div class="rules">${RULES[S.lang] || (PACK[S.lang] || {}).rules || RULES.en}</div><button class="go" data-close>${t('close')}</button>`; }
    else if (modal.type === 'credits') creditsModal(sheet);
    else if (modal.type === 'history') sheet.innerHTML = `<div class="gsum">${gameSummaryHtml(S.game)}</div><button class="go" data-close>${t('close')}</button>`;
    else if (modal.type === 'menu') menuModal(sheet);
    else if (modal.type === 'confirmNew') {
      sheet.innerHTML = `<p class="big">${t('confirmNew')}</p><div class="btns"><button class="go" id="yesNew">${t('yes')}</button><button class="ghost" data-close>${t('no')}</button></div>`;
      sheet.querySelector('#yesNew').onclick = () => { S.game = null; modal = null; save(); render(); };
    }
    sheet.querySelectorAll('[data-close]').forEach(b => b.onclick = closeModal);
    sheet.querySelectorAll('[data-open]').forEach(b => b.onclick = () => { modal = { type: b.dataset.open }; renderModal(); });
    sheet.querySelectorAll('[data-dlg]').forEach(b => b.onclick = () => openDlg(b.dataset.dlg));
  }

  let shown = '';             // which dialog is on screen
  function closeModal() {
    if (modal && modal.type === 'answer') sendLook(null);
    modal = null; renderModal();
  }

  function optionHead(card, i, reveal) {
    const o = card.o[i], img = labelImg(o), cr = img && img.credit && window.CREDITS && window.CREDITS[img.credit];
    const txt = labelText(o);
    let h = `<p class="mq">${esc(tx(card.q))}${card.hint ? ` <span>(${esc(tx(card.hint))})</span>` : ''}</p>`;
    if (img) h += `<figure class="big ${img.img.includes('flag-') ? 'flag' : ''}"><img src="${ROOT}${esc(img.img)}" alt="">${cr ? `<figcaption>${t('photo')}: ${esc(cr.artist)} · ${esc(cr.license)}</figcaption>` : ''}</figure>`;
    if (txt && !(img && card.type === 'text' && !reveal)) h += `<h3 class="opt">${esc(txt)}</h3>`;
    return h;
  }

  const liveYou = () => (net && S.game && S.game.live ? `<p class="note">👀 ${t('liveYou')}</p>` : '');
  function answerInput(card, taken) {
    if (card.type === 'tf') return `<div class="tfb"><button class="tt" data-g="1">${t('tTrue')}</button><button class="tff" data-g="0">${t('tFalse')}</button></div>`;
    if (card.type === 'rank') return `<div class="rkb">${Array.from({ length: N }, (_, k) => k + 1).map(n => `<button data-g="${n}" ${taken.has(n) ? 'disabled' : ''}>${n}</button>`).join('')}</div>`;
    const num = card.type === 'num';
    return `<form class="tin" id="tin"><input id="ansIn" ${num ? 'inputmode="numeric" pattern="-?[0-9]*"' : ''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${num ? t('numPh') : t('placeholder')}">
        <button class="go" type="submit">${t('submit')}</button></form>${liveYou()}${num ? '' : `<p class="note">${t('typoNote')}</p>`}`;
  }
  function wireAnswer(sheet, card, submit) {
    sheet.querySelectorAll('[data-g]').forEach(b => b.onclick = () => submit(card.type === 'tf' ? b.dataset.g === '1' : +b.dataset.g));
    const f = sheet.querySelector('#tin');
    if (!f) return;
    const inp = sheet.querySelector('#ansIn');
    setTimeout(() => inp.focus(), 30);
    f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v) { inp.focus(); return; } submit(v); };
    inp.value = modal.draft || ''; typed(inp.value);
    inp.oninput = () => { if (modal) modal.draft = inp.value; typed(inp.value); };
  }
  /* party mode: online you type and the others vote; on one device you say it and the group taps the result.
   * With a time limit "said" stops the clock before the discussion starts. */
  function partyModal(sheet) {
    const g = S.game, r = g.round, card = BY[r.cardId], i = modal.i, said = modal.said, talk = !net && (said || !g.limit);
    sheet.innerHTML = `<p class="who2" style="--pc:${col(r.turn)}">${esc(pname(r.turn))} · ${t('yours')}</p>${said ? '' : tlHtml()}${optionHead(card, i)}
      ${said ? (said.g ? `<p class="say">${esc(said.g)}</p>` : '') : `<form class="tin" id="tin"><input id="ansIn" maxlength="80" autocomplete="off" enterkeyhint="done" placeholder="${t(net ? 'placeholder' : 'sayPh')}">${talk ? '' : `<button class="go" type="submit">${t(net ? 'judgeNet' : 'said')}</button>`}</form>${liveYou()}`}
      ${talk ? `<p class="big center">${t('judgeQ')}</p><div class="tfb"><button class="tt" data-j="1">👍 ${t('counts')}</button><button class="tff" data-j="0">👎 ${t('countsNot')}</button></div><p class="note">${t('judgeNote')}</p>` : ''}
      <button class="ghost" data-close>${t('cancel')}</button>`;
    const f = sheet.querySelector('#tin'), inp = sheet.querySelector('#ansIn');
    if (inp) { inp.value = modal.draft || ''; typed(inp.value); inp.oninput = () => { if (modal) modal.draft = inp.value; typed(inp.value); }; if (net) setTimeout(() => inp.focus(), 30); }
    if (f) f.onsubmit = e => {
      e.preventDefault(); const v = inp.value.trim();
      if (net) { if (!v) { inp.focus(); return; } if (net.role === 'client') modal = null; act({ k: 'answer', i, g: v }); } else if (!talk) { modal.said = { g: v, ms: thought(r) }; renderModal(); limitTick(); }
    };
    sheet.querySelectorAll('[data-j]').forEach(b => b.onclick = () => act({ k: 'judge', i, g: said ? said.g : inp.value.trim(), ok: b.dataset.j === '1', ms: said ? said.ms : thought(r) }));
    limitTick();
  }
  function answerModal(sheet) {
    const g = S.game, r = g.round, card = BY[r.cardId], i = modal.i, d = derive(r);
    if (card.type === 'party') { partyModal(sheet); return; }
    setTimeout(limitTick);
    sheet.innerHTML = `<p class="who2" style="--pc:${col(r.turn)}">${esc(pname(r.turn))} · ${t('yours')}</p>${tlHtml()}${optionHead(card, i)}${answerInput(card, new Set(Object.values(d.ans).map(e => e.i + 1)))}
      <button class="ghost" data-close>${t('cancel')}</button>`;
    wireAnswer(sheet, card, v => { if (net && net.role === 'client') modal = null; act({ k: 'answer', i, g: v, ok: judge(card, i, v) }); });
  }
  function dailyAnswerModal(sheet) {
    const r = dRec(modal.day), card = BY[r.card], i = modal.i;
    sheet.innerHTML = `${optionHead(card, i)}${answerInput(card, new Set(Object.keys(r.a).map(k => +k + 1)))}
      <div class="btns"><button class="ghost" id="dNo">${t('dontKnow')}</button><button class="ghost" data-close>${t('cancel')}</button></div>`;
    wireAnswer(sheet, card, v => dAnswer(i, v));
    sheet.querySelector('#dNo').onclick = () => dAnswer(i, null);
  }

  function verdictModal(sheet, fresh) {
    const now = S.game.round, again = modal.again, r = net ? logOf(modal.no) : now, x = net || again ? modal.i : r.pending, card = BY[r.cardId], e = r.log[x], live = net && !now.done && now.pending == null && !S.game.over;
    const ok = okOf(e), party = card.type === 'party', inf = party ? '' : info(card, e.i), more = net && !again ? net.views.length - 1 : 0;
    const mayFlip = net ? r === now && mayPropose('flip', x) : !e.void;
    sheet.innerHTML = `<div class="verdict ${ok ? 'ok' : 'bad'}">
        <p class="vbig">${party ? (ok ? '👍 ' + t('counts') : '👎 ' + t('countsNot')) : ok ? '✓ ' + t('correct') : '✗ ' + t('wrong')}</p>
        <p class="who2" style="--pc:${col(e.p)}">${esc(pname(e.p))}</p>
      </div>
      ${optionHead(card, e.i, true)}
      <dl class="vd"><dt>${t('given')}</dt><dd>${esc(givenText(card, e.g))}</dd>
        ${party ? (e.y ? `<dt>${t('vote')}</dt><dd>${esc(votesText(e).slice(3))}</dd>` : '') : `<dt>${t('solution')}</dt><dd><b>${esc(solution(card, e.i))}</b>${inf ? `<br><small>${esc(inf)}</small>` : ''}</dd>`}</dl>
      ${e.ov ? `<p class="note">${t('overridden')}</p>` : ''}
      ${live ? `<div class="vturn${now.turn === myP() ? ' me' : ''}" style="--pc:${col(now.turn)}"><p class="who2">${now.turn === myP() ? '👉 ' + t('yours') : '▶ ' + esc(pname(now.turn)) + ' ' + t('turn')}</p>${now.turn === myP() ? tlHtml() : ''}</div>` : ''}
      ${more ? `<p class="note">${t('moreAns').replace('{n}', more)}</p>` : ''}
      <div class="btns"><button class="go" id="vNext">${t(again ? 'close' : 'next')}</button>${more ? `<button class="ghost" id="vAll">${t('toWheel')}</button>` : ''}${mayFlip ? `<button class="ghost" id="vFlip">${ok ? t('flipToBad') : t('flipToOk')}${net ? ` (${t('byVote')})` : ''}</button>` : ''}</div>
      ${net && !again && e.p !== myP() ? hideHtml() : ''}`;
    sheet.querySelector('#vNext').onclick = () => (again ? closeModal() : net ? closeView() : act({ k: 'next' }));
    wireHide(sheet);
    if (more) sheet.querySelector('#vAll').onclick = () => closeView(true);
    if (mayFlip) sheet.querySelector('#vFlip').onclick = () => act({ k: 'propose', v: 'flip', x });
    if (live) limitTick();
    if (fresh) setTimeout(() => sheet.querySelector('#vNext')?.focus(), 30);
  }

  const langPick = () => `<select id="langSel" class="langsel" aria-label="${t('lang')}">${CODES.map(c => `<option value="${c}" ${c === S.lang ? 'selected' : ''}>${LANGS[c][0]}</option>`).join('')}</select>`;
  function langModal(sheet) {
    sheet.innerHTML = `<h2>${t('lang')}</h2><div class="langs">${CODES.map(c => `<button class="${c === S.lang ? 'go' : 'ghost'}" data-lang="${c}" lang="${c}">${LANGS[c][0]}</button>`).join('')}</div><button class="ghost" data-close>${t('close')}</button>`;
    sheet.querySelectorAll('[data-lang]').forEach(b => b.onclick = async () => { modal = null; renderModal(); await setLang(b.dataset.lang); });
  }
  /* host or the one device: settings for the rest of the game, end the round, end the game */
  let setKeep = null; // the settings from before the dialog, back in place unless "apply" is tapped
  function openDlg(type) {
    const g = S.game;
    if (type === 'settings') {
      const x = g.next || g, s = S.setup = { ...(setKeep = S.setup) }, party = cleanMode(x.mode) === 'party';
      Object.assign(s, { mode: cleanMode(x.mode), limit: x.limit || 0, target: x.target }, net ? { live: !!x.live } : {}, party ? { packs: x.cats } : { lv: cleanLv(x.lv).length ? cleanLv(x.lv) : [...LEVELS], pick: !!(x.cats || []).length, ...((x.cats || []).length ? { cats: x.cats } : {}) });
    }
    modal = { type }; renderModal();
  }
  function settingsModal(sheet) {
    const s = S.setup;
    sheet.innerHTML = `<h2>${t('chSet')}</h2><p class="note">${t('setNext')}</p><div class="setdlg">
      <div class="row"><span class="lbl">${t('target')}</span><div class="chips">${[10, 15, 20, 30, 50].map(v => `<button type="button" class="chip" data-target="${v}" aria-pressed="${s.target === v}">${v}</button>`).join('')}
        <input type="number" id="sTarget" min="3" max="500" value="${s.target}" aria-label="${t('target')}"> <span>${t('points')}</span></div></div>
      ${optsHtml(true, opts())}</div>
      <div class="btns"><button class="go" id="sOk" ${noneChosen() ? 'disabled' : ''}>${t('apply')}</button><button class="ghost" data-close>${t('cancel')}</button></div>`;
    wireCats(null, sheet);
    sheet.querySelectorAll('[data-target]').forEach(b => b.onclick = () => { s.target = +b.dataset.target; renderModal(); });
    const tf = sheet.querySelector('#sTarget'); tf.onchange = () => { s.target = clampTarget(tf.value); };
    sheet.querySelector('#sOk').onclick = () => {
      s.target = clampTarget(tf.value); setKeep = null;
      S.game.next = { target: s.target, ...opts() };
      if (net) Object.assign(net.room, S.game.next);
      modal = null; save(); render(); toast(t('setDone'));
    };
  }
  function endModal(sheet, game) {
    sheet.innerHTML = `<p class="big">${t(game ? 'endGameQ' : 'endRoundQ')}</p><div class="btns"><button class="go" id="yesEnd">${t(game ? 'endGame' : 'endRound')}</button><button class="ghost" data-close>${t('cancel')}</button></div>`;
    sheet.querySelector('#yesEnd').onclick = () => (game ? finishRound(true) : S.game.round.done ? closeModal() : stopRound());
  }
  function menuModal(sheet) {
    const g = S.game, run = view === 'play' && g && g.round && !g.over && isHost();
    const wire = () => sheet.querySelector('#mRank')?.addEventListener('click', () => { modal = null; rkDay = ''; go('rank'); });
    setTimeout(wire);
    sheet.innerHTML = `<h2>${t('menu')}</h2><div class="menu">
      ${langPick()}
      ${view === 'play' && g && g.history && g.history.length ? `<button class="ghost" data-open="history">${t('history')}</button>` : ''}
      ${run ? `<button class="ghost" data-dlg="settings">${t('chSet')}</button>${g.round.done ? '' : `<button class="ghost" data-dlg="endRound">${t('endRound')}</button>`}<button class="ghost" data-dlg="endGame">${t('endGame')}</button>` : ''}
      <button class="ghost" data-open="rules">${t('rules')}</button>
      ${CLOUD ? `<button class="ghost" id="mRank">${t('ranking')}</button>` : ''}
      <button class="ghost" data-open="credits">${t('credits')}</button>
      ${CLOUD ? `<a class="ghost" href="${ROOT}datenschutz.html${S.lang === 'de' ? '' : '#en'}">${t('aPrivacy')}</a>` : ''}
      ${view === 'play' && g && !net ? `<button class="ghost" data-open="confirmNew">${t('newGame')}</button>` : ''}
      ${view === 'play' && net && g && isHost() ? `<button class="ghost" id="mLobby">${t('toLobby')}</button>` : ''}
      ${net ? `<button class="ghost" data-open="confirmLeave">${t('leave')}</button>` : ''}
      <button class="go" data-close>${t('close')}</button></div>`;
    sheet.querySelector('#langSel').onchange = e => setLang(e.target.value);
    const ml = sheet.querySelector('#mLobby');
    if (ml) ml.onclick = () => { S.game = null; modal = null; save(); render(); };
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
    document.querySelectorAll('.toast').forEach(e => e.remove());
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    document.body.appendChild(el); setTimeout(() => el.remove(), 3200);
  }

  /* ================================================================ online rooms
   * The host's browser runs the game: the others send wishes ("act"), the host checks them, applies
   * them and sends the whole state back. net.js carries the encrypted messages. */
  const NKEY = 'clever11.online.v1', NETV = 5, VOTE_SECS = 30, SKIP_MS = 5000, MAXP = 8,
    VIEW_MS = 3000; // the next person's time starts this long after an answer is shown
  const rid = () => [...crypto.getRandomValues(new Uint8Array(9))].map(b => b.toString(36).padStart(2, '0')).join('');
  const isHost = () => !net || net.role === 'host';
  const member = id => net.room.members.find(m => m.id === id);
  const memberOf = i => (net ? member(S.game.players[i]?.id) : null);
  const isMember = i => !net || !!memberOf(i);
  const myP = () => (net && S.game && member(net.id) ? S.game.players.findIndex(p => p.id === net.id) : -1);
  const waitingMembers = () => (net && S.game ? net.room.members.filter(m => !S.game.players.some(p => p.id === m.id)) : []);
  const niceCode = c => c.slice(0, 3) + '-' + c.slice(3);
  const inviteUrl = () => location.href.split('#')[0] + '#' + net.code;
  function canPlay() {
    const g = S.game, r = g && g.round;
    if (!r || g.over || r.done) return false;
    return !net || (r.turn === myP() && r.pending == null && !g.vote && !net.out && !r.held && net.late !== stamp());
  }
  const unanswered = r => !r.log.some(e => e.t === 'a');
  function mayPropose(v, x) {
    const g = S.game, r = g && g.round;
    if (!r || g.over || g.vote || net.out || myP() < 0) return false;
    if (v === 'flip') { const e = r.log[x]; return BY[r.cardId].type !== 'party' && !!e && e.t === 'a' && !e.void && !e.locked; }
    if (v === 'skip') return unanswered(r) && !r.done && !r.noSkip;
    const last = r.log[r.log.length - 1];
    return !!last && r.pending == null && !last.gone && isMember(last.p) && r.noUndo !== r.log.length;
  }

  /* ---------------- actions: one device, host or guest */
  const onCard = () => { const g = S.game; return [g.gid, g.roundNo, g.round.cardId, ''].join(':'); };
  const stamp = () => { const g = S.game, r = g && g.round; return r ? [g.gid, g.roundNo, r.cardId, r.log.length, r.pending ?? '-'].join(':') : ''; };
  function act(a) {
    if (!net) {
      if (a.k === 'answer') doAnswer(a.i, a.g);
      else if (a.k === 'judge') judged(a);
      else if (a.k === 'pass') doPass();
      else if (a.k === 'next') closeVerdict();
      else if (a.k === 'round') finishRound();
      else if (a.v === 'undo') undo();
      else if (a.v === 'skip') skipCard();
      else if (a.v === 'flip') { const r = S.game.round, e = r.log[a.x]; e.ov = !e.ov; if (r.pending == null) settle(); save(); render(); }
      return;
    }
    a.at = stamp();
    if (net.role === 'host') { hostAct(net.id, a); return; }
    if (net.out) return;
    net.out = { n: Date.now(), a, tries: 0 };
    sendOut(); render();
  }
  function sendOut() {
    const o = net.out; o.tries++; o.last = Date.now();
    net.link && net.link.send('u', { m: 'act', id: net.id, n: o.n, a: o.a });
  }
  function sendLook(i) {
    if (!net) return;
    const a = { k: 'look', i, at: stamp() };
    if (net.role === 'host') hostAct(net.id, a);
    else if (net.link) net.link.send('u', { m: 'look', id: net.id, n: Date.now(), a });
  }

  /* live typing (the host may switch it on): the text goes to the host and from there to everybody, at most six times a second */
  const tick1 = () => { net.typN = Math.max((net.typN || 0) + 1, Date.now()); return net.typN; };
  function typed(v) {
    if (!net || !S.game.live) return;
    net.typ = String(v).slice(0, 80);
    if (!net.typT) net.typT = setTimeout(() => {
      if (!net) return;
      net.typT = 0;
      if (!modal || modal.type !== 'answer' || shown !== 'answer') return;
      const a = { i: modal.i, g: net.typ, at: stamp() };
      if (net.role === 'host') hostTyp(net.id, a); else if (net.link) net.link.send('u', { m: 'typ', id: net.id, n: tick1(), a });
    }, 160);
  }
  function hostTyp(id, a) {
    const g = S.game, r = g && g.round;
    if (!r || !g.live || !a || g.over || g.vote || r.done || r.held || r.pending != null || a.at !== stamp() || !g.players[r.turn] || g.players[r.turn].id !== id) return;
    const card = BY[r.cardId];
    if (!Number.isInteger(a.i) || !card.o[a.i] || card.type === 'tf' || card.type === 'rank') return;
    const x = { n: tick1(), at: stamp(), i: a.i, g: String(a.g ?? '').slice(0, 80) };
    showTyp(x); if (net.link) net.link.send('h', { typ: x });
  }
  function showTyp(x) {
    if (!x || !(x.n > (net.typing ? net.typing.n : 0))) return;
    net.typing = { n: x.n, at: String(x.at), i: x.i, g: String(x.g ?? '').slice(0, 80) };
    const el = document.getElementById('liveTx'); if (el) el.textContent = liveText();
  }
  const liveText = () => { const x = net.typing, r = S.game && S.game.round; return x && r && x.i === r.look && x.at === stamp() ? x.g : ''; };
  function liveHtml(card, r) {
    const o = r.look != null && card.o[r.look], name = o ? labelText(o) || t('option') + ' ' + (r.pos.indexOf(r.look) + 1) : '';
    return `<div class="live" style="--pc:${col(r.turn)}" aria-hidden="true"><p class="who2">${esc(pname(r.turn))}${name ? ` · ${esc(name)}` : ''}</p><p class="ltx" data-ph="${esc(r.held ? t('answered') : t('thinking'))}" id="liveTx">${esc(liveText())}</p></div>`;
  }

  /* ---------------- host: rules */
  function hostAct(id, a) {
    const g = S.game, r = g && g.round, p = g && member(id) ? g.players.findIndex(x => x.id === id) : -1;
    if (!r || g.over || p < 0 || !a) return;
    if (a.k === 'vote') { castVote(p, a); return; }
    if (g.vote || (a.at !== stamp() && !(a.v === 'flip' && String(a.at).startsWith(onCard())))) return; // overruling also works when the next answer is already in
    const mine = !r.done && r.pending == null && !r.held && r.turn === p, boss = id === net.id, card = BY[r.cardId];
    if (a.k === 'look') { const i = Number.isInteger(a.i) && card.o[a.i] ? a.i : null; if (mine && r.look !== i) { r.look = i; save(); if (!boss) render(); } }
    else if (a.k === 'answer') {
      if (!mine || !Number.isInteger(a.i) || !card.o[a.i] || derive(r).ans[a.i]) return;
      let v = a.g;
      if (card.type === 'tf') v = v === true;
      else if (card.type === 'rank') { v = Number(v); if (!(v >= 1 && v <= N && Number.isInteger(v))) return; }
      else { v = String(v ?? '').trim().slice(0, 80); if (!v) return; }
      r.look = null;
      if (unanswered(r) && Date.now() < r.openAt) { r.held = { p, i: a.i, g: v, ok: a.ok === true, ms: thought(r) }; if (boss) modal = null; save(); render(); } // time to ask for a skip
      else if (card.type === 'party') openJudge(p, a.i, v, thought(r));
      else doAnswer(a.i, v, a.ok);
    }
    else if (a.k === 'pass') { if (mine) { r.look = null; doPass(); } }
    else if (a.k === 'force') { if (boss && !r.done && r.pending == null && !memberOf(r.turn)?.on) { r.look = null; doPass(); } }
    else if (a.k === 'next') { if (r.pending != null && (boss || r.log[r.pending].p === p)) closeVerdict(); }
    else if (a.k === 'round') { if (boss && r.done) finishRound(); }
    else if (a.k === 'propose') openVote(p, a);
  }
  const voters = () => S.game.players.map((p, i) => i).filter(isMember);
  const needYes = n => Math.floor(n / 2) + 1;
  function openVote(p, a) {
    const g = S.game, r = g.round, last = r.log[r.log.length - 1];
    if (a.v === 'flip') { const e = Number.isInteger(a.x) && r.log[a.x]; if (!e || e.t !== 'a' || e.void || e.locked) return; }
    else if (a.v === 'skip') { if (!unanswered(r) || r.done || r.noSkip) return; }
    else if (a.v === 'undo') { if (!last || r.pending != null || last.gone || !isMember(last.p) || r.noUndo === r.log.length) return; }
    else return;
    g.vote = { id: rid(), v: a.v, x: a.v === 'flip' ? a.x : null, by: p, yes: [p], no: [], at: Date.now() };
    tally();
  }
  function openJudge(p, i, g, ms) { // party mode: does the answer count? Everybody but its author votes
    if (modal && modal.type === 'answer') modal = null;
    S.game.round.look = null;
    S.game.vote = { id: rid(), v: 'judge', x: null, by: p, i, g, ms, yes: [], no: [], at: Date.now() };
    tally();
  }
  const jury = () => voters().filter(i => i !== S.game.vote.by);
  function castVote(p, a) {
    const v = S.game.vote;
    if (v && v.v === 'judge' && v.by === p) return;
    if (!v || v.id !== a.id || v.yes.includes(p) || v.no.includes(p)) return;
    (a.y === true ? v.yes : v.no).push(p);
    tally();
  }
  function tally(timeUp) {
    if (S.game.vote.v === 'judge') { // half of the votes are enough; after 30 seconds only the votes cast count
      const g = S.game, v = g.vote, all = jury(), n = all.length, y = v.yes.filter(i => all.includes(i)).length, x = v.no.filter(i => all.includes(i)).length;
      if (!timeUp && y * 2 < n && x * 2 <= n) { save(); render(); return; }
      const ok = timeUp ? y >= x : y * 2 >= n;
      delete g.vote; doAnswer(v.i, v.g, ok, v.ms);
      const l = g.round.log; l[l.length - 1].y = [y, x]; save(); render();
      return;
    }
    const g = S.game, r = g.round, v = g.vote, all = voters(), n = all.length, need = needYes(n);
    v.yes = v.yes.filter(i => all.includes(i)); v.no = v.no.filter(i => all.includes(i));
    const pass = v.yes.length >= need;
    if (!pass && !timeUp && n - v.no.length >= need) { save(); render(); return; }
    delete g.vote;
    if (r.since && v.at) r.since += Date.now() - v.at; // voting is not thinking time
    g.lastVote = { id: v.id, ok: pass, yes: v.yes.length, n };
    if (pass && v.v === 'flip') { const e = r.log[v.x]; e.ov = !e.ov; settle(); }
    else if (pass && v.v === 'undo') { undo(); return; }
    else if (pass && v.v === 'skip') { skipOnline(); return; }
    else if (v.v === 'flip') r.log[v.x].locked = true; // turned down: this call stands
    else if (v.v === 'undo') r.noUndo = r.log.length;
    else r.noSkip = true;
    save(); render();
  }
  function settle() { // an answer was overruled while the round goes on: who is still in, and whose turn is it now?
    const r = S.game.round;
    if (r.done) return; // only the points change
    const d = derive(r), e = r.pending != null ? r.log[r.pending] : null;
    if (e ? d.over : !d.over && d.st[r.turn] === 'in') return;
    r.pending = null; r.look = null;
    advance(e ? e.p : r.turn); if (net) r.since += VIEW_MS;
  }
  function skipOnline() { // fresh card, fresh start: whoever had passed is back in
    const g = S.game, r = g.round, gone = r.log.filter(e => e.gone).map(e => e.p), c = drawCard(r.cardId);
    r.absent = [...new Set([...r.absent, ...gone])];
    Object.assign(r, { cardId: c.id, pos: shuffle([...Array(N).keys()]), log: [], held: null, look: null, noSkip: false, noUndo: null, since: Date.now(), openAt: Date.now() + SKIP_MS });
    const st = derive(r).st;
    r.turn = st[g.starter] === 'in' ? g.starter : nextIn(st, g.starter);
    modal = null; save(); render();
  }
  function release() { // host: show the first answer once the skip time is over
    const g = S.game, r = g && g.round;
    if (!r || !r.held || g.vote || Date.now() < r.openAt) return;
    const h = r.held; r.held = null; if (BY[r.cardId].type === 'party') openJudge(h.p, h.i, h.g, h.ms); else doAnswer(h.i, h.g, h.ok, h.ms);
  }
  const waitSecs = () => Math.max(0, Math.ceil(((net.role === 'host' ? S.game.round.openAt : net.openAt) - Date.now()) / 1000)) || 0;
  function fastTick() {
    if (net.role === 'host') release();
    const el = document.getElementById('skLeft');
    if (el && net && S.game && S.game.round) { const n = waitSecs(); el.textContent = n ? ` · ${n} ${t('secs')}` : ''; }
  }
  function seatPlayers() { // start of a round: seat newcomers, list who is gone
    const g = S.game;
    for (const m of waitingMembers()) g.players.push({ id: m.id, name: m.name, score: 0 });
    return g.players.map((p, i) => i).filter(i => !isMember(i));
  }
  function startOnline() {
    const ms = net.room.members;
    if (ms.length < 2) return;
    S.game = { gid: rid(), players: ms.map(m => ({ id: m.id, name: m.name, score: 0 })), target: net.room.target, mode: cleanMode(net.room.mode), cats: cleanCats(net.room.cats), lv: cleanLv(net.room.lv), limit: cleanLimit(net.room.limit), live: !!net.room.live, roundNo: 0, starter: Math.floor(Math.random() * ms.length), round: null, over: false };
    modal = null; newRound(); save(); render();
    window.scrollTo({ top: 0 });
  }
  function removeMember(id, ban) {
    const g = S.game, p = g ? g.players.findIndex(x => x.id === id) : -1;
    if (id === net.id || !member(id)) return;
    if (ban) net.banned.push({ id, name: member(id).name });
    net.room.members = net.room.members.filter(m => m.id !== id);

    const r = g && !g.over && p >= 0 ? g.round : null;
    if (g && g.vote && g.vote.v === 'judge' && g.vote.by === p) delete g.vote;
    if (r && !r.done) {
      const turn = r.turn === p;
      if (r.held && r.held.p === p) r.held = null;
      if (derive(r).st[p] === 'in') r.log.push({ t: 'p', p, turn: r.turn, gone: true });
      if (turn) { r.pending = null; r.look = null; advance(p); }
    }
    if (g && g.vote) tally(); else { save(); render(); }
  }
  function setSeats(n) {
    net.room.max = Math.max(2, net.room.members.length, Math.min(MAXP, n));
    save(); render();
  }

  /* ---------------- host: messages */
  /* the host's device judges the answers, so it needs the languages of all the others too */
  function speaks(m, lang) { if (typeof lang === 'string' && Object.hasOwn(LANGS, lang) && m.lang !== lang) { m.lang = lang; save(); } if (m.lang) loadLang(m.lang); }
  function hostMsg(kind, o) {
    if (kind !== 'u' || !o || typeof o.id !== 'string') return;
    const id = o.id.slice(0, 40), m = member(id), deny = err => net.link.send('h', { to: id, err });
    if (id === net.id) return;
    if (m) { net.seen[id] = Date.now(); if (!m.on) { m.on = true; save(); render(); } speaks(m, o.lang); }
    if (o.m === 'join') {
      if (o.v !== NETV) return deny('version');
      if (net.banned.some(b => b.id === id)) return deny('banned');
      if (!m) {
        if (net.room.members.length >= net.room.max) return deny('full');
        let name = String(o.name || '').trim().slice(0, 18) || t('player'), k = 2;
        const base = name.slice(0, 15), old = S.game && S.game.players.find(p => p.id === id);
        while (net.room.members.some(x => x.name === name)) name = base + ' ' + k++;
        net.seen[id] = Date.now();
        const neu = { id, name: old ? old.name : name, on: true }; net.room.members.push(neu); speaks(neu, o.lang);
        save(); render();
      } else broadcast();
    } else if (!m) return;
    else if (o.m === 'leave') removeMember(id);
    else if (o.m === 'typ') { if (o.n > (net.typs[id] || 0)) { net.typs[id] = o.n; hostTyp(id, o.a); } }
    else if (o.m === 'look') { if (o.n > (net.looks[id] || 0)) { net.looks[id] = o.n; hostAct(id, o.a); } }
    else if (o.m === 'act') {
      if (!(o.n > (net.ack[id] || 0))) return broadcast(); // came in twice, or the reply got lost
      net.ack[id] = o.n; hostAct(id, o.a); broadcast();
    }
  }
  function outGame() { // a held answer stays secret, and clocks differ: send the time left instead
    const g = S.game, r = g && g.round;
    if (!r) return { game: g };
    const { held, openAt, ...round } = r;
    return { wait: Math.max(0, openAt - Date.now()), left: g.limit ? timeLeft() : null, game: { ...g, round: held ? { ...round, held: { p: held.p } } : round } };
  }
  function broadcast() {
    if (!net || net.role !== 'host' || net.bc) return;
    net.bc = setTimeout(() => {
      if (!net) return;
      net.bc = 0; net.seq = Math.max(net.seq + 1, Date.now());
      if (net.link) net.link.send('s', { v: NETV, seq: net.seq, host: net.id, room: net.room, ack: net.ack, ...outGame() }, true);
    }, 20);
  }
  function netSave() {
    if (!net) return;
    const h = net.role === 'host';
    store.set(NKEY, { ts: Date.now(), role: net.role, code: net.code, id: net.id, name: net.name, ...(h ? { room: net.room, banned: net.banned, ack: net.ack, game: S.game } : {}) });
    if (h) broadcast();
  }

  /* ---------------- guest: messages */
  function guestMsg(kind, o) {
    if (kind === 's' && o === null) { if (net.in) leaveRoom(t('closed'), true); return; }
    if (!o) return;
    if (kind === 'h') {
      if (o.to) { if (o.to === net.id && !net.in && ['full', 'banned', 'version'].includes(o.err)) { S.setup.join = net.code; leaveRoom(t(o.err), true); } return; }
      if (o.typ && net.in) showTyp(o.typ);
      if (o.seq > net.seq && net.in) hello();
      sawHost(); return;
    }
    if (o.v !== NETV || !(o.seq > net.seq)) return;
    const st = cleanState(o);
    if (!st) return;
    const was = S.game && S.game.round, wasNo = S.game && S.game.roundNo, wasDone = was && was.done;
    net.openAt = Date.now() + Math.max(0, Math.min(SKIP_MS, Number(o.wait) || 0));
    net.dead = o.left == null || !Number.isFinite(+o.left) ? 0 : Date.now() + Math.max(-2000, Math.min(600000, +o.left));
    net.seq = o.seq; net.hostId = String(o.host);
    const inNow = st.room.members.some(m => m.id === net.id);
    if (!inNow) { if (net.in) leaveRoom(t('banned'), true); return; } // not registered yet, or removed
    const first = !net.in; net.in = true;
    sawHost();
    if (net.out && Number(o.ack && o.ack[net.id]) >= net.out.n) net.out = null;
    const sig = JSON.stringify([st, !!net.out]);
    if (!first && sig === net.sig) return;
    net.sig = sig; net.room = st.room; S.game = st.game;
    if (first) netSave();
    render();
    const r = S.game && S.game.round;
    if (r && r.done && !wasDone) setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
    else if (view === 'play' && r && S.game.roundNo !== wasNo) window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function sawHost() { net.hostSeen = Date.now(); if (net.quiet) { net.quiet = false; netbar(); } }
  const hello = () => net && net.link && net.link.send('u', { m: 'join', id: net.id, name: net.name, v: NETV, lang: S.lang });

  /* the state comes from another person's browser: keep only what the game expects */
  function cleanState(o) {
    try {
      const int = v => { v = Math.trunc(Number(v)); if (!Number.isFinite(v)) throw 0; return v; };
      const s = (v, n) => String(v ?? '').slice(0, n), arr = (v, n) => { if (!Array.isArray(v)) throw 0; return v.slice(0, n); };
      const ints = (v, n) => arr(v || [], n).map(int), opt = v => (v == null ? null : int(v));
      const members = arr(o.room.members, MAXP).map(m => ({ id: s(m.id, 40), name: s(m.name, 24), on: !!m.on }));
      const room = { max: int(o.room.max), target: int(o.room.target), mode: cleanMode(o.room.mode), cats: cleanCats(o.room.cats), lv: cleanLv(o.room.lv), limit: cleanLimit(o.room.limit), live: !!o.room.live, members };
      if (!o.game) return { room, game: null };
      const G = o.game, players = arr(G.players, 60).map(p => ({ id: s(p.id, 40), name: s(p.name, 24), score: int(p.score) })), n = players.length;
      const who = v => { v = int(v); if (v < 0 || v >= n) throw 0; return v; };
      const log = (l, card) => arr(l, 200).map(e => {
        const b = { t: e.t === 'a' ? 'a' : 'p', p: who(e.p), turn: int(e.turn) };
        if (b.t === 'p') { if (e.gone) b.gone = true; if (e.out) b.out = true; return b; }
        const i = int(e.i); if (!card.o[i]) throw 0;
        return { ...b, i, g: typeof e.g === 'boolean' || typeof e.g === 'number' ? e.g : s(e.g, 80), auto: !!e.auto, ov: !!e.ov, ms: opt(e.ms), void: !!e.void, locked: !!e.locked, ...(e.y ? { y: ints(e.y, 2) } : {}) };
      });
      const cardOf = id => { const c = BY[id]; if (!c) throw 0; return c; };
      const R = G.round, card = cardOf(R.cardId), rlog = log(R.log, card), pos = ints(R.pos, N);
      if (pos.length !== N || new Set(pos).size !== N || pos.some(i => !card.o[i])) throw 0;
      const round = { cardId: card.id, pos, log: rlog, done: !!R.done, turn: R.done ? -1 : who(R.turn), base: ints(R.base, 60), absent: ints(R.absent, 60), pending: opt(R.pending), look: opt(R.look), held: R.held ? { p: who(R.held.p) } : null, noSkip: !!R.noSkip, noUndo: opt(R.noUndo) };
      if (round.pending != null && rlog[round.pending]?.t !== 'a') throw 0;
      const game = { gid: s(G.gid, 40), players, target: int(G.target), mode: cleanMode(G.mode), cats: cleanCats(G.cats), lv: cleanLv(G.lv), limit: cleanLimit(G.limit), live: !!G.live, tie: !!G.tie, roundNo: int(G.roundNo), over: !!G.over, winner: G.over ? who(G.winner) : null, tieNote: !!G.tieNote, round,
        history: arr(G.history || [], 500).filter(h => BY[h.cardId]).map(h => ({ no: int(h.no), cardId: s(h.cardId, 60), log: log(h.log, BY[h.cardId]), n: int(h.n), absent: ints(h.absent, 60) })) };
      if (G.vote) {
        const v = G.vote, x = opt(v.x); if (v.v === 'flip' && rlog[x]?.t !== 'a') throw 0;
        game.vote = { id: s(v.id, 40), v: s(v.v, 8), x, by: who(v.by), yes: ints(v.yes, 60), no: ints(v.no, 60) };
        if (v.v === 'judge') { game.vote.i = int(v.i); game.vote.g = s(v.g, 80); if (!card.o[game.vote.i]) throw 0; }
      }
      if (G.lastVote) game.lastVote = { id: s(G.lastVote.id, 40), ok: !!G.lastVote.ok, yes: int(G.lastVote.yes), n: int(G.lastVote.n) };
      return { room, game };
    } catch (e) { return null; }
  }

  /* ---------------- connection */
  let unlock = null; // one host tab per room: a second tab with the same link must not run the game too
  function hostLock(code) {
    if (!navigator.locks) return Promise.resolve(true);
    return new Promise(res => {
      navigator.locks.request('clever11-host-' + code, { ifAvailable: true }, l => {
        res(!!l); return l ? new Promise(done => { unlock = done; }) : null;
      }).catch(() => res(true));
    });
  }
  async function goOnline(o) { // o: {role, code, name} for a new room or guest, or a saved session
    if (net) return;
    const h = o.role === 'host', me = { id: o.id || (S.device = S.device || rid()), name: o.name };
    stash = S.game;
    net = { role: o.role, code: o.code, ...me, seq: 0, out: null, up: false, in: h, born: Date.now(), hostSeen: 0, looks: {}, seen: {}, typs: {}, views: [], banned: o.banned || [], ack: o.ack || {},
      room: o.room || { max: Math.max(2, Math.min(MAXP, S.setup.seats || 4)), target: S.setup.target, ...opts(true), members: h ? [{ ...me, on: true }] : [] } };
    if (h) for (const m of net.room.members) { net.seen[m.id] = Date.now(); if (m.lang) loadLang(m.lang); }
    S.game = h ? o.game || null : null;
    modal = null;
    history.replaceState(history.state, '', '#' + net.code);
    save();
    if (view !== 'play') go('play'); else render();
    const mine = net;
    try {
      const link = await window.C11Net.join(net.code, h ? ['u'] : ['s', 'h'], (k, m) => { if (net === mine) (h ? hostMsg : guestMsg)(k, m); }, up => {
        if (net !== mine) return;
        net.up = up; if (up) { net.ever = true; h ? broadcast() : hello(); }
        if (!S.game) render(); netbar();
      });
      if (net !== mine) { link.close(); return; }
      net.link = link; if (link.isUp()) h ? broadcast() : hello();
      net.fast = setInterval(fastTick, 200); net.timer = setInterval(tick, 1000); net.tickAt = Date.now();
    } catch (e) { leaveRoom(t('noNet'), true); }
  }
  function tick() {
    const now = Date.now(), nap = now - net.tickAt > 9000, g = S.game; net.tickAt = now; net.n = (net.n || 0) + 1;
    if (net.role === 'host') {
      if (net.n % 6 === 0) net.link.send('h', { seq: net.seq });
      if (nap || !net.up) for (const m of net.room.members) net.seen[m.id] = now; // I was asleep, not they
      let ch = false;
      for (const m of net.room.members) { const on = m.id === net.id || now - (net.seen[m.id] || 0) < 22000; if (on !== m.on) { m.on = on; ch = true; } }
      if (ch) { save(); render(); }
      if (g && g.vote && voteLeft() <= 0) tally(true);
    } else {
      if (net.in) { if (net.n % 6 === 0) net.link.send('u', { m: 'ping', id: net.id, lang: S.lang }); } else if (net.n % 4 === 0) hello();
      if (net.out && now - net.out.last > 2500) { if (net.out.tries < 6) sendOut(); else { net.out = null; net.sig = ''; hello(); toast(t('notSent')); render(); } }
      const quiet = net.in && now - net.hostSeen > 20000 && !nap;
      if (quiet !== !!net.quiet) { net.quiet = quiet; netbar(); }
    }
    if (!g && (!net.in || !net.ever) && net.n % 3 === 0) render(); // "connecting" may turn into "no answer"
    if (g && g.vote) { const el = document.getElementById('vLeft'); if (el) el.textContent = Math.max(0, voteLeft()) + ' ' + t('secs'); }
  }
  function voteLeft() { // counted on every device by itself, clocks differ
    const v = S.game.vote;
    if (!net.vt || net.vt.id !== v.id) net.vt = { id: v.id, end: Date.now() + VOTE_SECS * 1000 };
    return Math.ceil((net.vt.end - Date.now()) / 1000);
  }
  function leaveRoom(msg, quiet) {
    const n = net; if (!n) return;
    clearInterval(n.timer); clearInterval(n.fast); clearTimeout(n.bc);
    if (n.link) {
      if (!quiet) n.role === 'host' ? n.link.send('s', null, true) : n.link.send('u', { m: 'leave', id: n.id });
      setTimeout(() => n.link.close(), 400);
    }
    if (unlock) { unlock(); unlock = null; }
    net = null; S.game = stash; stash = null; modal = null;
    try { localStorage.removeItem(NKEY); } catch (e) { /* storage unavailable */ }
    history.replaceState(history.state, '', location.href.split('#')[0]);
    if (msg && view === 'play') { oErr = msg; view = 'online'; } else if (msg) toast(msg);
    save(); render(); netbar();
    if (!msg && view === 'play') goHome();
  }
  function netbar() {
    const el = document.getElementById('netbar');
    const msg = !net || !S.game ? '' : net.ever && !net.up ? t('lostNet') : net.quiet ? t('hostGone') : '';
    el.textContent = msg; el.hidden = !msg;
  }
  /* online everybody closes the result screens on their own: net.views = answers this device still has to show, as {no, i} (round, place in its log) */
  const logOf = no => (no === S.game.roundNo ? S.game.round : (S.game.history || []).find(h => h.no === no));
  function newViews() {
    const g = S.game, r = g && g.round, at = net.at;
    if (!r) { net.views = []; net.at = null; return; }
    if (!at || at.gid !== g.gid) net.views = []; // just arrived: start with what comes next
    else for (let no = at.no; no <= g.roundNo; no++) {
      const l = (logOf(no) || { log: [] }).log;
      if (no === at.no) net.views = net.views.filter(v => v.no !== no || v.i < l.length); // taken back
      for (let i = no === at.no ? at.len : 0; i < l.length; i++) if (l[i].t === 'a' && !hides(l[i])) net.views.push({ no, i });
    }
    net.views = net.views.filter(v => v.no >= g.roundNo - 1);
    net.at = { gid: g.gid, no: g.roundNo, len: r.log.length };
  }
  function closeView(all) {
    const r = S.game.round, gone = net.views.splice(0, all ? net.views.length : 1);
    modal = null;
    if (r.pending != null && r.log[r.pending].p === myP() && gone.some(v => v.no === S.game.roundNo && v.i === r.pending)) act({ k: 'next' });
    else render();
    if (r.done && !net.views.length) setTimeout(() => document.getElementById('summary')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  }
  function netRendered() { // after every render while online
    netbar();
    const lv = S.game && S.game.lastVote, id = lv ? lv.id : null;
    if (net.lv !== undefined && id && id !== net.lv) toast(`${lv.ok ? t('vPassed') : t('vFailed')} (${lv.yes}/${lv.n})`);
    net.lv = id;
  }
  function readHash() {
    const code = window.C11Net.parseCode(location.hash), saved = store.get(NKEY);
    if (net) { if (code && code !== net.code) history.replaceState(history.state, '', '#' + net.code); return; }
    if (saved && saved.code && Date.now() - saved.ts < 12 * 3600e3 && (!code || code === saved.code)) {
      if (saved.role !== 'host') { goOnline(saved); return; }
      hostLock(saved.code).then(free => {
        if (net) return;
        if (free) goOnline(saved); else { oErr = t('otherTab'); go('online'); }
      });
      return;
    }
    if (code) { S.setup.join = code; oErr = ''; save(); go('online'); }
  }

  /* ---------------- online screens */
  let oErr = '';
  function onlineForm() {
    const s = S.setup;
    return `<div class="stack">
        <p class="note">${t('onlineHint')}</p>
        <label class="field">${t('yourName')}<input id="oName" maxlength="18" autocomplete="off" value="${esc(s.me || '')}"></label>
        <p class="err" role="alert" ${oErr ? '' : 'hidden'}>${esc(oErr)}</p>
        ${s.join ? '' : `<button class="go" type="submit" id="oCreate">${t('create')}</button><div class="orline">${t('orJoin')}</div>`}
        <div class="joinrow"><input id="oCode" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${t('codePh')}" aria-label="${t('roomCode')}" value="${s.join ? niceCode(s.join) : ''}">
          <button class="${s.join ? 'go' : 'ghost'}" type="${s.join ? 'submit' : 'button'}" id="oJoin">${t('join')}</button></div>
        ${s.join ? `<button class="link" type="button" id="oOwn">${t('create')}</button>` : ''}
      </div>`;
  }
  function wireOnlineForm() {
    const s = S.setup, $ = q => app.querySelector(q);
    const fail = (msg, el) => { oErr = msg; const p = $('.err'); p.textContent = msg; p.hidden = false; $(el).focus(); };
    const go = role => {
      s.me = $('#oName').value.trim();
      const code = role === 'host' ? window.C11Net.newCode() : window.C11Net.parseCode($('#oCode').value);
      if (!s.me) return fail(t('needName'), '#oName');
      if (!code) return fail(t('badCode'), '#oCode');
      oErr = ''; s.join = ''; if (role === 'host') hostLock(code); goOnline({ role, code, name: s.me });
    };
    $('#oName').oninput = e => { s.me = e.target.value; save(); };
    $('#oJoin').onclick = e => { e.preventDefault(); go('client'); };
    $('#oCode').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); go('client'); } };
    if ($('#oOwn')) $('#oOwn').onclick = () => { s.join = ''; history.replaceState(history.state, '', location.href.split('#')[0]); save(); render(); };
    $('#setupForm').onsubmit = e => { e.preventDefault(); go(s.join ? 'client' : 'host'); };
  }
  function roomHtml() {
    const R = net.room, h = isHost(), g = S.game;
    const rows = R.members.map(m => {
      const i = g ? g.players.findIndex(p => p.id === m.id) : R.members.indexOf(m), tags = [m.id === (h ? net.id : net.hostId) ? t('host') : '', m.id === net.id ? t('you') : '', m.on ? '' : t('offline')].filter(Boolean).join(', ');
      return `<li><span class="dot" style="background:${col(Math.max(0, i))}"></span><span>${esc(m.name)}${tags ? ` <small>(${tags})</small>` : ''}</span>
        ${h && m.id !== net.id ? `<button type="button" class="flip" data-kick="${esc(m.id)}">${net.kick === m.id ? t('kickSure') : t('kick')}</button>` : ''}</li>`;
    }).join('') + `<li class="empty">${t('free')}</li>`.repeat(Math.max(0, R.max - R.members.length)) + (h ? net.banned.map(b => `<li class="empty"><s>${esc(b.name)}</s><button type="button" class="flip" data-back="${esc(b.id)}">${t('allowBack')}</button></li>`).join('') : '');
    return `<div class="codebox"><small>${t('roomCode')}</small><b>${niceCode(net.code)}</b></div>
      <div class="btns"><button type="button" class="ghost" id="rCopy">${t('copyLink')}</button>${navigator.share ? `<button type="button" class="ghost" id="rShare">${t('share')}</button>` : ''}</div>
      <div class="row"><span class="lbl">${t('seats')}</span>${h ? `<div class="stepper"><button type="button" id="rMinus" aria-label="−" ${R.max <= Math.max(2, R.members.length) ? 'disabled' : ''}>−</button><output>${R.max}</output><button type="button" id="rPlus" aria-label="+" ${R.max >= MAXP ? 'disabled' : ''}>+</button></div>` : `<b>${R.members.length} / ${R.max}</b>`}</div>
      <ul class="mem">${rows}</ul>`;
  }
  function wireRoom(el) {
    const $ = q => el.querySelector(q);
    $('#rCopy').onclick = async () => {
      try { await navigator.clipboard.writeText(inviteUrl()); toast(t('copied')); } catch (e) { toast(inviteUrl()); }
    };
    if ($('#rShare')) $('#rShare').onclick = () => navigator.share({ title: 'Clever11', text: `${t('shareText')} ${t('roomCode')}: ${niceCode(net.code)}`, url: inviteUrl() }).catch(() => {});
    if ($('#rMinus')) { $('#rMinus').onclick = () => { S.setup.seats = net.room.max - 1; setSeats(net.room.max - 1); }; $('#rPlus').onclick = () => { S.setup.seats = net.room.max + 1; setSeats(net.room.max + 1); }; }
    el.querySelectorAll('[data-back]').forEach(b => b.onclick = () => { net.banned = net.banned.filter(x => x.id !== b.dataset.back); save(); render(); });
    el.querySelectorAll('[data-kick]').forEach(b => b.onclick = () => {
      if (net.kick === b.dataset.kick) { net.kick = ''; removeMember(b.dataset.kick, true); } else { net.kick = b.dataset.kick; render(); }
    });
  }
  function renderLobby() {
    const h = isHost(), R = net.room, waited = Date.now() - net.born;
    if (!net.in || (h && !net.ever)) {
      const msg = !net.ever ? (waited > 15000 ? t('noNet') : t('connecting')) : !net.in && waited > 12000 ? t('noRoom') : t('connecting');
      app.innerHTML = `<section class="panel lobby"><div class="codebox"><small>${t('roomCode')}</small><b>${niceCode(net.code)}</b></div><p class="big center" role="status">${esc(msg)}</p>
        <button class="ghost" id="lLeave">${t('cancel')}</button></section>`;
      app.querySelector('#lLeave').onclick = () => leaveRoom();
      return;
    }
    const typing = document.activeElement && document.activeElement.id === 'lTarget' ? document.activeElement.value : null;
    app.innerHTML = `<section class="panel lobby">${roomHtml()}
        <div class="row"><span class="lbl">${t('target')}</span>${h ? `<div class="chips">${[10, 15, 20, 30, 50].map(v => `<button type="button" class="chip" data-target="${v}" aria-pressed="${R.target === v}">${v}</button>`).join('')}
          <input type="number" id="lTarget" min="3" max="500" value="${R.target}" aria-label="${t('target')}" style="width:84px"> <span>${t('points')}</span></div>` : `<b>${R.target} ${t('points')}</b>`}</div>
        ${optsHtml(h, h ? opts() : R)}
        ${hideRow()}
        ${h ? `<button class="go" id="lStart" ${R.members.length < 2 || noneChosen() ? 'disabled' : ''}>${t('start')}</button>${R.members.length < 2 ? `<p class="note">${t('needTwo')}</p>` : ''}` : `<p class="big center">${t('waitHostStart')}</p>`}
        <button class="ghost" id="lLeave">${t('leave')}</button></section>`;
    wireRoom(app);
    app.querySelectorAll('[data-hs]').forEach(b => b.onclick = () => { S.setup.hideO = !!b.dataset.hs; save(); render(); app.querySelector(`[data-hs="${b.dataset.hs}"]`)?.focus({ preventScroll: true }); });
    app.querySelector('#lLeave').onclick = () => { modal = { type: 'confirmLeave' }; renderModal(); };
    if (!h) return;
    wireCats(() => { Object.assign(net.room, opts()); });
    const setT = v => { net.room.target = S.setup.target = clampTarget(v); save(); render(); };
    app.querySelectorAll('[data-target]').forEach(b => b.onclick = () => setT(b.dataset.target));
    const tf = app.querySelector('#lTarget'); tf.onchange = () => setT(tf.value);
    if (typing !== null) { tf.value = typing; tf.focus(); }
    app.querySelector('#lStart').onclick = () => { if (+tf.value !== net.room.target) net.room.target = clampTarget(tf.value); startOnline(); };
  }
  function roomModal(sheet) {
    sheet.innerHTML = `${roomHtml()}<button class="go" data-close>${t('close')}</button>`;
    wireRoom(sheet);
  }
  function voteModal(sheet) {
    const g = S.game, r = g.round, v = g.vote, card = BY[r.cardId], me = myP();
    if (v.v === 'judge') {
      const voted = v.yes.includes(me) || v.no.includes(me), all = jury();
      sheet.innerHTML = `<div class="vtop"><h2>${t('judgeQ')}</h2><b id="vLeft">${Math.max(0, voteLeft())} ${t('secs')}</b></div>
        <p class="who2" style="--pc:${col(v.by)}">${esc(pname(v.by))}</p>${optionHead(card, v.i)}<p class="say">${esc(v.g)}</p>
        <ul class="votes">${all.map(i => `<li style="--pc:${col(i)}">${v.yes.includes(i) || v.no.includes(i) ? '✉️' : '…'} ${esc(pname(i))}</li>`).join('')}</ul>
        ${me === v.by || me < 0 ? `<p class="big center">${t('judgeWait')}</p>` : voted || net.out ? `<p class="big center">${t('vMine')}</p>` : `<div class="tfb"><button class="tt" data-y="1">👍 ${t('counts')}</button><button class="tff" data-y="0">👎 ${t('countsNot')}</button></div>`}
        <p class="note">${t('judgeTie')}</p>`;
      sheet.querySelectorAll('[data-y]').forEach(b => b.onclick = () => act({ k: 'vote', id: v.id, y: b.dataset.y === '1' }));
      return;
    }
    const all = voters(), e = v.v === 'flip' ? r.log[v.x] : null;
    const key = v.v === 'undo' ? 'vUndo' : v.v === 'skip' ? 'vSkip' : okOf(e) ? 'vFlipBad' : 'vFlipOk';
    const title = t(key).replace('{a}', () => pname(v.by)).replace('{b}', () => (e ? pname(e.p) : ''));
    const last = r.log[r.log.length - 1];
    let ctx = '';
    if (e) ctx = `${optionHead(card, e.i, true)}<dl class="vd"><dt>${t('given')}</dt><dd>${esc(givenText(card, e.g))}</dd><dt>${t('solution')}</dt><dd><b>${esc(solution(card, e.i))}</b></dd></dl>`;
    else if (v.v === 'undo' && last) ctx = `<p class="mq">${t('lastAct')}: ${esc(pname(last.p))} ${last.t === 'p' ? t('passesAct') : `– ${esc(labelText(card.o[last.i]))}: ${quote(esc(givenText(card, last.g)))}`}</p>`;
    else ctx = `<p class="mq">${esc(tx(card.q))}</p>`;
    const voted = v.yes.includes(me) || v.no.includes(me);
    sheet.innerHTML = `<div class="vtop"><h2>${t('vote')}</h2><b id="vLeft">${Math.max(0, voteLeft())} ${t('secs')}</b></div>
      <p class="big">${esc(title)}</p>${ctx}
      <ul class="votes">${all.map(i => `<li style="--pc:${col(i)}">${v.yes.includes(i) ? '✓' : v.no.includes(i) ? '✗' : '…'} ${esc(pname(i))}</li>`).join('')}</ul>
      <p class="note">${t('vNeed').replace('{k}', needYes(all.length)).replace('{n}', all.length)}</p>
      ${me < 0 ? '' : voted || net.out ? `<p class="big">${t('vMine')}</p>` : `<div class="btns"><button class="go" id="vYes">${t('vYes')}</button><button class="ghost" id="vNo">${t('vNo')}</button></div>`}`;
    if (sheet.querySelector('#vYes')) {
      sheet.querySelector('#vYes').onclick = () => act({ k: 'vote', id: v.id, y: true });
      sheet.querySelector('#vNo').onclick = () => act({ k: 'vote', id: v.id, y: false });
    }
  }

  /* ================================================================ daily game
   * One card per day (German time), the same for everyone, one attempt, one clock for all 11 slices.
   * Without a login everything stays on this device; with one, account.js keeps a copy in the account and enters the ranking. */
  const DKEY = 'clever11.daily.v1', AKEY = 'clever11.account.v1', GKEY = 'clever11.guest.v1', DAY1 = '2026-12-23', LIMIT = N * 30000;
  const CLOUD = window.C11Acc && window.C11Acc.on ? window.C11Acc : null;
  let acc = CLOUD ? store.get(AKEY) : null; // {uid, mail, pw, name}: who is logged in on this device
  let D = null;
  const dStore = () => (acc ? DKEY + '.' + acc.uid : DKEY); // every account has its own results here, and so do guests
  const dOpen = () => {
    D = store.get(dStore());
    if (!D || !D.days) D = { v: 1, days: {} };
    for (const r of Object.values(D.days)) if (r.c && r.c.id === r.card && Array.isArray(r.c.o)) BY[r.card] = r.c; // attempts keep their card
  };
  dOpen();
  const dSave = () => store.set(dStore(), D);
  const dayMs = d => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
  const shiftDay = (d, n) => new Date(dayMs(d) + n * 864e5).toISOString().slice(0, 10);
  const dayNo = d => Math.round((dayMs(d) - dayMs(DAY1)) / 864e5) + 1;
  const berlin = () => Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date()).map(p => [p.type, p.value]));
  const today = () => { const b = berlin(); return `${b.year}-${b.month}-${b.day}`; };
  const toMidnight = () => { const b = berlin(); return 86400 - (+b.hour * 3600 + +b.minute * 60 + +b.second); };
  const dayText = (d, o) => new Intl.DateTimeFormat(locale(), { timeZone: 'UTC', ...(o || { weekday: 'long', day: 'numeric', month: 'long' }) }).format(dayMs(d));
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); h = Math.imul(h ^ h >>> 15, 2246822507); return (h ^ h >>> 13) >>> 0; };
  /* The first days have cards of their own (daily/001.js …), loaded only when their day has come; after that the deck is used. */
  const PLANNED = 100, DAYV = 5, planned = d => dayNo(d) >= 1 && dayNo(d) <= PLANNED, DC = {}, asked = {};
  window.C11Day = (n, code) => {
    const b = Uint8Array.from(atob(code), (c, i) => c.charCodeAt(0) ^ 'Clever11'.charCodeAt(i % 8) ^ (i & 63));
    const c = JSON.parse(new TextDecoder().decode(b));
    DC[n] = c; BY[c.id] = c; for (const l in PACK) localize(c, l);
  };
  function loadDay(d) { // true as soon as the day's card is there, false if it can't be loaded
    const n = dayNo(d);
    if (!planned(d) || DC[n]) return Promise.resolve(true);
    return asked[n] || (asked[n] = new Promise(done => {
      const el = document.createElement('script'), end = () => { clearTimeout(tm); el.remove(); delete asked[n]; done(!!DC[n]); };
      const tm = setTimeout(end, 12000);
      el.onload = el.onerror = end;
      el.src = `${ROOT}daily/${String(n).padStart(3, '0')}.js?v=${DAYV}`;
      document.head.appendChild(el);
    }));
  }
  function dailyPick(d) { // same card and same slice order on every device; null while the card isn't loaded
    const ids = CARDS.map(c => c.id).filter(id => !HOME.has(id)).sort((a, b) => hash('d11' + a) - hash('d11' + b) || (a < b ? -1 : 1)), L = ids.length;
    let x = hash('pos' + d) || 1;
    const rnd = () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; };
    const pos = [...Array(N).keys()];
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pos[i], pos[j]] = [pos[j], pos[i]]; }
    if (planned(d)) { const c = DC[dayNo(d)]; return c ? { card: c.id, pos, c } : null; }
    return { card: ids[((dayNo(d) - 1) % L + L) % L], pos };
  }
  const mmss = ms => { const s = Math.max(0, Math.round(ms / 1000)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const hms = s => [s / 3600, s / 60 % 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':');

  function dFinish(r) {
    const all = Object.values(r.a);
    r.score = all.filter(a => a.ok).length;
    r.ms = all.length === N ? Math.min(LIMIT, Math.max(...all.map(a => a.t))) : LIMIT; // unanswered slices cost the full time
    r.end = r.start + r.ms;
    dSave();
    aSync();
  }
  /* the day on screen: an attempt that is still running wins over a new day */
  function dDay() {
    for (const [d, r] of Object.entries(D.days)) if (!r.end) { if (r.start > Date.now()) r.start = Date.now(); if (Date.now() - r.start < LIMIT) return d; dFinish(r); } // (a device clock may be set back)
    return view === 'daily' && dView && D.days[dView] ? dView : today(); // a result stays readable after midnight
  }
  const dRec = d => { const r = D.days[d]; return r && BY[r.card] ? r : null; };
  let dView = '';            // day of the attempt opened on the daily screen
  let dSeen = '';            // what the screen last showed, to notice "time is up" and midnight
  const dKey = () => { const d = dDay(), r = dRec(d); return today() + d + (r ? (r.end ? 'e' : 'r') : '-'); };
  function dStats() {
    const done = Object.keys(D.days).filter(d => D.days[d].end).sort(), rs = done.map(d => D.days[d]), n = rs.length;
    let best = 0, run = 0, prev = '';
    for (const d of done) { run = prev && shiftDay(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
    const now = prev === today() || prev === shiftDay(today(), -1) ? run : 0;
    const dist = Array(N + 1).fill(0); rs.forEach(r => dist[r.score]++);
    const avg = f => (n ? rs.reduce((a, r) => a + f(r), 0) / n : 0);
    return { n, streak: now, longest: best, avg: avg(r => r.score), time: avg(r => r.ms), top: n ? Math.max(...rs.map(r => r.score)) : 0, dist };
  }
  const oneDigit = v => v.toLocaleString(locale(), { maximumFractionDigits: 1 });
  const days = n => `${n} ${n === 1 ? t('day') : t('days')}`;

  function dAnswer(i, g) { // g === null: "I don't know"
    const d = dDay(), r = dRec(d);
    modal = null;
    if (r && !r.end && !r.a[i]) {
      const card = BY[r.card];
      r.a[i] = { g, ok: g !== null && judge(card, i, g), t: Date.now() - r.start };
      r.last = i;
      if (Object.keys(r.a).length === N) dFinish(r); else dSave();
    }
    render();
    if (r && r.end) window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderDaily() {
    const d = dDay(), r = dRec(d);
    if (r) dView = d;
    if (r && r.end) { renderDailyResult(d, r); return; }
    const pick = r || dailyPick(d);
    if (!pick) { go('home'); return; }
    const card = BY[pick.card], ans = r ? r.a : {}, n = Object.keys(ans).length;
    const typeLabel = { tf: t('tf'), rank: t('rankT'), num: t('num') }[card.type] || t('text');
    const last = r && r.last != null ? ans[r.last] : null;
    const pips = Object.values(ans).sort((a, b) => a.t - b.t).map(a => `<i class="${a.ok ? 'ok' : 'bad'}"></i>`).join('') + '<i></i>'.repeat(N - n);
    app.innerHTML = `
      <section class="game daily${spinning ? ' await' : ''}">
        <div class="dbar"><b>${esc(t('dailyNo'))} ${dayNo(d)}</b><span class="pips" role="img" aria-label="${n} / ${N}">${pips}</span></div>
        <div class="qcard"><p class="qtype">${esc(typeLabel)}</p><h2 class="q">${esc(tx(card.q))}</h2>${card.hint ? `<p class="hint">${esc(tx(card.hint))}</p>` : ''}</div>
        <div class="wheelwrap"><div class="wheel" id="wheel">
          ${wheelHtml(card, pick.pos, i => { const a = ans[i]; return { cls: (a ? (a.ok ? 'ok' : 'bad') : 'open') + (r && r.last === i ? ' just' : ''), click: !a, e: a, sol: !!a }; }, `<circle r="30.5" class="ringbg"/><circle r="30.5" class="ring" id="dRing" pathLength="100" transform="rotate(-90)"/>`)}
          <div class="hub"><span class="hp" id="dLeft">${mmss(r ? LIMIT - (Date.now() - r.start) : LIMIT)}</span><span class="hw">${n} / ${N}</span></div>
        </div></div>
        <p class="status" aria-live="polite">${last ? `<b class="${last.ok ? 'good' : 'neg'}">${last.ok ? '✓' : '✗'} ${esc(solution(card, r.last))}</b>${info(card, r.last) ? ' · ' + esc(info(card, r.last)) : ''}` : esc(t('dPick'))}</p>
      </section>`;
    if (r) r.last = null; // announce each result once
    sizeWheel();
    wireSlices(i => { if (!dRec(d)) return; modal = { type: 'dAnswer', i, day: d }; renderModal(); }); // not while the wheel is still spinning
    dailyClock();
  }
  function dailyClock() {
    const el = document.getElementById('dLeft'), r = dRec(dDay());
    if (!el || !r || r.end) return;
    const left = LIMIT - (Date.now() - r.start), ring = document.getElementById('dRing');
    el.textContent = mmss(left);
    ring.style.strokeDashoffset = 100 - 100 * left / LIMIT;
    el.closest('.wheel').classList.toggle('hurry', left < 30000);
  }

  const praise = s => t('praise')[s === N ? 0 : s >= 9 ? 1 : s >= 7 ? 2 : s >= 5 ? 3 : 4];
  function shareText(d, r) {
    const grid = r.pos.map(i => (r.a[i] && r.a[i].ok ? '🟩' : r.a[i] ? '🟥' : '⬜')).join('');
    return `Clever11 ${t('dailyTitle')} #${dayNo(d)}: ${r.score}/${N}\n${grid}\n${ROOT}`; // the start page opens in the reader's own language
  }
  async function shareDaily(d) {
    const text = shareText(d, dRec(d));
    if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ text }); } catch (e) { /* closed */ } return; }
    try { await navigator.clipboard.writeText(text); toast(t('resultCopied')); } catch (e) { modal = { type: 'shareText', text }; renderModal(); }
  }
  let grown = {};
  function renderDailyResult(d, r) {
    const card = BY[r.card], st = dStats(), sh = shares(d, r), pc = sh && sh.n > 1 ? i => sh.c[i] / sh.n : () => null, grew = () => Date.now() - grown.at;
    if (pc(0) != null && grown.d !== d) grown = { d, at: Date.now() }; // the slices fill up once; a redraw meanwhile goes on where it was
    const grow = pc(0) != null && grew() < 1800;
    const rows = r.pos.map(i => {
      const a = r.a[i], o = card.o[i], img = labelImg(o), txt = labelText(o), inf = info(card, i), good = a && a.ok;
      const thumb = img ? `<img src="${ROOT}${esc(img.img)}" alt="" class="${img.img.includes('flag-') ? 'flag' : 'photo'}">` : '';
      const mine = !a ? t('noAnswer') : a.g === null ? t('dontKnow') : givenText(card, a.g), same = good && mine.toLowerCase() === acceptedList(card, i)[0].toLowerCase();
      return `<li class="${good ? 'ok' : 'bad'}"><span class="so"><b class="mk2 ${good ? 'ok' : 'bad'}">${good ? '✓' : '✗'}</b>${thumb}${txt ? `<b>${esc(txt)}</b>` : ''}</span>
        <span class="sa">${same ? '' : `<small>${a ? t('yourAnswer') + ': ' : ''}${esc(mine)}</small>`}${acceptedList(card, i).map(x => `<span class="acc">${esc(x)}</span>`).join('')}${inf ? `<small>${esc(inf)}</small>` : ''}${pc(i) == null ? '' : `<small class="pcr"><i style="--p:${Math.round(100 * pc(i))}%"></i>${t('pcRow').replace('{x}', percent(pc(i)))}</small>`}</span></li>`;
    }).join('');
    app.innerHTML = `
      <section class="dres">
        <div class="wheelwrap"><div class="wheel${pc(0) == null ? '' : ' pct'}${grow ? ' grow' : ''}" id="wheel"${grow ? ` style="--el:${grew()}ms"` : ''}>
          ${wheelHtml(card, r.pos, i => ({ cls: r.a[i] && r.a[i].ok ? 'ok' : 'bad', click: false, e: r.a[i] || { ok: false }, sol: true, pc: pc(i) }))}
          <div class="hub"><span class="hp big11">${r.score}<small>/${N}</small></span></div>
        </div>${pc(0) != null ? `<p class="pcnote">${t('pcNote').replace('{n}', sh.n.toLocaleString(locale()))}</p>` : sh && d === today() ? `<p class="pcnote">${t('pcWait')}</p>` : ''}</div>
        <div class="dside">
          <p class="hdate">${esc(t('dailyNo'))} ${dayNo(d)} · ${esc(dayText(d))}</p>
          <h2>${esc(praise(r.score))}</h2>
          <p class="lead">${t('dScore').replace('{s}', `<b>${r.score}</b>`).replace('{t}', `<b>${mmss(r.ms)}</b>`)}${st.streak > 1 ? ' ' + t('dStreak').replace('{n}', `<b>${st.streak}</b>`) : ''}</p>
          <p class="squares" aria-hidden="true">${r.pos.map(i => `<i class="${r.a[i] ? (r.a[i].ok ? 'ok' : 'bad') : ''}"></i>`).join('')}</p>
          <button class="go" id="dShare">${t('shareResult')}</button>
          ${d === today() ? `<p class="nextin">${t('nextWheel')} <b id="dNext">${hms(toMidnight())}</b></p>` : `<button class="ghost" id="dNew">${t('toDaily')}</button>`}
          ${rankBox(d, r)}
        </div>
        <section class="summary"><p class="qtype">${esc(t('dQuestion'))}</p><h3>${esc(tx(card.q))}</h3><ul class="sollist">${rows}</ul></section>
      </section>`;
    sizeWheel();
    app.querySelector('#dShare').onclick = () => shareDaily(d);
    app.querySelector('#dNew')?.addEventListener('click', goHome);
    wireRank(d);
  }

  /* ================================================================ start menu */
  let spinning = false;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const device = (x, y, rot, s) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><rect x="-26" y="-42" width="52" height="84" rx="9" fill="#17172b"/><rect x="-21" y="-35" width="42" height="68" rx="4" fill="#fff"/><g transform="scale(.19)">${SLICE.map((c, k) => `<path d="${slicePath(k, 98, 34)}" fill="${c}"/>`).join('')}</g></g>`;
  const ART = {
    share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3.500M7.500 7.500 12 3l4.500 4.500M5 12v7.500h14V12" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    online: `<svg viewBox="0 0 150 90" aria-hidden="true">${device(28, 50, -14, .8)}${device(122, 50, 14, .8)}${device(75, 45, 0, .98)}</svg>`,
    local: `<svg viewBox="0 0 150 90" aria-hidden="true">${device(75, 47, 90, 1.5)}</svg>`,
    rank: '<svg viewBox="0 0 72 48" aria-hidden="true"><g stroke="#17172b" stroke-width="3" stroke-linejoin="round"><path d="M3 24h22v22H3z" fill="#fff"/><path d="M47 30h22v16H47z" fill="#fff"/><path d="M25 12h22v34H25z" fill="#ffd43b"/></g><path d="M33 24.5 37 22v16" fill="none" stroke="#17172b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  function bigWheel(r) { // question marks before, ticks and crosses after
    return `<svg viewBox="-100 -100 200 200" class="dwsvg${r ? ' done' : ''}" style="animation-delay:-${(Date.now() / 1000 % 60).toFixed(2)}s" aria-hidden="true">${SLICE.map((c, k) => {
      const a = r ? r.a[r.pos[k]] : null, ok = a && a.ok, end = r && r.end, w = (k + .5) * 360 / N, at = `transform="rotate(${w}) translate(0 -66)${r ? ` rotate(${-w})` : ''}"`;
      const mark = a || end ? `<path class="mark" ${at} d="${ok ? 'M-9 1l6 6L9-7' : 'M-7-7L7 7M7-7L-7 7'}"/>` : `<text ${at} text-anchor="middle" dominant-baseline="central">?</text>`;
      return `<g class="${(a || end) && !ok ? 'dim' : ''}"><path class="seg11" d="${slicePath(k, 99, 33)}" fill="${c}"/>${mark}</g>`;
    }).join('')}</svg>`;
  }
  function renderHome() {
    const d = dDay(), r = dRec(d), st = dStats(), g = S.game, run = r && !r.end, end = r && r.end;
    meta.textContent = '';
    const hub = end ? `<b>${r.score}<small>/${N}</small></b>` : run ? `<b class="t" id="dLeft">${mmss(LIMIT - (Date.now() - r.start))}</b><span>${t('goOn')}</span>` : `<b class="w">${t('spinMe')}</b>`;
    const bd = end && CLOUD && entered(r) === 1 ? board(d) : null, place = bd && bd.at && bd.all ? t('rkPlace').replace('{p}', bd.place).replace('{n}', Math.max(bd.all, bd.place)) : '';
    const names = g && !net ? g.players.map(p => `${p.name} ${p.score}`).join(' · ') : '';
    const tiles = net
      ? `<button class="tile room" id="hRoom">${ART.online}<span><b>${t('room')} ${niceCode(net.code)}</b><small>${g && g.vote ? t('voteNow') : g && canPlay() ? t('yours') + '!' : t('backToRoom')}</small></span></button>`
      : `<button class="tile off" id="hLocal">${ART.local}<span><b>${t('oneDevice')}</b><small>${g ? esc(g.over ? t('seeResult') : `${t('goOn')}: ${names}`) : t('localSub')}</small></span></button>
         <button class="tile on" id="hOnline">${ART.online}<span><b>${t('online')}</b><small>${t('onlineSub')}</small></span></button>`;
    const streak = st.streak > 1 ? `${t('sStreak')}: <b>${days(st.streak)}</b>` : '';
    const line = end ? `${t('nextWheel')} <b id="dNext">${hms(toMidnight())}</b>` : run ? t('dRunning') : streak || t('oneTry');
    app.innerHTML = `
      <section class="home">
        <div class="modes">${tiles}</div>
        <section class="dbox">
          <div class="dbhead"><h2>${t('dailyTitle')}</h2><p>${esc(t('dailyNo'))} ${dayNo(d)} · ${esc(dayText(d))}</p></div>
          <button class="dw" id="dWheel" aria-label="${esc(end ? t('seeResult') : run ? t('goOn') : t('spin'))}">${bigWheel(r)}<span class="dwhub">${hub}</span></button>
          <p class="fine">${line}</p>
          <div class="dbrow">${CLOUD ? `<button class="dbrank" id="hRank">${ART.rank}<span>${esc(place || t('ranking'))}</span></button>` : ''}${end ? `<button class="dbrank" id="hShare">${ART.share}<span>${t('shareResult')}</span></button>` : ''}</div>
        </section>
      </section>`;
    if (!r) loadDay(d);
    const open = () => (r ? go('daily') : spinIn());
    app.querySelector('#dWheel').onclick = open;
    app.querySelector('#hRank')?.addEventListener('click', () => { rkDay = ''; go('rank'); });
    app.querySelector('#hShare')?.addEventListener('click', () => shareDaily(d));
    if (net) app.querySelector('#hRoom').onclick = () => go('play');
    else {
      app.querySelector('#hOnline').onclick = () => { oErr = ''; go('online'); };
      app.querySelector('#hLocal').onclick = () => { go('play'); };
    }
  }

  /* the wheel grows out of its box, spins, and settles at its normal size around today's question */
  async function spinIn() {
    if (spinning) return;
    spinning = true;
    const d = today(), got = await loadDay(d); // usually there already, the menu asks for it
    if (acc) await Promise.race([aSync(), new Promise(r => setTimeout(r, 5000))]); // maybe already played on another device
    if (D.days[d]) { spinning = false; if (dRec(d)) go('daily'); else render(); return; }
    if (!got) { spinning = false; toast(t('noCard')); return; }
    const src = app.querySelector('.dwsvg'), quick = still() || !src || !src.animate, wait = ms => new Promise(r => setTimeout(r, ms));
    let lay = null;
    if (!quick) {
      const m = new DOMMatrixReadOnly(getComputedStyle(src).transform), a = Math.atan2(m.b, m.a) * 180 / Math.PI, box = src.parentNode.getBoundingClientRect(), size = Math.min(1100, Math.min(innerWidth, innerHeight) * 1.5);
      const at = (b, s) => `translate(${b.left + b.width / 2 - size / 2}px, ${b.top + b.height / 2 - size / 2}px) scale(${s})`;
      lay = document.createElement('div'); lay.className = 'spinlay';
      lay.innerHTML = `<div class="spinback"></div><div class="spinner" style="width:${size}px;height:${size}px">${src.outerHTML}<b>11</b></div>`;
      document.body.appendChild(lay); document.body.classList.add('locked');
      const sp = lay.querySelector('.spinner'), wheel = sp.querySelector('svg'), full = Math.min(innerWidth * 1.3, innerHeight * 1.12, 1100) / size;
      const mid = at({ left: 0, top: 0, width: innerWidth, height: innerHeight }, full);
      src.parentNode.style.visibility = 'hidden';
      wheel.animate([{ transform: `rotate(${a}deg)` }, { transform: 'rotate(1440deg)' }], { duration: 2400, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'forwards' });
      lay.querySelector('.spinback').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: 'forwards' });
      sp.animate([{ transform: at(box, box.width / size) }, { transform: mid }], { duration: 800, easing: 'cubic-bezier(.5,0,.3,1)', fill: 'forwards' });
      await wait(850);
      go('daily');
      await wait(300);
      const end = document.getElementById('wheel').getBoundingClientRect();
      sp.animate([{ transform: mid }, { transform: at(end, end.width / size) }], { duration: 1200, easing: 'cubic-bezier(.5,0,.15,1)', fill: 'forwards' });
      await wait(1280);
    } else go('daily');
    if (!D.days[d]) {
      for (const k in D.days) if (k < shiftDay(d, -2)) delete D.days[k].c; // old cards aren't needed any more
      D.days[d] = { ...dailyPick(d), start: Date.now(), end: 0, a: {} }; dSave(); // the clock starts only now
      aSync();
    }
    spinning = false; view = 'daily'; render();
    const sec = app.querySelector('.daily'); if (sec && !quick) sec.classList.add('reveal');
    if (lay) { lay.remove(); if (!shown) document.body.classList.remove('locked'); }
  }

  /* ================================================================ profile */
  const myName = () => (acc && acc.name) || S.setup.me || '';
  const initial = () => { const c = [...myName().trim()][0]; return c ? c.toUpperCase() : ''; };
  function renderProfile() {
    const st = dStats(), most = Math.max(1, ...st.dist), td = dRec(today());
    const tile = (k, v) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`;
    meta.textContent = '';
    app.innerHTML = `
      <section class="panel lobby prof">
        <div class="phead"><span class="ava big">${esc(initial()) || PERSON}</span><label class="field">${t(acc ? 'aName' : 'yourName')}<input id="pName" maxlength="18" autocomplete="off" value="${esc(myName())}" placeholder="${t('namePh')}"></label></div>
        ${CLOUD && !acc ? `<div class="accbox"><p>${t('aWhy')}</p><button class="go" id="aOpen">${t('aOpen')}</button></div>` : ''}
        <div class="row"><span class="lbl">${t('lang')}</span>${langPick()}</div>
        <h2>${t('dailyStats')}</h2>
        ${st.n ? `<dl class="tiles stats">${tile('sPlayed', st.n)}${tile('sAvg', oneDigit(st.avg))}${tile('sTop', `${st.top}<small>/${N}</small>`)}${tile('sStreak', days(st.streak))}${tile('sLongest', days(st.longest))}${tile('sTime', mmss(st.time))}</dl>
        <h3>${t('sDist')}</h3>
        <ol class="dist" reversed>${st.dist.map((c, s) => ({ c, s })).reverse().map(({ c, s }) => `<li class="${td && td.end && td.score === s ? 'now' : ''}"><span>${s}</span><i style="width:${c / most * 100}%"></i><b>${c || ''}</b></li>`).join('')}</ol>
        <p class="note">${t('distNote')}</p>` : `<p>${t('noDaily')}</p><button class="go" id="pDaily">${t('toDaily')}</button>`}
        <p class="note">${t(acc ? 'aKept' : 'onlyHere')}</p>
        ${CLOUD ? `<button class="ghost" id="pRank">${t('ranking')}</button>` : ''}
        ${acc ? `<div class="accrow"><p>${esc(t('aAs').replace('{m}', () => acc.mail))}</p><div class="btns"><button class="ghost" id="aOut">${t('aOut')}</button><button class="ghost" id="aDel">${t('aDel')}</button></div></div>` : ''}
      </section>`;
    const inp = app.querySelector('#pName');
    inp.oninput = () => {
      S.setup.me = inp.value; save();
      if (acc) { clearTimeout(aNameT); if (cleanName(inp.value)) { acc.name = cleanName(inp.value); aNameT = setTimeout(aRename, 1000); } }
      app.querySelector('.ava').innerHTML = esc(initial()) || PERSON; avatar();
    };
    if (acc) inp.onchange = () => { if (!cleanName(inp.value)) { inp.value = S.setup.me = acc.name; save(); } else if (aNameT) aRename(); };
    app.querySelector('#aOpen')?.addEventListener('click', openLogin);
    app.querySelector('#pRank')?.addEventListener('click', () => { rkDay = ''; go('rank'); });
    if (acc) { app.querySelector('#aOut').onclick = aOut; app.querySelector('#aDel').onclick = () => { modal = { type: 'aDel' }; renderModal(); }; }
    app.querySelector('#langSel').onchange = e => setLang(e.target.value);
    app.querySelector('#pDaily')?.addEventListener('click', goHome);
  }
  const PERSON = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4.2"/><path d="M3.5 21c.6-5 4-7.4 8.5-7.4s7.900 2.400 8.500 7.400z"/></svg>';
  function avatar() {
    const b = document.getElementById('bProf');
    b.innerHTML = esc(initial()) || PERSON; b.setAttribute('aria-label', t('profile')); b.title = t('profile');
  }

  /* ================================================================ account: login, and keeping device and account in step */
  const RANKN = 30;          // lines shown in the ranking
  let RK = {};               // day → {at, top, all, place, p, busy, err}: what we know about its ranking
  let rkDay = '';            // day on the ranking screen, '' = today
  let aRun = null, aAgain = false, aLast = 0, aFail = false, aNameT = 0, aLeaving = false, aBack = false;
  const cleanName = v => [...String(v || '').normalize('NFC').replace(/\s+/g, ' ').replace(/\p{C}/gu, '').trim()].slice(0, 18).join('').trim();
  const aDraw = () => { if (!spinning) render(); };
  const aKeep = () => store.set(AKEY, acc);

  /* two attempts for the same day: one already finished in the account counts, otherwise the one started first */
  const nA = r => Object.keys(r.a || {}).length;
  const oneOf = (here, there) => (here.start !== there.start ? (there.end || there.start <= here.start ? there : here) : here.end ? here : there.end || nA(there) > nA(here) ? there : here);
  /* what the account keeps: everything for the last days, later only points and time */
  const slim = (d, r) => (d < shiftDay(today(), -2) ? { start: r.start, end: r.end, score: r.score, ms: r.ms } : { card: r.card, pos: r.pos, start: r.start, end: r.end || 0, a: r.a, ...(r.end ? { score: r.score, ms: r.ms } : {}) });

  /* guests: a random number as their name until they pick one */
  let G = store.get(GKEY) || {};
  const gKeep = () => store.set(GKEY, G);
  const gName = () => { if (!G.name) { G.name = '#' + String(Math.floor(Math.random() * 9000) + 1000); gKeep(); } return G.name; };
  const shownName = n => (/^#\d{4}$/.test(n) ? `${t('guest')} ${n.slice(1)}` : n);
  const entered = r => (acc ? r.rk : r.gk); // 1: in the ranking, 0: came too late, null: not sent yet
  async function gOnce() {
    if (G.hide) return;
    for (const d of [shiftDay(today(), -1), today()]) {
      const r = D.days[d];
      if (acc || !r || !r.end || r.gk != null) continue;
      const x = await CLOUD.guest.submit(d, gName(), r.score, r.ms, rightOnes(r));
      G.uid = x.uid; gKeep();
      if (acc || !D.days[d]) return;
      D.days[d].gk = x.ok ? 1 : 0; delete RK[d]; delete PC[d]; dSave();
    }
  }

  function aSync() { // one at a time; if asked again meanwhile, once more afterwards
    if (!CLOUD) return Promise.resolve();
    if (aRun) { aAgain = true; return aRun; }
    aRun = (acc ? aOnce() : gOnce()).then(() => { aFail = false; aLast = Date.now(); }, () => { aFail = true; }).then(() => {
      aRun = null; aDraw();
      if (aAgain) { aAgain = false; return aFail ? null : aSync(); }
    });
    return aRun;
  }
  async function aOnce() {
    const uid = acc.uid, mine = () => acc && acc.uid === uid, doc = await CLOUD.read(uid);
    if (!mine()) return;
    if (!doc || acc.ask) { if (!modal || modal.type !== 'welcome') modal = { type: 'welcome', isNew: !doc, name: S.setup.me, guest: hereDays() }; return; } // the page was closed before the questions were answered
    const rem = doc.days || {}, up = {}, old = shiftDay(today(), -2);
    for (const d in rem) if (rem[d].card && !BY[rem[d].card]) await loadDay(d);
    if (!mine()) return;
    if (!aNameT && doc.name !== acc.name) { acc.name = S.setup.me = doc.name; save(); aKeep(); }
    for (const d of new Set([...Object.keys(rem), ...Object.keys(D.days)])) {
      const a = D.days[d], b = rem[d], win = !a ? b : !b ? a : oneOf(a, b);
      if (win === b) {
        D.days[d] = { a: {}, ...b, ...(DC[dayNo(d)] && b.card ? { c: DC[dayNo(d)] } : {}) };
        if (a && modal && modal.type === 'dAnswer' && modal.day === d) modal = null;
        if (b.a && d < old) up[d] = slim(d, b);
      } else if (!b || (a.end || 0) !== (b.end || 0) || (d >= old && nA(a) !== nA(b))) up[d] = slim(d, a);
    }
    dSave();
    await CLOUD.saveDays(uid, up);
    for (const d of [shiftDay(today(), -1), today()]) {
      const r = D.days[d];
      if (!mine() || !r || !r.end || r.rk != null) continue;
      const ok = await CLOUD.submit(uid, d, acc.name, r.score, r.ms, rightOnes(r));
      if (!mine() || !D.days[d]) return;
      D.days[d].rk = ok ? 1 : 0; delete RK[d]; delete PC[d]; dSave();
    }
  }
  function aBoot() {
    if (!CLOUD) return;
    CLOUD.watch(u => { if (acc && !aLeaving && (!u || u.uid !== acc.uid)) aGone(); }); // the login ended elsewhere
    if (!acc) aSync(); // a guest's result that could not be sent yet
    else CLOUD.restore().then(u => { if (acc && u && u.uid === acc.uid) { CLOUD.lang(S.lang); return aSync(); } }, () => { aFail = true; });
    window.addEventListener('online', () => aSync());
    document.addEventListener('visibilitychange', () => {
      const r = D.days[dDay()];
      if (acc ? (document.hidden ? r && !r.end : Date.now() - aLast > 60000) : !document.hidden && aFail) aSync(); // leaving during a wheel: another device can go on; coming back: fetch news
    });
  }
  function aGone(msg) { // logged out: back to what guests did on this device
    if (!aFail) store.del(dStore());
    acc = null; store.del(AKEY); RK = {}; S.setup.me = ''; save(); clearTimeout(aNameT); aNameT = 0;
    dOpen(); modal = null; dView = '';
    if (view === 'daily') view = 'home';
    aDraw(); if (msg) toast(msg);
  }
  async function aOut() {
    if (aLeaving) return;
    aLeaving = true;
    try { await aSync(); await CLOUD.out(); aGone(t('aBye')); } catch (e) { toast(t('eNet')); }
    aLeaving = false;
  }
  async function aRename() {
    clearTimeout(aNameT); aNameT = 0;
    if (!acc) return;
    const n = acc.name, d = today(), r = D.days[d];
    aKeep();
    try { await CLOUD.rename(acc.uid, n, r && r.rk === 1 ? d : ''); delete RK[d]; toast(t('aSaved')); } catch (e) { toast(t('eNet')); }
  }
  const hereDays = () => { const g = store.get(DKEY); return Object.keys((g && g.days) || {}); }; // played on this device without a login
  async function aIn(u, name) { // right after a login: name and guest results, then sync
    const guest = hereDays();
    aBack = view === 'daily';
    acc = { ...u, name: '', ...(guest.length ? { ask: 1 } : {}) }; aKeep(); store.set(AKEY + '.known', 1); RK = {}; dOpen(); aFail = false;
    const doc = await CLOUD.read(u.uid);
    if (!doc && name && !guest.length) await CLOUD.create(u.uid, name, {});
    else if (!doc || guest.length) { modal = { type: 'welcome', isNew: !doc, name: name || S.setup.me || '', guest }; render(); return; }
    modal = null; render();
    await aSync();
    aWelcomed();
  }
  function aWelcomed() {
    if (!acc || !acc.name) return;
    if (aBack && view === 'home' && dRec(today())) { view = 'daily'; render(); } // back to the result the login was opened from
    toast(t('aHello').replace('{n}', () => acc.name));
  }
  function aError(e) {
    const c = String((e && e.code) || '');
    if (/popup-closed|cancelled-popup|user-cancelled/.test(c)) return '';
    if (/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return 'eLogin';
    if (/different-credential/.test(c)) return 'eOther';
    if (/email-already/.test(c)) return 'eUsed';
    if (/weak-password|password-does-not/.test(c)) return 'eWeak';
    if (/invalid-email|missing-email/.test(c)) return 'eMail';
    if (/too-many/.test(c)) return 'eMany';
    if (/popup-blocked/.test(c)) return 'ePopup';
    if (/user-mismatch/.test(c)) return 'eUser';
    if (/network|unavailable/.test(c) || !c) return 'eNet';
    return 'eAny';
  }
  async function aTry(job) { // runs a step of a dialog: buttons off, errors shown in the dialog
    const m = modal;
    m.busy = true; m.err = ''; renderModal();
    try { await job(); } catch (e) { m.err = aError(e); if (modal !== m) { if (m.err) toast(t(m.err)); return; } }
    m.busy = false; if (modal === m) renderModal();
  }
  function openLogin() { modal = { type: 'login', mode: store.get(AKEY + '.known') ? 'in' : 'new', // the first time here, most people have no account yet
    mail: '', name: S.setup.me || '' }; renderModal(); CLOUD.warm(); }

  const GLOGO = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
  const ACCM = {
    login(sheet) {
      const m = modal, neu = m.mode === 'new', off = m.busy ? 'disabled' : '';
      sheet.innerHTML = `<h2>${t(neu ? 'aCreate' : 'aLogin')}</h2><p class="mid">${t('aWhy')}</p>
        ${CLOUD.google ? `<button class="gbtn" id="aGoogle" ${off}>${GLOGO}<span>${t('aGoogle')}</span></button><div class="orline">${t('aOr')}</div>` : ''}
        <form class="aform" id="aForm" novalidate>
          ${neu ? `<label class="field">${t('aName')}<input id="aNm" maxlength="18" autocomplete="nickname" value="${esc(m.name)}" ${off}><small>${t('aNameNote')}</small></label>` : ''}
          <label class="field">${t('aMail')}<input id="aMl" type="email" name="email" autocomplete="username" autocapitalize="off" spellcheck="false" value="${esc(m.mail)}" ${off}></label>
          <label class="field">${t(neu ? 'aPwNew' : 'aPw')}<input id="aPw" type="password" name="password" autocomplete="${neu ? 'new-password' : 'current-password'}" ${off}></label>
          ${m.err ? `<p class="aerr" role="alert">${t(m.err)}</p>` : ''}
          <button class="go" type="submit" ${off}>${t(m.busy ? 'aWait' : neu ? 'aCreate' : 'aLogin')}</button>
        </form>
        <div class="links"><button class="link" id="aMode" ${off}>${t(neu ? 'aToIn' : 'aToNew')}</button>${neu ? '' : `<button class="link" id="aLost" ${off}>${t('aForgot')}</button>`}<a class="link" href="${ROOT}datenschutz.html${S.lang === 'de' ? '' : '#en'}" target="_blank" rel="noopener">${t('aPrivacy')}</a></div>
        <button class="ghost" data-close>${t('cancel')}</button>`;
      const $ = q => sheet.querySelector(q), keep = () => { m.mail = $('#aMl').value.trim(); if (neu) m.name = $('#aNm').value; };
      const fail = (err, q) => { m.err = err; renderModal(); ov.querySelector(q)?.focus(); };
      if (CLOUD.google) $('#aGoogle').onclick = () => { keep(); const name = neu ? cleanName(m.name) : ''; CLOUD.lang(S.lang); aTry(async () => aIn(await CLOUD.withGoogle(), name)); };
      $('#aMode').onclick = () => { keep(); m.mode = neu ? 'in' : 'new'; m.err = ''; renderModal(); };
      if (!neu) $('#aLost').onclick = () => { keep(); if (!/^\S+@\S+\.\S+$/.test(m.mail)) return fail('eMail', '#aMl'); aTry(async () => { CLOUD.lang(S.lang); await CLOUD.reset(m.mail); toast(t('aResetSent')); }); };
      $('#aForm').onsubmit = e => {
        e.preventDefault(); keep();
        const pw = $('#aPw').value, name = cleanName(m.name);
        if (neu && !name) return fail('eName', '#aNm');
        if (!/^\S+@\S+\.\S+$/.test(m.mail)) return fail('eMail', '#aMl');
        if (neu ? pw.length < 8 : !pw) return fail(neu ? 'eWeak' : 'eLogin', '#aPw');
        aTry(async () => aIn(await (neu ? CLOUD.signUp(m.mail, pw) : CLOUD.signIn(m.mail, pw)), neu ? name : ''));
      };
    },
    welcome(sheet) {
      const m = modal, off = m.busy ? 'disabled' : '', g = store.get(DKEY), days0 = (g && g.days) || {}, td = days0[today()];
      const what = m.guest.length ? days(m.guest.length) + (td ? ', ' + (td.end ? t('aGuestToday').replace('{s}', td.score) : t('aGuestRun')) : '') : '';
      sheet.innerHTML = `<h2>${t('aWelcome')}</h2><form class="aform" id="aForm">
        ${m.isNew ? `<label class="field">${t('aName')}<input id="aNm" maxlength="18" autocomplete="nickname" value="${esc(m.name || '')}" ${off}><small>${t('aNameNote')}</small></label>` : ''}
        ${m.guest.length ? `<p class="big">${esc(t('aGuestQ').replace('{n}', what))}</p>` : ''}
        ${m.err ? `<p class="aerr" role="alert">${t(m.err)}</p>` : ''}
        <div class="btns">${m.guest.length ? `<button class="go" type="submit" ${off}>${t(m.busy ? 'aWait' : 'aMine')}</button><button class="ghost" type="button" id="aNo" ${off}>${t('aNotMine')}</button>` : `<button class="go" type="submit" ${off}>${t(m.busy ? 'aWait' : 'aDone')}</button>`}</div></form>`;
      const done = take => {
        const inp = sheet.querySelector('#aNm'), name = cleanName(inp ? inp.value : '');
        if (inp) { m.name = inp.value; if (!name) { m.err = 'eName'; renderModal(); ov.querySelector('#aNm').focus(); return; } }
        aTry(async () => {
          if (m.isNew) { await CLOUD.create(acc.uid, name, {}); m.isNew = false; }
          if (take) { // they move into the account and leave the guest's list
            for (const d of m.guest) if (days0[d]) { const x = { ...days0[d] }; delete x.gk; D.days[d] = D.days[d] ? oneOf(x, D.days[d]) : x; }
            for (const d of m.guest) if (days0[d] && days0[d].gk === 1) { await CLOUD.guest.drop(d); delete RK[d]; } // one person, one place
            dSave(); dOpen(); store.set(DKEY, { v: 1, days: {} });
          }
          delete acc.ask; aKeep(); modal = null; render();
          await aSync();
          aWelcomed();
        });
      };
      sheet.querySelector('#aForm').onsubmit = e => { e.preventDefault(); done(true); };
      sheet.querySelector('#aNo')?.addEventListener('click', () => done(false));
    },
    gName(sheet) {
      const m = modal, off = m.busy ? 'disabled' : '', d = today(), r = D.days[d], on = r && r.gk === 1;
      sheet.innerHTML = `<h2>${t('aName')}</h2><form class="aform" id="aForm">
        <label class="field">${t('gPick')}<input id="aNm" maxlength="18" autocomplete="nickname" value="${esc(m.name || '')}" ${off}><small>${t('aNameNote')}</small></label>
        ${m.err ? `<p class="aerr" role="alert">${t(m.err)}</p>` : ''}
        <div class="btns"><button class="go" type="submit" ${off}>${t(m.busy ? 'aWait' : 'aDone')}</button><button class="ghost" type="button" data-close ${off}>${t('cancel')}</button></div></form>
        <div class="links">${on ? `<button class="link" id="gHide" ${off}>${t('gHide')}</button>` : ''}<button class="link" id="aOpen" ${off}>${t('aOpen')}</button></div>`;
      sheet.querySelector('#aForm').onsubmit = e => {
        e.preventDefault();
        const inp = sheet.querySelector('#aNm'), name = cleanName(inp.value); m.name = inp.value;
        if (!name) { m.err = 'eName'; renderModal(); ov.querySelector('#aNm').focus(); return; }
        aTry(async () => { if (on) await CLOUD.guest.rename(d, name); G.name = name; G.hide = false; gKeep(); delete RK[d]; modal = null; render(); if (!on) await aSync(); });
      };
      sheet.querySelector('#gHide')?.addEventListener('click', () => { m.name = sheet.querySelector('#aNm').value; aTry(async () => { await CLOUD.guest.drop(d); G.hide = true; gKeep(); delete r.gk; delete RK[d]; dSave(); modal = null; render(); }); });
      sheet.querySelector('#aOpen').onclick = openLogin;
    },
    aDel(sheet) {
      const m = modal, off = m.busy ? 'disabled' : '';
      sheet.innerHTML = `<h2>${t('aDel')}</h2><p class="big">${t('aDelSure')}</p><form class="aform" id="aForm">
        ${acc.pw ? `<input type="email" name="email" autocomplete="username" value="${esc(acc.mail)}" hidden><label class="field">${t('aDelPw')}<input id="aPw" type="password" name="password" autocomplete="current-password" ${off}></label>` : `<p>${t('aDelGoogle')}</p>`}
        ${m.err ? `<p class="aerr" role="alert">${t(m.err)}</p>` : ''}
        <div class="btns"><button class="go danger" type="submit" ${off}>${t(m.busy ? 'aWait' : 'aDelGo')}</button><button class="ghost" type="button" data-close ${off}>${t('cancel')}</button></div></form>`;
      sheet.querySelector('#aForm').onsubmit = e => {
        e.preventDefault();
        const pw = acc.pw ? sheet.querySelector('#aPw').value : null;
        if (pw === '') { m.err = 'eLogin'; renderModal(); return; }
        aLeaving = true;
        aTry(async () => { try { await CLOUD.remove(pw); aFail = false; aGone(t('aDeleted')); view = 'home'; render(); } finally { aLeaving = false; } });
      };
    }
  };

  /* ================================================================ ranking of a day */
  function board(d) { // what is known now; asks for news when that is missing or a minute old
    const r = D.days[d], p = r && r.end ? CLOUD.points(r.score, r.ms) : null, k = RK[d];
    if (!k || (!k.busy && (k.p !== p || Date.now() - k.at > 60000))) {
      const n = RK[d] = { ...(k && k.p === p ? k : {}), p, busy: true }; // a place from before the own result would be wrong
      CLOUD.board(d, RANKN, p).then(b => Object.assign(n, b, { at: Date.now(), busy: false, err: false }), () => Object.assign(n, { at: Date.now() - 30000, busy: false, err: true }))
        .then(() => { if (RK[d] === n && ['rank', 'daily', 'home'].includes(view)) aDraw(); });
    }
    return RK[d];
  }
  function standing(k, inIt) { // place and share of the others left behind
    const all = Math.max(k.all + (inIt ? 0 : 1), k.place), others = all - 1, x = others ? Math.floor(100 * (all - k.place) / others) : 0;
    return { text: t(inIt ? 'rkPlace' : 'rkGuest').replace('{p}', k.place).replace('{n}', all), sub: !others ? (inIt ? t('rkOnly') : '') : k.place === 1 ? t('rkTop') : x ? t('rkBetter').replace('{x}', x) : '' };
  }
  /* how many percent of all players had each answer right: only shown once the own round is over */
  let PC = {};               // day → {at, n, c: right answers per option, busy}
  const rightOnes = r => Object.keys(r.a || {}).filter(i => r.a[i].ok).map(Number).sort((a, b) => a - b);
  function shares(d, r) { // null until there is something to show
    if (!CLOUD || entered(r) == null && (acc || !G.hide)) return null; // the own result goes in first
    const k = PC[d];
    if (!k || (!k.busy && Date.now() - k.at > 60000)) {
      const n = PC[d] = { ...(k || {}), busy: true };
      CLOUD.shares(d).then(x => Object.assign(n, x, { at: Date.now(), busy: false }), () => Object.assign(n, { at: Date.now() - 30000, busy: false }))
        .then(() => { if (PC[d] === n && view === 'daily') aDraw(); });
    }
    return PC[d].c ? PC[d] : null;
  }
  const percent = x => x.toLocaleString(locale(), { style: 'percent', maximumFractionDigits: 0 });
  function rankBox(d, r) { // below a finished wheel
    if (!CLOUD) return '';
    const link = `<button class="ghost" id="rAll">${t('rkAll')}</button>`, hidden = !acc && G.hide && r.gk !== 1;
    if (!hidden && entered(r) == null) return `<div class="rbox"><p>${t(aFail ? 'rkOff' : 'rkSend')}</p></div>`;
    if (!hidden && !entered(r)) return `<div class="rbox"><p>${t('rkLate')}</p>${link}</div>`;
    const k = board(d);
    if (!k.at || k.err) return `<div class="rbox"><p>${t(k.err ? 'rkErr' : 'rkLoad')}</p>${k.err ? `<button class="ghost" id="rRetry">${t('rkRetry')}</button>` : ''}</div>`;
    const s = standing(k, !hidden);
    return `<div class="rbox"><p class="rplace">${esc(s.text)}</p>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}${d === today() ? asGuest(hidden) : ''}${link}</div>`;
  }
  /* how a guest appears in the ranking, and the way to change it */
  const asGuest = hidden => (acc ? '' : `<p class="asg">${hidden ? t('gHidden') : t('gAs').replace('{n}', () => `<b>${esc(shownName(gName()))}</b>`)} <button class="link" id="rName">${t(hidden ? 'rkIn' : /^#/.test(gName()) ? 'gPick' : 'gChange')}</button></p>`);
  function wireRank(d) {
    app.querySelector('#rAll')?.addEventListener('click', () => { rkDay = d === today() ? '' : d; go('rank'); });
    app.querySelector('#rName')?.addEventListener('click', () => { modal = { type: 'gName', name: /^#/.test(gName()) ? S.setup.me || '' : gName() }; renderModal(); });
    app.querySelector('#rRetry')?.addEventListener('click', () => { delete RK[d]; render(); });
  }
  function renderRank() {
    const now = today(), d = rkDay || now, r = D.days[d], done = r && r.end, inIt = !!(done && entered(r) === 1), k = board(d), s = done && k.at && !k.err && inIt ? standing(k, inIt) : null, myId = acc ? acc.uid : G.uid;
    const label = d === now ? t('rkToday') : d === shiftDay(now, -1) ? t('rkYest') : dayText(d, { day: 'numeric', month: 'long' });
    const line = (x, pl, me) => `<li class="${me ? 'me' : ''}"><b class="rkp p${pl}">${pl}</b><span class="nm">${esc(shownName(x.name))}${me ? ` <small>(${t('you')})</small>` : ''}</span><b class="sc">${x.score}<small>/${N}</small></b><span class="tm">${mmss(x.ms)}</span></li>`;
    let list = '', seen = false, pl = 0, last = null;
    (k.top || []).forEach((x, i) => { if (x.p !== last) { pl = i + 1; last = x.p; } const me = !!myId && x.uid === myId; seen = seen || me; list += line(x, pl, me); });
    if (inIt && !seen && k.at) list += (k.top.length ? '<li class="gap" aria-hidden="true">…</li>' : '') + line({ name: acc ? acc.name : gName(), score: r.score, ms: r.ms }, k.place, true);
    meta.textContent = '';
    app.innerHTML = `
      <section class="panel lobby rankp">
        <h2>${t('ranking')}</h2>
        <div class="dsw"><button id="rPrev" aria-label="${t('rkPrev')}" ${dayNo(d) <= 1 ? 'disabled' : ''}>‹</button><p><b>${esc(label)}</b><span>${esc(t('dailyNo'))} ${dayNo(d)}</span></p><button id="rNext" aria-label="${t('rkNext')}" ${d >= now ? 'disabled' : ''}>›</button></div>
        ${s ? `<div class="mybox"><p class="rplace">${esc(s.text)}</p>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}${d === now ? asGuest(false) : ''}</div>` : ''}
        ${d === now && !done ? `<button class="go" id="rPlay">${t('rkPlay')}</button>` : ''}
        ${k.err ? `<p role="alert">${t('rkErr')}</p><button class="ghost" id="rRetry">${t('rkRetry')}</button>` : !k.at ? `<p>${t('rkLoad')}</p>` : list ? `<p class="lbl">${k.all === 1 ? t('rkCount1') : t('rkCount').replace('{n}', k.all)}</p><ol class="board">${list}</ol><p class="note">${t('rkNote')}</p>` : `<p>${t('rkNone')}</p>`}
      </section>`;
    const move = n => { const x = shiftDay(d, n); rkDay = x >= now ? '' : x; render(); };
    app.querySelector('#rPrev').onclick = () => move(-1);
    app.querySelector('#rNext').onclick = () => move(1);
    app.querySelector('#rPlay')?.addEventListener('click', goHome);
    wireRank(d);
  }

  /* ================================================================ moving between screens */
  function go(v) {
    if (modal && modal.type === 'answer') sendLook(null);
    if (v !== view) {
      modal = null;
      if (view === 'home') try { // the menu entry itself never keeps a room code, or "back" would join again
        const u = location.href;
        history.replaceState(history.state, '', u.split('#')[0]); history.pushState({ c11: 1 }, '', u);
      } catch (e) { /* not allowed here */ }
    }
    if (v === 'play' && net) history.replaceState(history.state, '', '#' + net.code); // the address stays the invite link
    view = v; if (v !== 'daily') dView = '';
    render(); window.scrollTo({ top: 0 });
  }
  function goHome() {
    if (spinning) return;
    if (view !== 'home' && history.state && history.state.c11) history.back(); // comes back as "popstate"
    else go('home');
  }
  window.addEventListener('storage', e => { // second tab
    if (spinning) return;
    if (e.key === dStore()) { dOpen(); if (modal && modal.type === 'dAnswer') modal = null; render(); }
    if (CLOUD && e.key === AKEY) { const a = store.get(AKEY); if ((a && a.uid) !== (acc && acc.uid)) { acc = a; RK = {}; if (acc) S.setup.me = acc.name || S.setup.me; dOpen(); modal = null; render(); aSync(); } }
  });
  document.addEventListener('visibilitychange', clock);
  window.addEventListener('popstate', () => { if (view !== 'home' && !spinning) go('home'); });
  setInterval(() => { // clocks on screen, and the change of day at midnight
    if (document.hidden || spinning) return;
    const d = dDay(), n = document.getElementById('dNext');
    if (view === 'daily' || view === 'home') {
      const r = dRec(d);
      if (dSeen !== dKey()) { if (modal && modal.type === 'dAnswer') modal = null; render(); }
      if (view === 'daily') dailyClock(); else if (r && !r.end && document.getElementById('dLeft')) document.getElementById('dLeft').textContent = mmss(LIMIT - (Date.now() - r.start));
    }
    if (n) n.textContent = hms(toMidnight());
  }, 250);

  /* ================================================================ wiring */
  document.getElementById('bLang').onclick = () => { modal = { type: 'lang' }; renderModal(); };
  document.getElementById('bMenu').onclick = () => { modal = { type: 'menu' }; renderModal(); };
  document.getElementById('bUndo').onclick = () => act({ k: 'propose', v: 'undo' });
  document.getElementById('bRoom').onclick = () => { modal = { type: 'room' }; renderModal(); };
  ov.addEventListener('click', e => {
    if (e.target !== ov) return;
    if ((shown === 'verdict' && !modal.again) || shown === 'vote' || shown === 'welcome') return; // these need an answer
    closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && shown && (shown !== 'verdict' || modal.again) && shown !== 'vote' && shown !== 'welcome') closeModal();
  });
  document.getElementById('bHome').onclick = goHome;
  document.getElementById('bProf').onclick = () => { if (!spinning) go('profile'); };
  window.addEventListener('hashchange', readHash);
  try { const v = sessionStorage.getItem('clever11.view'); if (['daily', 'online', 'play', 'profile', ...(CLOUD ? ['rank'] : [])].includes(v)) view = v; } catch (e) { /* storage unavailable */ }
  if (view === 'play' && !S.game && !store.get(NKEY)) view = 'home';
  readHash();
  if (S.game && S.game.round) S.game.round.since = Date.now(); // the time the page was closed does not count
  loadLang(S.lang).then(ok => { if (!ok) S.lang = 'en'; render(); aBoot(); });
  window.__c11 = { acc: () => acc, aSync, RK: () => RK, wheelHtml, D: () => D, dailyPick, loadDay, planned: () => DC, today, view: () => view, S: () => S, judge, derive, BY, net: () => net };
}
