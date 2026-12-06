# websocket-multiplayer-room

## Goal
Two or more browser clients see the same game state, driven by a server that owns the truth (clients send inputs, not positions).

## Steps
1. Start the server: `node code/server.mjs 8787` (Node 18+, no npm install; minimal RFC 6455 text frames).
2. Clients: `new WebSocket('ws://host:8787/room/lobby')`, send `{t:'input', dx, dy}`; receive `{t:'state', tick, players}` at 20 Hz.
3. The server clamps speed per tick (basic anti-cheat) and drops players that stop sending pings.
4. Production: move to Colyseus (MIT; rooms, schema sync, matchmaking) or WebRTC data channels for P2P, behind TLS (wss://) on our host or a Cloudflare tunnel.
5. Check: `node code/room.test.mjs` (starts the server, two clients, verifies sync).

## Edge cases
- This server handles text frames < 64 KB, no compression or fragmentation: fine for a room of a few players, not for production.
- Latency: add client-side prediction + server reconciliation when moving feels laggy.
- WebRTC needs a STUN/TURN server for players behind strict NATs.

## Don'ts
- Don't trust client positions or scores.
- Don't expose the raw ws port publicly without TLS and a rate limit.
