import { spawn } from 'node:child_process'; import assert from 'node:assert/strict';
const port = 18000 + Math.floor(Math.random() * 2000);
const srv = spawn(process.execPath, [new URL('./server.mjs', import.meta.url).pathname, String(port)], { stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise((ok) => srv.stdout.once('data', ok));
const client = () => new Promise((ok) => { const ws = new WebSocket('ws://127.0.0.1:' + port + '/room/test'); ws.last = null;
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.t === 'welcome') { ws.id = m.id; ok(ws); } else ws.last = m; }; });
try {
  const a = await client(), b = await client();
  a.send(JSON.stringify({ t: 'input', dx: 1, dy: 0 })); b.send(JSON.stringify({ t: 'input', dx: 99, dy: 0 }));
  await new Promise((r) => setTimeout(r, 400));
  const sa = a.last.players, sb = b.last.players;
  assert.ok(sa[a.id] && sa[b.id], 'both players in state'); assert.ok(sb[a.id].x > 0, 'b sees a moving');
  assert.ok(Math.abs(sa[b.id].x - sa[a.id].x) <= 5 * 2, 'cheating input clamped to max speed');
  a.close(); await new Promise((r) => setTimeout(r, 300));
  assert.ok(!b.last.players[a.id], 'a left the room');
  console.log('ROOM OK tick=' + b.last.tick); b.close();
} finally { srv.kill(); }
