# game-asset-delivery

## Goal
Repeat visits load from cache, first visits download the least bytes possible, and the loader fetches in parallel from a manifest.

## Steps
1. Run `python3 code/optimize_assets.py <assets-dir> --out <dist-assets>`: copies each file to `name.<hash8>.ext`, writes `.gz` (and `.br` when the brotli module is installed) next to compressible files, and `manifest.json` (logical name -> hashed name, bytes).
2. Load via the manifest with a concurrency limit (16 worked well for us on HTTP/2).
3. Serve hashed files with `Cache-Control: public, max-age=31536000, immutable`; the manifest itself with no-cache.
4. Let nginx/Pages serve the precompressed copy (`gzip_static on;` / Pages compresses automatically).
5. Check: `python3 code/optimize_assets.py outcome/fixtures/assets --out out/a` then the verifier.

## Edge cases
- Already-compressed formats (png, jpg, mp4, ktx2, ogg) are not recompressed.
- Changing one asset changes only its hash: other cache entries stay valid.

## Don'ts
- Don't cache the manifest or index.html for a year.
- Don't ship unused assets: diff the manifest against what levels reference.
