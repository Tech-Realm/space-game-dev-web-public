# Evidence: websocket-multiplayer-room

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check websocket-multiplayer-room`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: room-sync
    description: "two clients join, inputs drive server state, speed clamped, leave handled"
    run: "node code/room.test.mjs"
    expect_exit: 0
    expect_regex: "ROOM OK"
    timeout: 60
rubric:
  - "Two browsers on different networks stay in sync through wss:// on our host."
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:37:12 | node-local | default | darwin-a8f040c2 | PASS | 0.82 |
| 2026-12-04T10:12:58 | node-local | default | darwin-a8f040c2 | PASS | 0.94 |
| 2026-12-04T17:58:25 | node-local | default | darwin-a8f040c2 | PASS | 1.31 |
| 2026-12-04T17:58:27 | node-local | default | darwin-a8f040c2 | PASS | 1.32 |
| 2026-12-04T17:58:28 | node-local | default | darwin-a8f040c2 | PASS | 1.51 |
| 2026-12-04T18:09:56 | node-local | default | darwin-a8f040c2 | PASS | 1.0 |
| 2026-12-04T18:09:57 | node-local | default | darwin-a8f040c2 | PASS | 1.15 |
| 2026-12-04T18:09:58 | node-local | default | darwin-a8f040c2 | PASS | 0.98 |

