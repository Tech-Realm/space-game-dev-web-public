#!/usr/bin/env python3
"""Verify an optimized asset folder: every manifest entry exists, hash matches content, .gz decodes to the same bytes."""
import gzip, hashlib, json, os, sys
d = sys.argv[1]; m = json.load(open(os.path.join(d, "manifest.json")))["assets"]; bad = 0
for rel, e in m.items():
    p = os.path.join(d, e["file"]); data = open(p, "rb").read()
    if hashlib.sha256(data).hexdigest()[:8] not in e["file"]:
        print("FAIL hash", rel); bad += 1
    if "gz" in e and gzip.decompress(open(p + ".gz", "rb").read()) != data:
        print("FAIL gz", rel); bad += 1
print("ASSETS OK %d" % len(m) if not bad else "ASSETS FAIL"); sys.exit(1 if bad else 0)
