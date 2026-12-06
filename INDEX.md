<!-- lp:generated:start -->
# Game dev for the web (public packs): pack index

Space `game-dev-web-public` · category xr-games · visibility public-approved · owner waleed

## xr-games

### game-asset-delivery 1.0.0

Make a large WebGL/WASM game load fast: content-hashed file names, precompressed .br/.gz copies, an asset manifest for parallel loading and immutable caching

Goal: Repeat visits load from cache, first visits download the least bytes possible, and the loader fetches in parallel from a manifest.

- path: `game-asset-delivery/`
- keys: none
- tools: python3
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via local-python · reliability 8/8

### gamepad-input-layer 1.0.0

Merge keyboard and gamepad input into one action map (move, jump, fire) with dead zones, edge detection (pressed this frame) and rebinding, as a dependency-free ES module

Goal: Game code asks `input.down('jump')` / `input.pressed('fire')` / `input.axis()` and never cares whether a key or a controller was used.

- path: `gamepad-input-layer/`
- keys: none
- tools: node
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via node-local · reliability 8/8

### headless-game-qa 1.0.0

Smoke-test every level of a browser game headless (Chromium on SwiftShader): loads, no errors, non-blank frame, FPS sample and a screenshot per level, as a report

Goal: One command that tells whether each level still loads and draws after a change, with screenshots to eyeball, runnable on a server without a GPU.

- path: `headless-game-qa/`
- keys: none
- tools: python3, playwright-python, chromium
- tested with: claude-opus-5-5
- checks: L2 test-verified · 2/2 via homelab-headless · reliability 8/8

### itch-and-own-host-deploy 1.0.0

Package a browser game for itch.io (zip with index.html at the root, size and file limits, SharedArrayBuffer setting) and for our own host (Cloudflare Pages with COOP/COEP headers)

Goal: One build folder becomes a valid itch.io HTML5 upload and a Pages deploy, with the cross-origin isolation headers threaded/WASM games need.

- path: `itch-and-own-host-deploy/`
- keys: none
- tools: python3
- tested with: claude-opus-5-5
- checks: L2 test-verified · 2/2 via itch-free · reliability 8/8

### versioned-save-games 1.0.0

Save and load game progress with a schema version, step-by-step migrations, a checksum against corruption and a pluggable store (localStorage, file, IndexedDB)

Goal: Saves from any old version of the game load into the current one, corrupted saves are detected and backed up instead of crashing the game.

- path: `versioned-save-games/`
- keys: none
- tools: node
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via node-local · reliability 8/8

### websocket-multiplayer-room 1.0.0

Run a small authoritative multiplayer room over WebSockets (join, input, server tick, state broadcast, leave) with no dependencies, and know when to move to Colyseus

Goal: Two or more browser clients see the same game state, driven by a server that owns the truth (clients send inputs, not positions).

- path: `websocket-multiplayer-room/`
- keys: none
- tools: node
- tested with: claude-opus-5-5
- checks: L2 test-verified · 1/1 via node-local · reliability 8/8
<!-- lp:generated:end -->
