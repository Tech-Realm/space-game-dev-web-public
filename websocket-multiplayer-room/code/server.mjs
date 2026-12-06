// Minimal authoritative room server (RFC 6455 text frames, < 64 KB, no extensions). Node 18+, no deps.
import http from 'node:http'; import crypto from 'node:crypto';
const PORT = +(process.argv[2] || 8787), TICK_MS = 50, MAX_SPEED = 5;
const rooms = new Map();
function frame(str) { const p = Buffer.from(str); const h = p.length < 126 ? Buffer.from([0x81, p.length]) : Buffer.from([0x81, 126, p.length >> 8, p.length & 255]); return Buffer.concat([h, p]); }
function parse(buf) {                       // returns [messages, rest]
  const out = []; let o = 0;
  while (buf.length - o >= 2) {
    const op = buf[o] & 15, masked = buf[o + 1] & 128; let len = buf[o + 1] & 127, p = o + 2;
    if (len === 126) { if (buf.length - o < 4) break; len = buf.readUInt16BE(p); p += 2; } else if (len === 127) throw new Error('too big');
    const need = p + (masked ? 4 : 0) + len; if (buf.length < need) break;
    let data = buf.subarray(p + (masked ? 4 : 0), need);
    if (masked) { const m = buf.subarray(p, p + 4); data = Buffer.from(data.map((b, i) => b ^ m[i % 4])); }
    out.push({ op, text: data.toString() }); o = need;
  }
  return [out, buf.subarray(o)];
}
const server = http.createServer((_, res) => { res.writeHead(200); res.end('room server ok'); });
server.on('upgrade', (req, sock) => {
  const key = req.headers['sec-websocket-key']; const room = (req.url.split('/room/')[1] || 'lobby').slice(0, 32);
  const accept = crypto.createHash('sha1').update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  sock.write('HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ' + accept + '\r\n\r\n');
  if (!rooms.has(room)) rooms.set(room, { tick: 0, players: new Map() });
  const r = rooms.get(room), id = crypto.randomUUID().slice(0, 8); r.players.set(id, { sock, x: 0, y: 0, dx: 0, dy: 0 });
  sock.write(frame(JSON.stringify({ t: 'welcome', id })));
  let rest = Buffer.alloc(0);
  sock.on('data', (d) => {
    let msgs; try { [msgs, rest] = parse(Buffer.concat([rest, d])); } catch { sock.destroy(); return; }
    for (const m of msgs) {
      if (m.op === 8) { sock.end(); return; }
      try { const j = JSON.parse(m.text); if (j.t === 'input') { const p = r.players.get(id); p.dx = Math.max(-1, Math.min(1, +j.dx || 0)); p.dy = Math.max(-1, Math.min(1, +j.dy || 0)); } } catch {}
    }
  });
  const bye = () => r.players.delete(id); sock.on('close', bye); sock.on('error', bye);
});
setInterval(() => {
  for (const r of rooms.values()) {
    r.tick++; const players = {};
    for (const [id, p] of r.players) { p.x += p.dx * MAX_SPEED; p.y += p.dy * MAX_SPEED; players[id] = { x: p.x, y: p.y }; }
    const msg = frame(JSON.stringify({ t: 'state', tick: r.tick, players }));
    for (const p of r.players.values()) p.sock.write(msg);
  }
}, TICK_MS);
server.listen(PORT, () => console.log('room server on ' + PORT));
