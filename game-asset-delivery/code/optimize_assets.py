#!/usr/bin/env python3
"""Hash-name, precompress and manifest a game's assets.  usage: optimize_assets.py <src> --out <dst>"""
import argparse, gzip, hashlib, json, os, shutil, sys
ap = argparse.ArgumentParser(); ap.add_argument("src"); ap.add_argument("--out", required=True); a = ap.parse_args()
try:
    import brotli
except ImportError:
    brotli = None
SKIP = (".png", ".jpg", ".jpeg", ".webp", ".mp4", ".webm", ".ogg", ".mp3", ".ktx2", ".zip", ".gz", ".br", ".avif")
man, raw, comp = {}, 0, 0
for dp, _, fs in os.walk(a.src):
    for f in sorted(fs):
        p = os.path.join(dp, f); rel = os.path.relpath(p, a.src); data = open(p, "rb").read(); raw += len(data)
        h = hashlib.sha256(data).hexdigest()[:8]; base, ext = os.path.splitext(rel); hashed = "%s.%s%s" % (base, h, ext)
        dst = os.path.join(a.out, hashed); os.makedirs(os.path.dirname(dst), exist_ok=True); shutil.copy2(p, dst)
        entry = {"file": hashed, "bytes": len(data)}
        if not f.lower().endswith(SKIP) and len(data) > 512:
            gz = gzip.compress(data, 9); open(dst + ".gz", "wb").write(gz); entry["gz"] = len(gz); comp += len(gz)
            if brotli:
                br = brotli.compress(data, quality=11); open(dst + ".br", "wb").write(br); entry["br"] = len(br)
        else:
            comp += len(data)
        man[rel] = entry
json.dump({"assets": man}, open(os.path.join(a.out, "manifest.json"), "w"), indent=1)
print("assets %d, raw %d bytes, on-the-wire %d bytes (%.0f%%)" % (len(man), raw, comp, 100.0 * comp / max(1, raw)))
