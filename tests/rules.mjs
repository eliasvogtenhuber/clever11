/* Checks firestore.rules against the local emulator (firebase emulators:start --only auth,firestore --project demo-clever11).
 *   node tests/rules.mjs */
const P = 'demo-clever11', H = 'http://127.0.0.1:8085', ROOT = `projects/${P}/databases/(default)/documents`, B = `${H}/v1/${ROOT}`;
const b64 = o => Buffer.from(JSON.stringify(o)).toString('base64url');
const tok = uid => `${b64({ alg: 'none' })}.${b64({ sub: uid, user_id: uid, iss: `https://securetoken.google.com/${P}`, aud: P, iat: 1, auth_time: 1, exp: 9999999999, firebase: { sign_in_provider: uid.startsWith('gast') ? 'anonymous' : 'password' } })}.`;
const val = v => v === null ? { nullValue: null } : Array.isArray(v) ? { arrayValue: { values: v.map(val) } } : typeof v === 'string' ? { stringValue: v } : typeof v === 'boolean' ? { booleanValue: v } : Number.isInteger(v) ? { integerValue: String(v) } : typeof v === 'number' ? { doubleValue: v } : { mapValue: { fields: fields(v) } };
const fields = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, val(v)]));
const head = uid => ({ 'Content-Type': 'application/json', ...(uid ? { Authorization: 'Bearer ' + (uid === 'admin' ? 'owner' : tok(uid)) } : {}) });
const put = (path, data, { at = true, exists, mask } = {}) => ({ update: { name: `${ROOT}/${path}`, fields: fields(data) }, ...(mask ? { updateMask: { fieldPaths: mask } } : {}), ...(at ? { updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }] } : {}), ...(exists === undefined ? {} : { currentDocument: { exists } }) });
const del = path => ({ delete: `${ROOT}/${path}` });
const commit = async (uid, ...writes) => (await fetch(`${B}:commit`, { method: 'POST', headers: head(uid), body: JSON.stringify({ writes }) })).status;
const get = async (uid, path) => (await fetch(`${B}/${path}`, { headers: head(uid) })).status;
const count = async (uid, day, over) => { const q = { from: [{ collectionId: 'results' }], ...(over === undefined ? {} : { where: { fieldFilter: { field: { fieldPath: 'p' }, op: 'GREATER_THAN', value: val(over) } } }) }; const r = await fetch(`${B}/days/${day}:runAggregationQuery`, { method: 'POST', headers: head(uid), body: JSON.stringify({ structuredAggregationQuery: { structuredQuery: q, aggregations: [{ alias: 'n', count: {} }] } }) }); return r.ok ? +(await r.json())[0].result.aggregateFields.n.integerValue : r.status; };

const berlin = off => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(Date.now() + off * 864e5);
const T = berlin(0), Y2 = berlin(-2), TM = berlin(2);
const res = (score = 9, ms = 100000, more = {}) => ({ name: 'Anna', score, ms, p: score * 1e6 - ms, ...more });
let bad = 0, n = 0;
const is = (what, got, want) => { n++; if (got !== want) { bad++; console.log('FAIL', what, '| got', got, 'want', want); } };
await fetch(`${H}/emulator/v1/${ROOT}`, { method: 'DELETE' });

const me = (days = {}, more = {}) => ({ name: 'Anna', days, ...more });
is('create own account data', await commit('a', put('users/a', me())), 200);
is('update own', await commit('a', put('users/a', me({ [T]: { score: 9, ms: 1, a: { 0: { g: null, ok: false, t: 5 } } } }))), 200);
is('read own', await get('a', 'users/a'), 200);
is('read someone else', await get('b', 'users/a'), 403);
is('read as guest', await get('', 'users/a'), 403);
is('write someone else', await commit('b', put('users/a', me())), 403);
is('extra field', await commit('a', put('users/a', me({}, { admin: true }))), 403);
for (const [name, ok] of [['', 0], [' ', 0], [' Anna', 0], ['Anna ', 0], ['A', 1], ['Anna Lena', 1], ['Jörg 😀', 1], ['x'.repeat(18), 1], ['x'.repeat(19), 0], ['a\nb', 0], ['a\u202Eb', 0], [5, 0]]) is('name ' + JSON.stringify(name), await commit('a', put('users/a', { ...me(), name })), ok ? 200 : 403);

const R = (d, u) => `days/${d}/results/${u}`;
for (const [what, d, u, data] of [
  ['guest', T, '', res()], ['for someone else', T, 'b', res()], ['day before yesterday', Y2, 'a', res()], ['in two days', TM, 'a', res()], ['12 points', T, 'a', res(12)], ['minus', T, 'a', res(-1)],
  ['half point', T, 'a', res(9.5)], ['too fast', T, 'a', res(9, 4999)], ['too slow', T, 'a', res(9, 330001)], ['wrong rank value', T, 'a', { ...res(), p: 11e6 }], ['bad name', T, 'a', { ...res(), name: '' }], ['extra field', T, 'a', res(9, 1e5, { vip: true })], ['not a day', 'heute', 'a', res()], ['no name', T, 'a', { score: 9, ms: 1e5, p: 89e5 }]
]) is('result: ' + what, await commit(u, put(R(d, 'a'), data)), 403);
/* r = which answers were right (0 to 10) and the mark 11 */
for (const [what, r] of [['one too few', [0, 11]], ['one too many', [0, 1, 2, 11]], ['no mark', [0, 1, 2]], ['twice the same', [1, 1, 11]], ['mark twice', [1, 11, 11]], ['answer 12', [0, 12, 11]], ['minus', [-1, 0, 11]], ['words', ['0', '1', 11]], ['no list', 3], ['nothing', null]])
  is('right answers: ' + what, await commit('a', put(R(T, 'a'), res(2, 1e5, { r }))), 403);
for (const [u, score, r] of [['r1', 2, [0, 10, 11]], ['r2', 0, [11]], ['gastr', 11, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]]]) {
  is('right answers ok: ' + u, await commit(u, put(R(T, u), res(score, 1e5, { r }))), 200);
  is('right answers: change later', await commit(u, put(R(T, u), { r: [9, 11] }, { at: false, mask: ['r'] })), 403);
  await commit('admin', del(R(T, u)));
}
is('result: own time stamp', await commit('a', put(R(T, 'a'), { ...res(), at: 5 }, { at: false })), 403);
is('result ok', await commit('a', put(R(T, 'a'), res())), 200);
is('second try', await commit('a', put(R(T, 'a'), res(11))), 403);
is('second try, only points', await commit('a', put(R(T, 'a'), res(11), { at: false, mask: ['score', 'p'] })), 403);
is('rename', await commit('a', put(R(T, 'a'), { name: 'Anne' }, { at: false, mask: ['name'] })), 200);
is('rename someone else', await commit('b', put(R(T, 'a'), { name: 'Doof' }, { at: false, mask: ['name'] })), 403);
is('delete today to play again', await commit('a', del(R(T, 'a'))), 403);
is('best possible', await commit('b', put(R(T, 'b'), res(11, 5000))), 200);
is('worst possible', await commit('c', put(R(T, 'c'), res(0, 330000))), 200);
is('guest reads ranking', await get('', `${R(T, 'a')}`), 200);
is('guest counts all', await count('', T), 3);
is('guest counts better', await count('', T, 9e6 - 1e5), 1);
is('old day by admin', await commit('admin', put(R(Y2, 'a'), res())), 200);
is('someone else deletes', await commit('b', del(R(Y2, 'a'))), 403);
is('delete old day', await commit('a', del(R(Y2, 'a'))), 200);
is('delete account with today', await commit('a', del(R(T, 'a')), del('users/a')), 200);
is('someone else deletes account', await commit('c', del('users/b')), 403);
/* guests: a line in the ranking, no account */
is('guest line', await commit('gast1', put(R(T, 'gast1'), { ...res(8), name: '#4711' })), 200);
is('guest: second try', await commit('gast1', put(R(T, 'gast1'), res(11))), 403);
is('guest: better score later', await commit('gast1', put(R(T, 'gast1'), res(11), { at: false, mask: ['score', 'p'] })), 403);
is('guest: rename', await commit('gast1', put(R(T, 'gast1'), { name: 'Lena' }, { at: false, mask: ['name'] })), 200);
is('guest: bad name', await commit('gast1', put(R(T, 'gast1'), { name: ' ' }, { at: false, mask: ['name'] })), 403);
is('guest: line for someone else', await commit('gast1', put(R(T, 'gast2'), res())), 403);
is('guest: 12 points', await commit('gast2', put(R(T, 'gast2'), res(12))), 403);
is('guest: too fast', await commit('gast2', put(R(T, 'gast2'), res(9, 4000))), 403);
is('guest: other day', await commit('gast2', put(R(Y2, 'gast2'), res())), 403);
is('guest: account data', await commit('gast1', put('users/gast1', me())), 403);
is('guest: read an account', await get('gast1', 'users/b'), 403);
is('guest: delete someone', await commit('gast2', del(R(T, 'gast1'))), 403);
is('guest: rename someone', await commit('gast2', put(R(T, 'gast1'), { name: 'Doof' }, { at: false, mask: ['name'] })), 403);
is('guest: hide own line', await commit('gast1', del(R(T, 'gast1'))), 200);
is('other collections', await commit('a', put('other/x', me())), 403);
console.log(`${n} checks, ${bad} failed`);
process.exit(bad ? 1 : 0);
