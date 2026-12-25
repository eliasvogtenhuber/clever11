/* Login, saved results and the daily ranking, on Firebase (Authentication + Firestore, free plan).
 * The library is only loaded when somebody logs in, is logged in, finishes a daily challenge or looks at a ranking.
 * Guests are ranked too: their device gets a nameless random id (anonymous sign-in, kept apart from a real login).
 * What may be read and written is decided by firestore.rules, not here. */
(() => {
  const LOCAL = /(^|\.)localhost$|^127\.0\.0\.1$/.test(location.hostname); // local testing: firebase emulators:start --only auth,firestore --project demo-clever11
  const CFG = LOCAL ? { apiKey: 'demo', authDomain: 'demo-clever11.firebaseapp.com', projectId: 'demo-clever11' }
    : { apiKey: 'AIzaSyDbUvqTViVCKTrPhysAa_USNSDJljETZ4Q', authDomain: 'clever11-quiz.firebaseapp.com', projectId: 'clever11-quiz', appId: '1:807581090991:web:cb87f4ff427b1ea45a805a' }; // names the project, not a secret: every visitor gets it
  const SDK = 'https://www.gstatic.com/firebasejs/13.5.0/firebase-';
  let app = null, dbP = null, auP = null, F = null, L = null, db = null, au = null, watcher = () => {};

  const getApp = () => app || (app = import(SDK + 'app.js').then(m => m.initializeApp(CFG)).catch(e => { app = null; throw e; }));
  const loadDb = () => dbP || (dbP = Promise.all([getApp(), import(SDK + 'firestore-lite.js')]).then(([a, m]) => {
    F = m; db = m.getFirestore(a);
    if (LOCAL) m.connectFirestoreEmulator(db, '127.0.0.1', 8085);
  }).catch(e => { dbP = null; throw e; }));
  const loadAuth = () => auP || (auP = Promise.all([getApp(), import(SDK + 'auth.js'), loadDb()]).then(async ([a, m]) => {
    L = m; au = m.getAuth(a);
    if (LOCAL) m.connectAuthEmulator(au, 'http://127.0.0.1:9099', { disableWarnings: true });
    await au.authStateReady();
    m.onAuthStateChanged(au, u => watcher(brief(u)));
  }).catch(e => { auP = null; throw e; }));
  const brief = u => u && { uid: u.uid, mail: u.email || '', google: u.providerData.some(p => p.providerId === 'google.com'), pw: u.providerData.some(p => p.providerId === 'password') };

  const MAXMS = 330000, MINMS = 5000, msOf = ms => Math.round(Math.min(MAXMS, Math.max(MINMS, ms)));
  const points = (score, ms) => score * 1000000 - msOf(ms); // more right answers first, then the faster time
  const userRef = uid => F.doc(db, 'users', uid), lineRef = (day, uid, base = db) => F.doc(base, 'days', day, 'results', uid), lines = day => F.collection(db, 'days', day, 'results');

  const ALL = 11; // on every line that says which answers were right: counting these gives the 100 %

  let gP = null, gAu = null, gDb = null; // the guest side: its own app, so a login never replaces it
  const loadGuest = () => gP || (gP = Promise.all([import(SDK + 'app.js'), import(SDK + 'auth.js'), loadDb()]).then(async ([a, m]) => {
    const g = a.initializeApp(CFG, 'guest');
    gAu = m.getAuth(g); gDb = F.getFirestore(g);
    if (LOCAL) { m.connectAuthEmulator(gAu, 'http://127.0.0.1:9099', { disableWarnings: true }); F.connectFirestoreEmulator(gDb, '127.0.0.1', 8085); }
    await gAu.authStateReady();
    gAu.enter = () => m.signInAnonymously(gAu);
  }).catch(e => { gP = null; throw e; }));
  /* true: in the ranking (now or already before), false: not accepted any more */
  async function enter(base, uid, day, name, score, ms, right) { // right: numbers (0 to 10) of the answers that were right
    const ref = lineRef(day, uid, base), there = async () => (await F.getDoc(ref)).exists();
    if (await there()) return true; // entered from another device
    try { await F.setDoc(ref, { name, score, ms: msOf(ms), p: points(score, ms), at: F.serverTimestamp(), ...(right && right.length === score ? { r: [...right, ALL] } : {}) }); return true; } catch (e) {
      if (e.code !== 'permission-denied') throw e;
      return there();
    }
  }

  window.C11Acc = {
    on: !!CFG, google: LOCAL, points, // Google login: set to true once it is switched on in Firebase
    warm: () => loadAuth().catch(() => {}), // so the Google window opens right on the click
    watch(cb) { watcher = cb; },
    async restore() { await loadAuth(); return brief(au.currentUser); },
    lang(l) { if (au) au.languageCode = l; },

    async withGoogle() { await loadAuth(); const g = new L.GoogleAuthProvider(); g.setCustomParameters({ prompt: 'select_account' }); return brief((await L.signInWithPopup(au, g)).user); },
    async signUp(mail, pw) { await loadAuth(); return brief((await L.createUserWithEmailAndPassword(au, mail, pw)).user); },
    async signIn(mail, pw) { await loadAuth(); return brief((await L.signInWithEmailAndPassword(au, mail, pw)).user); },
    async reset(mail) { await loadAuth(); await L.sendPasswordResetEmail(au, mail); },
    async out() { await loadAuth(); await L.signOut(au); },
    async remove(pw) { // asks for the login once more, then erases every trace of the account
      await loadAuth();
      const u = au.currentUser;
      if (pw != null) await L.reauthenticateWithCredential(u, L.EmailAuthProvider.credential(u.email, pw));
      else await L.reauthenticateWithPopup(u, new L.GoogleAuthProvider());
      const snap = await F.getDoc(userRef(u.uid)), days = Object.keys((snap.exists() && snap.data().days) || {});
      for (let i = 0; i < days.length || i === 0; i += 400) {
        const b = F.writeBatch(db);
        days.slice(i, i + 400).forEach(d => b.delete(lineRef(d, u.uid)));
        b.delete(userRef(u.uid)); // in the same step, or today's line could not be erased
        await b.commit();
      }
      await L.deleteUser(u);
    },

    async read(uid) { await loadAuth(); const s = await F.getDoc(userRef(uid)); return s.exists() ? s.data() : null; },
    async create(uid, name, days) { await loadAuth(); await F.setDoc(userRef(uid), { name, days, at: F.serverTimestamp() }); },
    async saveDays(uid, days) {
      await loadAuth();
      const list = Object.entries(days).flatMap(([d, r]) => [new F.FieldPath('days', d), r]);
      if (list.length) await F.updateDoc(userRef(uid), 'at', F.serverTimestamp(), ...list);
    },
    async rename(uid, name, day) {
      await loadAuth();
      await F.updateDoc(userRef(uid), { name, at: F.serverTimestamp() });
      if (day) await F.updateDoc(lineRef(day, uid), { name });
    },
    async submit(uid, day, name, score, ms, right) { await loadAuth(); return enter(db, uid, day, name, score, ms, right); },
    guest: {
      async submit(day, name, score, ms, right) { await loadGuest(); if (!gAu.currentUser) await gAu.enter(); const uid = gAu.currentUser.uid; return { uid, ok: await enter(gDb, uid, day, name, score, ms, right) }; },
      async rename(day, name) { await loadGuest(); if (gAu.currentUser) await F.updateDoc(lineRef(day, gAu.currentUser.uid, gDb), { name }); },
      async drop(day) { await loadGuest(); if (gAu.currentUser) await F.deleteDoc(lineRef(day, gAu.currentUser.uid, gDb)); }
    },
    /* how many people had answer 0 to 10 of that day's card right, and out of how many */
    async shares(day) {
      await loadDb();
      const c = await Promise.all([...Array(ALL + 1).keys()].map(i => F.getCount(F.query(lines(day), F.where('r', 'array-contains', i))).then(x => x.data().count)));
      return { n: c.pop(), c };
    },
    /* first places of a day, how many took part, and the place of a result with p points */
    async board(day, n, p) {
      await loadDb();
      const [top, all, over] = await Promise.all([
        F.getDocs(F.query(lines(day), F.orderBy('p', 'desc'), F.limit(n))),
        F.getCount(lines(day)),
        p == null ? null : F.getCount(F.query(lines(day), F.where('p', '>', p)))
      ]);
      return { top: top.docs.map(x => ({ uid: x.id, name: x.data().name, score: x.data().score, ms: x.data().ms, p: x.data().p })), all: all.data().count, place: over ? over.data().count + 1 : 0 };
    }
  };
})();
