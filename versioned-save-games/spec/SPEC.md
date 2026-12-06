# versioned-save-games

## Goal
Saves from any old version of the game load into the current one, corrupted saves are detected and backed up instead of crashing the game.

## Steps
1. Copy `code/save.mjs`. Define `CURRENT` and `MIGRATIONS[n]` (n -> n+1).
2. Save: `saveGame(store, data)` writes `{v, data, sum}` (FNV-1a checksum of the JSON).
3. Load: `loadGame(store, defaults)` verifies the checksum, runs migrations up to CURRENT, returns `{data, migratedFrom, recovered}`.
4. Corrupt or newer-than-game saves are copied to `<key>.bak` and defaults are returned.
5. Check: `node code/save.test.mjs`.

## Edge cases
- localStorage is ~5 MB and synchronous: big saves go to IndexedDB (same interface, async wrapper).
- Cloud saves: send the same envelope to your backend; resolve conflicts by `updatedAt`.

## Don'ts
- Don't delete a save you cannot read; back it up.
- Don't change the shape without bumping the version.
