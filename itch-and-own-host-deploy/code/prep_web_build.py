#!/usr/bin/env python3
"""Validate a browser-game build for itch.io + static hosts, write _headers, zip it.
usage: prep_web_build.py <build-dir> [--out dist] [--max-files 1000] [--max-zip-mb 500] [--max-file-mb 200]"""
import argparse, os, re, sys, zipfile
ap = argparse.ArgumentParser(); ap.add_argument("build"); ap.add_argument("--out", default="dist")
ap.add_argument("--max-files", type=int, default=1000); ap.add_argument("--max-zip-mb", type=int, default=500); ap.add_argument("--max-file-mb", type=int, default=200)
a = ap.parse_args(); b = os.path.abspath(a.build); fails = []
files = [os.path.join(dp, f) for dp, _, fs in os.walk(b) for f in fs if f not in (".DS_Store",)]
if not os.path.isfile(os.path.join(b, "index.html")):
    fails.append("index.html must be at the root of the build")
if len(files) > a.max_files:
    fails.append("%d files > %d" % (len(files), a.max_files))
for f in files:
    if os.path.getsize(f) > a.max_file_mb * 1e6:
        fails.append("file too big: " + os.path.relpath(f, b))
    if f.endswith((".html", ".js", ".css")):
        t = open(f, errors="replace").read()
        if re.search(r"""(src|href)=["']/(?!/)""", t) or re.search(r"""fetch\(["']/(?!/)""", t):
            fails.append("absolute path in " + os.path.relpath(f, b))
os.makedirs(a.out, exist_ok=True)
hdr = os.path.join(b, "_headers")
if not os.path.exists(hdr):
    open(hdr, "w").write("/*\n  Cross-Origin-Opener-Policy: same-origin\n  Cross-Origin-Embedder-Policy: require-corp\n"
                         "/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n")
z = os.path.join(a.out, "game-itch.zip")
with zipfile.ZipFile(z, "w", zipfile.ZIP_DEFLATED) as zf:
    for f in files + [hdr]:
        zf.write(f, os.path.relpath(f, b))
mb = os.path.getsize(z) / 1e6
if mb > a.max_zip_mb:
    fails.append("zip %.1f MB > %d" % (mb, a.max_zip_mb))
names = zipfile.ZipFile(z).namelist()
print("zip %s: %d entries, %.2f MB, index.html at root: %s" % (z, len(names), mb, "index.html" in names))
for f in fails:
    print("FAIL " + f)
print("BUILD OK" if not fails else "BUILD FAIL"); sys.exit(1 if fails else 0)
