# Evidence: headless-game-qa

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check headless-game-qa`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: sweep-passes
    description: "3 fixture levels load and draw, report written"
    run: "python3 code/level_sweep.py outcome/fixtures/game --levels 1-3 --out out/qa && test -f out/qa/report.md && echo REPORT OK"
    expect_exit: 0
    expect_regex: "SWEEP OK 3 levels[\\s\\S]*REPORT OK"
    timeout: 300
    network: true
  - name: sweep-catches-broken-level
    description: "a level that throws on load is reported as FAIL"
    run: "python3 code/level_sweep.py outcome/fixtures/game --levels 2,99 --out out/qa-bad --timeout-ms 8000"
    expect_exit: 1
    expect_regex: "\\| 99 \\| FAIL[\\s\\S]*SWEEP FAIL 1 of 2"
    timeout: 300
    network: true
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:37:00 | homelab-headless | default | darwin-a8f040c2 | PASS | 26.01 |
| 2026-12-04T10:13:26 | homelab-headless | default | darwin-a8f040c2 | PASS | 38.24 |
| 2026-12-04T17:58:57 | homelab-headless | default | darwin-a8f040c2 | PASS | 56.43 |
| 2026-12-04T17:59:48 | homelab-headless | default | darwin-a8f040c2 | PASS | 50.5 |
| 2026-12-04T18:00:22 | homelab-headless | default | darwin-a8f040c2 | PASS | 34.26 |
| 2026-12-04T18:10:09 | homelab-headless | default | darwin-a8f040c2 | PASS | 33.1 |
| 2026-12-04T18:10:54 | homelab-headless | default | darwin-a8f040c2 | PASS | 45.56 |
| 2026-12-04T18:12:19 | homelab-headless | default | darwin-a8f040c2 | PASS | 84.94 |

## Inputs (fixtures)

- `outcome/fixtures/game`

