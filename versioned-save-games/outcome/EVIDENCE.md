# Evidence: versioned-save-games

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check versioned-save-games`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: save-tests
    description: "round trip, v1->v3 migration, corrupt/newer saves backed up"
    run: "node code/save.test.mjs"
    expect_exit: 0
    expect_regex: "SAVE OK"
    timeout: 120
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:37:11 | node-local | default | darwin-a8f040c2 | PASS | 0.04 |
| 2026-12-04T10:12:57 | node-local | default | darwin-a8f040c2 | PASS | 0.08 |
| 2026-12-04T17:58:23 | node-local | default | darwin-a8f040c2 | PASS | 0.27 |
| 2026-12-04T17:58:23 | node-local | default | darwin-a8f040c2 | PASS | 0.1 |
| 2026-12-04T17:58:23 | node-local | default | darwin-a8f040c2 | PASS | 0.09 |
| 2026-12-04T18:09:55 | node-local | default | darwin-a8f040c2 | PASS | 0.14 |
| 2026-12-04T18:09:55 | node-local | default | darwin-a8f040c2 | PASS | 0.14 |
| 2026-12-04T18:09:55 | node-local | default | darwin-a8f040c2 | PASS | 0.07 |

