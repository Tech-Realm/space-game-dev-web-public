# Evidence: game-asset-delivery

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check game-asset-delivery`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: hash-compress-manifest
    description: "assets hashed, compressible ones gzipped, manifest verified, transfer reduced"
    run: "rm -rf out/a && python3 code/optimize_assets.py outcome/fixtures/assets --out out/a && python3 code/verify_assets.py out/a"
    expect_exit: 0
    expect_regex: "on-the-wire \\d+ bytes \\(([1-4]?\\d)%\\)[\\s\\S]*ASSETS OK 3"
    timeout: 120
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:36:34 | local-python | default | darwin-a8f040c2 | PASS | 0.39 |
| 2026-12-04T10:12:47 | local-python | default | darwin-a8f040c2 | PASS | 0.14 |
| 2026-12-04T17:57:58 | local-python | default | darwin-a8f040c2 | PASS | 0.79 |
| 2026-12-04T17:57:59 | local-python | default | darwin-a8f040c2 | PASS | 0.94 |
| 2026-12-04T17:57:59 | local-python | default | darwin-a8f040c2 | PASS | 0.39 |
| 2026-12-04T18:09:35 | local-python | default | darwin-a8f040c2 | PASS | 0.19 |
| 2026-12-04T18:09:35 | local-python | default | darwin-a8f040c2 | PASS | 0.25 |
| 2026-12-04T18:09:35 | local-python | default | darwin-a8f040c2 | PASS | 0.28 |

## Inputs (fixtures)

- `outcome/fixtures/assets`

