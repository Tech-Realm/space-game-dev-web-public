export const CURRENT = 3;
export const MIGRATIONS = {
  1: (d) => ({ ...d, coins: d.coins ?? 0 }),                         // v1 -> v2: coins added
  2: (d) => ({ ...d, level: { id: d.level ?? 1, best: d.best ?? 0 } }),  // v2 -> v3: level became an object
};
export function fnv1a(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16); }
export const memoryStore = (m = new Map()) => ({ get: (k) => m.get(k) ?? null, set: (k, v) => m.set(k, v), m });
export function saveGame(store, data, key = 'save') { const json = JSON.stringify(data); store.set(key, JSON.stringify({ v: CURRENT, data, sum: fnv1a(json) })); }
export function loadGame(store, defaults, key = 'save') {
  const raw = store.get(key); if (!raw) return { data: structuredClone(defaults), migratedFrom: null, recovered: false };
  try {
    const env = JSON.parse(raw);
    if (fnv1a(JSON.stringify(env.data)) !== env.sum) throw new Error('checksum');
    if (env.v > CURRENT) throw new Error('newer than game');
    let d = env.data; for (let v = env.v; v < CURRENT; v++) d = MIGRATIONS[v](d);
    return { data: d, migratedFrom: env.v === CURRENT ? null : env.v, recovered: false };
  } catch (e) { store.set(key + '.bak', raw); return { data: structuredClone(defaults), migratedFrom: null, recovered: true, error: e.message }; }
}
