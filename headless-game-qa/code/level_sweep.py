#!/usr/bin/env python3
"""Run webgl_check.py for every level and write a markdown report. usage: level_sweep.py <dir-or-url> --levels 1-3,5 [--out out/qa]"""
import argparse, os, re, subprocess, sys
ap = argparse.ArgumentParser(); ap.add_argument("target"); ap.add_argument("--levels", required=True); ap.add_argument("--out", default="out/qa")
ap.add_argument("--checker", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools", "webgl_check.py")); ap.add_argument("--timeout-ms", default="30000")
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
levels = []
for part in a.levels.split(","):
    lo, _, hi = part.partition("-"); levels += list(range(int(lo), int(hi or lo) + 1))
rows, bad = [], 0
for n in levels:
    shot = os.path.join(a.out, "level%02d.png" % n)
    args = [sys.executable, a.checker, a.target, "--shot", shot, "--timeout-ms", a.timeout_ms, "--js", "window.__level && window.__level.loaded"]
    args += (["--page", "index.html?level=%d" % n] if not a.target.startswith("http") else [])
    if a.target.startswith("http"):
        args[2] = a.target + ("&" if "?" in a.target else "?") + "level=%d" % n
    p = subprocess.run(args, capture_output=True, text=True)
    fps = re.search(r"fps ([\d.]+)", p.stdout); ok = "RESULT OK" in p.stdout; bad += 0 if ok else 1
    why = "; ".join(l[5:] for l in p.stdout.splitlines() if l.startswith("FAIL"))[:200]
    rows.append("| %d | %s | %s | %s | %s |" % (n, "ok" if ok else "FAIL", fps.group(1) if fps else "-", os.path.basename(shot), why))
open(os.path.join(a.out, "report.md"), "w").write("| level | result | fps | shot | why |\n|---|---|---|---|---|\n" + "\n".join(rows) + "\n")
print("\n".join(rows)); print("SWEEP OK %d levels" % len(levels) if not bad else "SWEEP FAIL %d of %d" % (bad, len(levels))); sys.exit(1 if bad else 0)
