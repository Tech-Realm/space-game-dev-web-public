# Evidence: gamepad-input-layer

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check gamepad-input-layer`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: input-tests
    description: "action map, edges, dead zone, multi-pad and keyboard priority"
    run: "node code/input.test.mjs"
    expect_exit: 0
    expect_regex: "INPUT OK"
    timeout: 120
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:36:34 | node-local | default | darwin-a8f040c2 | PASS | 0.19 |
| 2026-12-04T10:12:48 | node-local | default | darwin-a8f040c2 | PASS | 0.23 |
| 2026-12-04T17:58:03 | node-local | default | darwin-a8f040c2 | PASS | 2.37 |
| 2026-12-04T17:58:04 | node-local | default | darwin-a8f040c2 | PASS | 1.05 |
| 2026-12-04T17:58:04 | node-local | default | darwin-a8f040c2 | PASS | 0.18 |
| 2026-12-04T18:09:35 | node-local | default | darwin-a8f040c2 | PASS | 0.09 |
| 2026-12-04T18:09:35 | node-local | default | darwin-a8f040c2 | PASS | 0.11 |
| 2026-12-04T18:09:35 | node-local | default | darwin-a8f040c2 | PASS | 0.1 |

