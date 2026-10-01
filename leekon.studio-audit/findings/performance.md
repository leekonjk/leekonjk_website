# Performance audit: leekon.studio (2026-10-02)

Method: all numbers are LAB (local Lighthouse 13.5.0, headless Chromium, simulated throttling; mobile preset for every page, desktop preset for the homepage). PSI keyless endpoint returned a rate-limit error; CrUX unavailable (no API key). No FIELD data exists in this report. Lab runs cannot measure INP; TBT is the proxy.

Score: **72 / 100** (mobile lab scores 61/91/85/75/81; weighted toward the homepage and the shared font/caching setup).

## Per-page metrics (LAB, mobile unless noted)

| Page | Perf score | LCP | LCP element | FCP | CLS | TBT (INP proxy) | TTFB (server resp.) | Transfer | Reqs |
|---|---|---|---|---|---|---|---|---|---|
| / (mobile) | 61 | 3.50s | `<p>` hero text | 2.09s | 0.001 | 1035ms | 133ms | 453KB | 19 |
| / (desktop) | 92 | 1.29s | hero text | 1.29s | 0.004 | 0ms | 76ms | 444KB | 19 |
| /services/ | 91 | 3.33s | `<h1>` | 1.93s | 0 | 0ms | 77ms | 141KB | 14 |
| /work/ | 85 | 3.89s | `<p>` intro text | 2.07s | 0 | 0ms | 80ms | 288KB | 14 |
| /games/layerfall/ | 75 | 3.66s | `<img>` Layerfall hero/key art | 3.28s | 0 | 0ms | 77ms | 763KB | 17 |
| /blog/unity-game-design-patterns/ | 81 | 3.71s | `<img>` post cover | 3.71s | 0.021 | 0ms | 111ms | 205KB | 20 |

All mobile LCP values are above the 2.5s "good" line in lab (field may differ).

## Byte breakdown by type (transfer KB, mobile run)

| Page | JS | CSS | Font | Image | Video | Doc |
|---|---|---|---|---|---|---|
| / | 146 (game-world 132) | 19 | 100 | 13 | 148 (partial 206) | 12 |
| /services/ | 10 | 15 | 100 | ~0 | 0 | 8 |
| /work/ | 10 | 14 | 100 | 145 | 0 | 8 |
| /games/layerfall/ | 10 | 14 | 100 | 611 | 0 | 6 |
| /blog/... | 12 | 14 | 100 | 56 | 0 | 15 |

Render-blocking on every page: Google Fonts CSS (fonts.googleapis.com) plus 1-3 same-origin CSS files (`_slug_.92vw3oGb.css` 12KB everywhere; homepage also `index.RCdITZXf.css`, `index.eec-oibb.css`).

## Findings

### 1. High: Google Fonts stylesheet is render-blocking on every page, 3 families / 8 weights requested
Evidence: `src/layouts/BaseLayout.astro:122-127` loads Archivo 500-900, Inter 400-600, Space Mono 400/700 from fonts.googleapis.com with `display=swap` as a plain blocking `<link rel=stylesheet>`. Lighthouse lists it as render-blocking on all 5 pages; 4 woff2 files = 100KB on every page, delaying FCP to 1.9-3.7s mobile (LAB). Cross-origin chain: CSS then gstatic woff2.
Fix: self-host subsetted woff2 (e.g. `@fontsource-variable/archivo`, `inter`, or Astro `public/fonts` with `<link rel=preload as=font crossorigin>`) and drop the googleapis/gstatic preconnects; use variable fonts (one file per family) and trim to weights actually used (CSS uses 400/500/600/700/800/900). Alternative minimum: non-blocking pattern `media="print" onload="this.media='all'"` with a fallback metric-adjusted system font. Expected: FCP/LCP improvement of roughly 0.5-1s on mobile.

### 2. High: homepage three.js bundle causes 1.0s TBT on mobile (LAB)
Evidence: `src/scripts/game-world.ts:49` imports from `three`; chunk `/_astro/game-world.yV9CwrLf.js` = 513KB raw / 132KB transfer, 4.5s scripting time in Lighthouse's 4x CPU slowdown; TBT 1035ms (mobile) vs 0ms (desktop). Loaded via dynamic `import()` at `src/components/GameWorld.astro:719` (inside `boot`), so it only loads on the homepage (confirmed: services, work, game and blog pages do not fetch it; no three.js leak). This is good, but the boot is not deferred past first paint/idle on the main thread.
Fix: start `boot` from `requestIdleCallback` / after `load` plus a delay (or on first interaction/intersection), import only the three modules used (`three` named imports are already tree-shaken; check `WebGLRenderer` extras, and consider `three/src` custom builds), build the scene incrementally in chunks under 50ms (yield with `scheduler.yield()`), skip WebGL entirely on low-end devices (`navigator.hardwareConcurrency <= 4` / `deviceMemory`). The `lite` flag already exists at `GameWorld.astro:722`; make it default on mobile. Also watch real INP once CrUX field data exists, since a busy render loop can hurt it.

### 3. High: Layerfall game page LCP image is 187KB, loads slowly, and the page ships 611KB of images
Evidence: `src/pages/games/[slug].astro:43` hero `<img fetchpriority="high">` is good, but it is `hero.webp` 187KB (public/games/layerfall/hero.webp 191KB) with LCP breakdown resource load duration 4.64s (simulated mobile). Page total 763KB; hero + key-art 161KB + party 147KB + lone-climber 116KB. Speed Index 9.8s (worst). No width/height on the img.
Fix: produce responsive sizes (480/800/1200 w) with `srcset`/`sizes` (Astro `<Image>`/`<Picture>` from `astro:assets` instead of `public/`), AVIF + WebP, target hero under 60KB on mobile; add `<link rel=preload as=image imagesrcset>` for the hero; ensure below-fold gallery images are `loading=lazy` (they are at `[slug].astro:119`; verify key-art/party/lone-climber are not above the fold).

### 4. Medium: images served from `public/` are un-optimized and have no width/height
Evidence: `<img>` tags without `width`/`height` at `src/components/GameCard.astro:27`, `PostCard.astro:36`, `PostPage.astro:79,130,141`, `StageRail.astro:51,63`, `src/pages/games/[slug].astro:43,119`. Blog post cover is a 51KB JPG (`/uploads/blog/blog-cover-unity-design-patterns.jpg`); post header shows CLS 0.021 (shift element: `article > header.post-hero > div.wrap`, `PostPage.astro:79` is the `decoding=async` cover with no dimensions and not preloaded). `/work/` pulls the 145KB `cover.webp` for a card. No `srcset` anywhere.
Fix: migrate to `astro:assets` (`<Image>`) or set explicit `width`/`height` or CSS `aspect-ratio`; add `srcset`/`sizes`; convert JPG covers to WebP/AVIF; add `fetchpriority="high"` to the blog cover (above the fold) and drop `decoding="async"` there if it delays paint.

### 5. Medium: HTML and public/ assets are not cached long-term (homepage video, images)
Evidence (curl): `/video/showreel.mp4` (3.7MB), `/games/layerfall/*.webp`, and HTML all return `Cache-Control: public, max-age=0, must-revalidate`. Only hashed `/_astro/*` assets get `max-age=31536000, immutable` (good). `vercel.json` contains only redirects, no `headers`.
Fix: add to `vercel.json` a `headers` block with `Cache-Control: public, max-age=31536000, immutable` for `/video/(.*)`, and a shorter (e.g. 7 days + stale-while-revalidate) policy for `/games/(.*)`, `/uploads/(.*)`, icons and fonts; keep HTML revalidating (or Vercel's `s-maxage` edge caching is already HIT, TTFB 76-133ms, good). Better still: fingerprint images by importing them through Astro.

### 6. Medium: video weight and preload behavior
Evidence: homepage showreel `public/video/showreel.mp4` 3.74MB (poster 12.8KB webp). `src/pages/index.astro:48-56`: `preload="metadata"`, then `preload='auto'` when within one viewport (`index.astro:223`), so initial load fetches only ~140-148KB (range 206), good. `/video/site-tour.mp4` 4.46MB is in `src/components/SiteTour.astro:36-43` (also `preload="metadata"`); it was not requested on any measured page (verify where SiteTour renders; the audit pages did not load it). Risk: auto-buffering the full 3.7MB showreel when the user scrolls near it is bandwidth-heavy on mobile, and without long cache each repeat visit revalidates.
Fix: re-encode (H.264 CRF 28 / AV1 or WebM, 720p, 20s showreel can be ~1.5MB), add `<source>` WebM + MP4, keep metadata preload, gate `preload='auto'` on `navigator.connection.saveData`/effectiveType, and add long cache headers (finding 5). Add `width`/`height` or aspect-ratio on the poster container (already low CLS).

### 7. Medium: LCP is a text element delayed by render-blocking fonts/CSS and element render delay
Evidence: on /, /services/, /work/ the LCP is text; breakdown (simulated) TTFB ~0.3-0.5s and element render delay 1.2-2.6s, i.e. text waits on blocking CSS + Google Fonts (finding 1) and, on the homepage, the hero is hidden under JS-driven reveal (`data-reveal`) and a canvas boot. Mobile LCP 3.3-3.9s (LAB).
Fix: self-host and preload the one display font used by the hero; inline critical CSS (Astro `build.inlineStylesheets: 'auto'` -> `'always'` for the ~12KB shared sheet, cutting a request); ensure above-the-fold text is not gated by reveal animations/opacity:0 until JS runs.

### 8. Low: Astro view transitions (`<ViewTransitions />`, BaseLayout.astro:128)
Evidence: adds ~8KB `hoisted.*.js`/router script on every page (JS 10-12KB on non-home pages), negligible. Note comment at `BaseLayout.astro:340` shows the video/canvas has to survive swaps; make sure `game-world` teardown on navigation (the `disposed` flag at GameWorld.astro) actually frees the WebGL context to avoid memory/INP degradation after repeated navigation. Not measurable in lab Lighthouse.

### 9. Low: CSS requests
Evidence: homepage has 4 stylesheet requests (19.7KB total). Fix: inline small sheets (`inlineStylesheets: 'always'`) or merge to reduce render-blocking round trips.

### 10. Info: things that are good
- Three.js is dynamically imported and only on `/` (not on services/work/game/blog).
- Hashed `/_astro/*` assets: `max-age=31536000, immutable`.
- Server response 76-133ms (LAB, `X-Vercel-Cache: HIT`); HTML 8-15KB compressed.
- CLS is near zero (0 to 0.021) on all pages; all below 0.1.
- Third-party: only Google Fonts (googleapis/gstatic) plus Vercel Analytics (`<Analytics />`, BaseLayout.astro:129, first-party path, small). No ad/tag-manager/embed scripts seen in network requests.
- Images already WebP in games; below-fold images are `loading="lazy"`.
- Video poster is a 12.8KB WebP; initial video fetch is a range request, not the full file.

## Could not measure
- FIELD data (CrUX / real-user INP, LCP, CLS): no API key; PSI keyless call rate-limited (returned error, no data). All numbers are single-run LAB with simulated throttling and will vary a few hundred ms between runs.
- INP: not measurable in lab; TBT is only a proxy.
- Desktop runs for pages other than the homepage; repeat-run variance; real-device WebGL cost.
- Whether `SiteTour` (4.46MB site-tour.mp4) appears on any page (not loaded on measured pages).
- View-transition navigation performance and WebGL context cleanup across client-side navigations.
