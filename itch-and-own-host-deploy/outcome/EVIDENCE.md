# Evidence: itch-and-own-host-deploy

Recorded by `lp pack check` in the TechRealm sandbox (lp 1.0.7). Re-run it yourself: `logicpacks pack check itch-and-own-host-deploy`.

## Checks

```yaml
# Run with the pack folder as the working directory.
checks:
  - name: good-build-packaged
    description: "fixture game passes, _headers written, zip has index.html at root"
    run: "rm -rf out/game out/dist && mkdir -p out && cp -R outcome/fixtures/game out/game && python3 code/prep_web_build.py out/game --out out/dist && grep -q require-corp out/game/_headers && echo HEADERS OK"
    expect_exit: 0
    expect_regex: "index\\.html at root: True[\\s\\S]*BUILD OK[\\s\\S]*HEADERS OK"
    timeout: 120
  - name: absolute-paths-caught
    description: "a build with /absolute paths fails"
    run: "rm -rf out/bad && mkdir -p out && cp -R outcome/fixtures/bad out/bad && python3 code/prep_web_build.py out/bad --out out/dist-bad"
    expect_exit: 1
    expect_regex: "FAIL absolute path"
    timeout: 120
rubric:
  - "Uploaded zip runs on itch.io; Pages deploy shows `crossOriginIsolated === true` in the console."
```

## Version 1.0.0: 8 of 8 recorded runs passed

| when | route | inputs | env | result | secs |
|---|---|---|---|---|---|
| 2026-12-04T00:37:01 | itch-free | default | darwin-a8f040c2 | PASS | 0.15 |
| 2026-12-04T10:12:49 | itch-free | default | darwin-a8f040c2 | PASS | 0.22 |
| 2026-12-04T17:58:03 | itch-free | default | darwin-a8f040c2 | PASS | 2.78 |
| 2026-12-04T17:58:07 | itch-free | default | darwin-a8f040c2 | PASS | 3.27 |
| 2026-12-04T17:58:09 | itch-free | default | darwin-a8f040c2 | PASS | 2.39 |
| 2026-12-04T18:09:37 | itch-free | default | darwin-a8f040c2 | PASS | 1.64 |
| 2026-12-04T18:09:38 | itch-free | default | darwin-a8f040c2 | PASS | 0.42 |
| 2026-12-04T18:09:39 | itch-free | default | darwin-a8f040c2 | PASS | 0.85 |

## Inputs (fixtures)

- `outcome/fixtures/bad`
- `outcome/fixtures/game`

