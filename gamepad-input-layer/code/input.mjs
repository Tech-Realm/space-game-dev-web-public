// Keyboard + Gamepad action map. No DOM access here: pass in the state each frame (testable in Node).
export const DEFAULT_BINDINGS = { jump: { keys: [' ', 'w', 'ArrowUp'], buttons: [0] }, fire: { keys: ['j', 'x'], buttons: [2, 7] },
  left: { keys: ['a', 'ArrowLeft'], buttons: [14] }, right: { keys: ['d', 'ArrowRight'], buttons: [15] } };
export function deadzone(x, y, dz = 0.2) {
  const m = Math.hypot(x, y); if (m < dz) return [0, 0];
  const s = Math.min(1, (m - dz) / (1 - dz)) / m; return [x * s, y * s];
}
export function createInput(bindings = DEFAULT_BINDINGS, dz = 0.2) {
  let now = new Set(), prev = new Set(), stick = [0, 0];
  return {
    poll(keysDown, pads = []) {
      prev = now; now = new Set();
      const active = [...pads].filter(Boolean).reverse().find((p) => p.buttons.some((b) => b.pressed) || p.axes.some((a) => Math.abs(a) > dz)) || [...pads].filter(Boolean)[0];
      for (const [action, b] of Object.entries(bindings)) {
        if (b.keys.some((k) => keysDown.has(k)) || (active && b.buttons.some((i) => active.buttons[i] && active.buttons[i].pressed))) now.add(action);
      }
      stick = active ? deadzone(active.axes[0] || 0, active.axes[1] || 0, dz) : [0, 0];
    },
    down: (a) => now.has(a), pressed: (a) => now.has(a) && !prev.has(a), released: (a) => !now.has(a) && prev.has(a),
    axis() { const kx = (now.has('right') ? 1 : 0) - (now.has('left') ? 1 : 0); return [kx || stick[0], stick[1]]; },
  };
}
