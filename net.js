/* Clever11 – room connection for online games.
 * The site has no server of its own, so messages go through free public MQTT relays (over secure
 * WebSockets). Every message is sent through all relays and de-duplicated by the caller, so one relay
 * may fail. The room code never leaves the device: topic name and AES key are both derived from it,
 * so the relays only see random-looking topic names and encrypted bytes. */
(function (root) {
  const RELAYS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  const ABC = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no I, L, O, 0, 1
  const CODE_LEN = 6, KEEPALIVE = 30, RETAIN_SECS = 12 * 3600;
  const te = new TextEncoder(), td = new TextDecoder();

  const newCode = () => {
    let s = '';
    while (s.length < CODE_LEN) { const b = crypto.getRandomValues(new Uint8Array(1))[0]; if (b < 248) s += ABC[b % 31]; }
    return s;
  };
  /* accepts "abc-234", a full invitation link … ; returns '' if it is not a code */
  const parseCode = s => {
    s = String(s || '').trim();
    const at = s.lastIndexOf('#'); if (at >= 0) s = s.slice(at + 1);
    s = s.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return s.length === CODE_LEN && [...s].every(c => ABC.includes(c)) ? s : '';
  };

  async function derive(code) {
    const base = await crypto.subtle.importKey('raw', te.encode(code), 'PBKDF2', false, ['deriveBits']);
    const bits = new Uint8Array(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: te.encode('clever11/room/v1'), iterations: 150000 }, base, 384));
    const key = await crypto.subtle.importKey('raw', bits.slice(0, 32), 'AES-GCM', false, ['encrypt', 'decrypt']);
    return { key, topic: 'clever11/' + [...bits.slice(32)].map(b => b.toString(16).padStart(2, '0')).join('') };
  }

  /* ------------------------------------------------ minimal MQTT 5 client (QoS 0) */
  const varint = n => { const o = []; do { let b = n % 128; n = Math.floor(n / 128); if (n) b |= 128; o.push(b); } while (n); return o; };
  const str = s => { const b = te.encode(s); return [b.length >> 8, b.length & 255, ...b]; };
  const packet = (head, ...parts) => {
    const len = parts.reduce((a, p) => a + p.length, 0), h = [head, ...varint(len)], out = new Uint8Array(h.length + len);
    out.set(h); let at = h.length; for (const p of parts) { out.set(p, at); at += p.length; }
    return out;
  };
  const readVar = (b, at) => { let n = 0, m = 1, i = at; for (;;) { if (i >= b.length) return null; const x = b[i++]; n += (x & 127) * m; m *= 128; if (!(x & 128)) return [n, i]; if (i - at >= 4) return [n, i]; } };

  function link(url, topics, onMsg, onChange) {
    let ws = null, up = false, dead = false, tries = 0, timer = 0, beat = 0, lastIn = 0, buf = new Uint8Array(0);
    const setUp = v => { if (v !== up) { up = v; onChange(); } };
    const drop = () => {
      clearInterval(beat);
      if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch (e) { /* already closed */ } ws = null; }
      setUp(false);
    };
    const retry = () => { drop(); if (dead) return; clearTimeout(timer); timer = setTimeout(open, Math.min(15000, 1000 * 2 ** tries++)); };
    const raw = d => { if (ws && ws.readyState === 1) { ws.send(d); return true; } return false; };
    function handle(type, body) {
      if (type >> 4 === 2) { // CONNACK
        if (body[1] >= 128) return retry();
        raw(packet(0x82, [0, 1, 0], ...topics.map(x => [...str(x), 4]))); // option 4 = don't echo my own messages
      } else if (type >> 4 === 9) { tries = 0; setUp(true); } // SUBACK
      else if (type >> 4 === 3) { // PUBLISH
        const tl = body[0] << 8 | body[1], topic = td.decode(body.subarray(2, 2 + tl));
        const p = readVar(body, 2 + tl); if (p) onMsg(topic, body.slice(p[1] + p[0]));
      } else if (type >> 4 === 14) retry();
    }
    function open() {
      drop(); if (dead) return;
      buf = new Uint8Array(0); lastIn = Date.now();
      try { ws = new WebSocket(url, 'mqtt'); } catch (e) { return retry(); }
      ws.binaryType = 'arraybuffer';
      ws.onopen = () => raw(packet(0x10, str('MQTT'), [5, 2, 0, KEEPALIVE, 0], str('c11' + newCode() + newCode())));
      ws.onmessage = e => {
        lastIn = Date.now();
        const add = new Uint8Array(e.data), all = new Uint8Array(buf.length + add.length); all.set(buf); all.set(add, buf.length); buf = all;
        while (buf.length > 1) {
          const l = readVar(buf, 1); if (!l || buf.length < l[1] + l[0]) break;
          const type = buf[0], body = buf.slice(l[1], l[1] + l[0]); buf = buf.slice(l[1] + l[0]);
          handle(type, body); if (!ws) return;
        }
      };
      ws.onclose = ws.onerror = retry;
      beat = setInterval(() => { if (Date.now() - lastIn > 40000 || (!up && Date.now() - lastIn > 20000)) retry(); else if (up) raw(new Uint8Array([0xC0, 0])); }, 12000);
    }
    open();
    return {
      isUp: () => up,
      pub(topic, payload, retain) {
        const props = retain && payload.length ? [5, 2, RETAIN_SECS >>> 24, RETAIN_SECS >> 16 & 255, RETAIN_SECS >> 8 & 255, RETAIN_SECS & 255] : [0];
        return up && raw(packet(retain ? 0x31 : 0x30, str(topic), props, payload));
      },
      poke() { if (!up || Date.now() - lastIn > 20000) { tries = 0; clearTimeout(timer); open(); } },
      close() { dead = true; clearTimeout(timer); raw(new Uint8Array([0xE0, 0])); drop(); }
    };
  }

  /* listen: kinds to receive ('s' room state, 'h' host heartbeat, 'u' messages to the host) */
  async function join(code, listen, onMsg, onStatus) {
    if (!(root.crypto && crypto.subtle)) throw new Error('insecure');
    const { key, topic } = await derive(code);
    let was = null, inQ = Promise.resolve(), outQ = Promise.resolve();
    const status = () => { const v = links.some(l => l.isUp()); if (v !== was) { was = v; onStatus(v); } };
    const receive = (tp, data) => {
      const kind = tp.slice(topic.length + 1);
      if (!data.length) { onMsg(kind, null); return; } // cleared by the host: room closed
      inQ = inQ.then(async () => {
        try {
          const p = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: data.slice(0, 12), additionalData: te.encode(kind) }, key, data.slice(12));
          onMsg(kind, JSON.parse(td.decode(p)));
        } catch (e) { if (!(e instanceof DOMException) && !(e instanceof SyntaxError)) console.error(e); }
      });
    };
    const links = [];
    for (const u of RELAYS) links.push(link(u, listen.map(k => topic + '/' + k), receive, () => setTimeout(status)));
    const poke = () => { if (root.document && document.hidden) return; links.forEach(l => l.poke()); };
    if (root.document) { document.addEventListener('visibilitychange', poke); root.addEventListener('online', poke); }
    return {
      isUp: () => links.some(l => l.isUp()),
      send(kind, obj, retain) {
        outQ = outQ.then(async () => {
          let out = new Uint8Array(0);
          if (obj !== null) {
            const iv = crypto.getRandomValues(new Uint8Array(12));
            const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: te.encode(kind) }, key, te.encode(JSON.stringify(obj))));
            out = new Uint8Array(12 + c.length); out.set(iv); out.set(c, 12);
          }
          links.forEach(l => l.pub(topic + '/' + kind, out, retain));
        }).catch(e => console.error(e));
        return outQ;
      },
      close() {
        if (root.document) { document.removeEventListener('visibilitychange', poke); root.removeEventListener('online', poke); }
        outQ.then(() => links.forEach(l => l.close()));
      }
    };
  }

  root.C11Net = { join, newCode, parseCode, RELAYS, CODE_LEN };
})(typeof window !== 'undefined' ? window : globalThis);
