# Technical SEO findings - https://leekon.studio/ (2026-10-02)

**Technical score: 84/100.** Crawl/index fundamentals are clean (26/26 URLs 200, self-canonicals, valid sitemap, real 404s); points lost for missing security headers, www two-hop redirect, no IndexNow, non-slash duplicates served as 200, and a 130 KB gz three.js chunk.

Pass/fail: Crawlability PASS | Indexability PASS | Security FAIL (headers) | URL structure PASS | Mobile PASS (basics) | CWV potential WARN | Structured data detected (not validated) | JS rendering PASS | IndexNow missing

## Verified OK
- All 26 sitemap URLs: final 200, 0 redirects (curl -L loop). Slowest: /games/layerfall/ 3.6s (single sample), /blog/unity-game-design-patterns/ 1.65s.
- sitemap-index.xml -> sitemap-0.xml (26 loc, matches urls.txt). lastmod on only 15 of 26 URLs.
- Every page: 1 H1, html lang="en", viewport `width=device-width, initial-scale=1`, self-referential absolute trailing-slash canonical, og:url == canonical, meta robots `index, follow, max-image-preview:large...`, titles 34-61 chars, descriptions 117-175 chars, every img has alt.
- Hard 404: /this-does-not-exist(/) returns HTTP 404, title "Page Not Found", meta `noindex, nofollow` (src/pages/404.astro:8). No soft-404. /About/ also 404.
- Legacy redirects: /blog/finding-the-fun and /blog/layerfall-co-op-extraction-devlog (with and without slash) -> single 308 to /devlog/... (vercel.json:2-5).
- http://leekon.studio/ -> 308 -> https://leekon.studio/ (1 hop). https://www.leekon.studio/about/ -> 308 -> apex (1 hop). /about// -> 308 -> /about/.
- Homepage raw HTML contains the H1, ~800 words, internal links and JSON-LD (Organization, WebSite, VideoObject). The three.js canvas is aria-hidden decoration; content is not JS-dependent. three.js loads as a separate chunk (hoisted 3 KB gz -> game-world.js 132 KB gz).
- Brotli on HTML; /_astro/* is `immutable` 1-year cache; site.webmanifest 200; rss.xml 200 and linked via rel=alternate.
- hreflang: none; single-language site (lang=en), so none required.

## Findings

### 1. Medium - No security headers beyond HSTS
Evidence (`curl -I https://leekon.studio/`): only `Strict-Transport-Security: max-age=63072000` and `Access-Control-Allow-Origin: *`. No CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, Permissions-Policy. HSTS lacks includeSubDomains/preload.
Fix: add a `headers` array to `vercel.json` (currently only `redirects`) for source `/(.*)`: X-Content-Type-Options nosniff; Referrer-Policy strict-origin-when-cross-origin; X-Frame-Options SAMEORIGIN; Permissions-Policy camera=(), microphone=(), geolocation=(); HSTS `max-age=63072000; includeSubDomains; preload` (only after confirming all subdomains are HTTPS). Roll out CSP as Content-Security-Policy-Report-Only first (inline JSON-LD/scripts, Google Fonts, Vercel Analytics must be allowed).

### 2. Low - Access-Control-Allow-Origin: * on HTML and 404 responses
Vercel static default; harmless for public pages. Override in the same vercel.json headers block if unwanted, and make sure api/contact.js, api/auth.js, api/callback.js do not send it.

### 3. Low - www over http is a two-hop redirect
`curl -sIL http://www.leekon.studio/` -> 308 https://www.leekon.studio/ -> 308 https://leekon.studio/ -> 200. Fix in Vercel dashboard (Domains): point www redirect to apex; not fixable in the repo. Minimal impact.

### 4. Low - Non-slash URLs serve 200 duplicates (canonicalised, not redirected)
All 25 non-root non-slash variants (e.g. /about, /blog/mobile-game-development-cost) return 200 with no redirect; /about canonical is `https://leekon.studio/about/` (verified on /about only; the others share the layout, BaseLayout.astro:40,64). /index.html and /about/index.html also 200, with canonical to the clean URL. Canonical mitigates it. Fix: add `"trailingSlash": true` to vercel.json (non-slash 308 -> slash) and `trailingSlash: 'always'` in astro.config.mjs defineConfig (near line 62).

### 5. Low - /admin/ is a live 200 page and blocked in robots
/admin/ -> 200 with `<meta name="robots" content="noindex">`; /admin/config.yml -> 200 (public/admin/). Because robots.txt disallows /admin/ (public/robots.txt:3), Google cannot see the noindex, so the URL could still appear if linked externally. Not in the sitemap. Fix: add an `X-Robots-Tag: noindex` header for `/admin/(.*)` in vercel.json. Exposed config.yml is normal for Decap CMS.
Info: /api/ -> 404, /api/contact GET -> 405, /api/auth -> 302 to GitHub OAuth. Disallow /api/ is appropriate.

### 6. Low - IndexNow not implemented
`/indexnow.txt` 404; no key file in public/; no repo references. Fix: generate a key, add `public/<key>.txt` containing it, and POST changed URLs to https://api.indexnow.org/indexnow after each deploy (GitHub Action or Vercel deploy hook). Optional for a 26-URL site; mainly helps Bing/Yandex/Naver.

### 7. Low - /sitemap.xml 404 and partial lastmod
robots.txt declaration (public/robots.txt:6) is valid: /sitemap-index.xml 200 -> sitemap-0.xml 200 with 26 URLs. /sitemap.xml 404. Fix (optional): 308 redirect /sitemap.xml -> /sitemap-index.xml in vercel.json. lastmod exists for only 15/26 URLs because astro.config.mjs serialize() sets dates only for posts, listings and index pages; add dates for /about/, /services/, /work/, /contact/, /games/*, /game-studio-pakistan/ or accept.

### 8. Low - /favicon.ico 404
Declared icons (favicon.svg, icon-192.png, apple-touch-icon) work, so Google is fine; default browser/bot requests for /favicon.ico 404. Fix: add public/favicon.ico or redirect it to /favicon.svg in vercel.json.

### 9. Low - CWV potential (source inspection only, no lab run)
- three.js chunk (~132 KB gz) lazy-loaded; hero H1 is text so LCP is probably text/poster. Confirm with Lighthouse on mobile.
- Google Fonts stylesheet is render-blocking (BaseLayout.astro:124-127), 3 families / 11 weights. Self-host (e.g. @fontsource) and trim weights.
- /games/layerfall/ took 3.6s once; re-measure.
- Showreel video uses preload="metadata" + poster: fine.

### 10. Info - Metadata lengths
/games/layerfall/ description is 175 chars (may truncate in SERPs); trim to <=160. All titles <=61 chars.

### 11. Info - Thin listing pages are indexable and in the sitemap
/blog/category/studio/ (264 words), /devlog/game/layerfall/ (242), /devlog/game/studio/ (288), /work/ (268); game pages 313-367 words. The config noindexes only categories with <2 posts (astro.config.mjs:50-53). Consider adding intro copy.

## Not verified
- Core Web Vitals lab/field data (no Lighthouse/PageSpeed/CrUX), real mobile rendering, tap-target sizes.
- JSON-LD validity in Rich Results (types detected only).
- render_page.py/Playwright not run; the raw HTML already holds full content.
- Canonical on each non-slash variant (only /about, /index.html, /?utm checked).
- Vercel dashboard domain config; image weights beyond og-default.jpg (60 KB).
