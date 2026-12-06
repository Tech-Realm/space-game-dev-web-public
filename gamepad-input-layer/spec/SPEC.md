# gamepad-input-layer

## Goal
Game code asks `input.down('jump')` / `input.pressed('fire')` / `input.axis()` and never cares whether a key or a controller was used.

## Steps
1. Copy `code/input.mjs` into the game.
2. Create `const input = createInput(bindings)`; call `input.poll(keysDown, navigator.getGamepads())` once per frame before update.
3. Use standard-mapping button indices (0 = A/Cross, 1 = B/Circle, 12-15 = d-pad).
4. Rebind by editing the bindings object (save it with the save game).
5. Check: `node code/input.test.mjs`.

## Edge cases
- Stick drift: radial dead zone (default 0.2) and rescale to 0..1 outside it.
- Non-standard mapping (`pad.mapping !== 'standard'`): show a remap screen.

## Don'ts
- Don't read input inside event handlers for gameplay (frame-inconsistent).
- Don't assume pad index 0 is the active one: use the last one with input.
