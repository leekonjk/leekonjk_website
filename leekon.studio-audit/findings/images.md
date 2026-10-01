# Images — leekon.studio

**Method:** every `<img>` on all 26 sitemap URLs, plus a HEAD request for each unique file, 2026-10-02. Raw data: `../data/onpage.json`.
**Category score: 68 / 100** — alt text and formats are good; every image is missing intrinsic dimensions and responsive variants, and most game pages have no image at all.

## What works

- 35/35 `<img>` tags have non-empty, descriptive alt text (e.g. "Unity game design patterns guide cover listing Singleton, Observer, State and Object Pool").
- Raster game art is WebP; the largest file on the site is 187 KB. Total unique image weight is about 0.85 MB.
- 25/35 images use `loading="lazy"`.
- `max-image-preview:large` is set site-wide, so Google may show large thumbnails.

## Findings

| # | Severity | Finding | Evidence | Fix |
|---|---|---|---|---|
| I1 | High | No `<img>` has `width` and `height`. | 35/35 tags lack both attributes. Without them the browser can't reserve space, which causes layout shift (CLS) as images load. | Use Astro's `<Image>` / `<Picture>` from `astro:assets` (sets dimensions automatically) or add explicit `width`/`height` in `PostCard.astro`, `PostPage.astro`, `GameCard.astro` and `src/pages/games/[slug].astro`. For Markdown images, move files into `src/` so Astro optimises them. |
| I2 | Medium | No responsive images. | 0/35 tags have `srcset`/`sizes`. A phone downloads the same 187 KB `hero.webp` as a desktop. | `<Image widths={[480, 800, 1200]} sizes="…">`; add AVIF via `<Picture formats={['avif','webp']}>`. |
| I3 | Medium | Five of six game pages contain no image element. | `/games/emberfall/`, `/gridlock/`, `/lumen/`, `/nova-post/`, `/void-drift/` → 0 `<img>` (art is inline SVG/canvas). These pages cannot appear in image search and have no visual proof of the game. | Add at least one real screenshot or key-art file per game with descriptive alt text; reuse it as that page's `og:image` (they currently fall back to `og-default.jpg`). |
| I4 | Low | Blog covers are JPEG. | `/uploads/blog/blog-cover-*.jpg` (39–51 KB). Small already, so the gain is minor. | Will be converted automatically once covers go through `astro:assets`. |
| I5 | Low | Only 2 of 6 blog posts have their own cover/OG image. | Distinct `og:image` values across the site: 2 blog covers, 2 Layerfall images, and `og-default.jpg` for everything else. | Give each post a 1200×630 cover so shares and Discover cards are distinct. |
| I6 | Info | The above-the-fold image on post pages is not prioritised. | No `fetchpriority="high"` on any image; some hero images are lazy. | On post and game pages set the hero to `loading="eager" fetchpriority="high"`. |
| I7 | Info | Three gallery links on `/games/layerfall/` point straight at `.webp` files with no anchor text. | `party.webp`, `lone-climber.webp`, `key-art.webp`. | Add `aria-label` ("View full-size: Layerfall party screenshot") to the links. |

## Image inventory

| File | Size | Type |
|---|---|---|
| /games/layerfall/hero.webp | 186.7 KB | WebP |
| /games/layerfall/key-art.webp | 160.4 KB | WebP |
| /games/layerfall/party.webp | 147.1 KB | WebP |
| /games/layerfall/cover.webp | 144.6 KB | WebP |
| /games/layerfall/lone-climber.webp | 115.7 KB | WebP |
| /uploads/blog/blog-cover-unity-design-patterns.jpg | 51.1 KB | JPEG |
| /uploads/blog/blog-cover-indie-unity-game-studio.jpg | 38.8 KB | JPEG |
| /uploads/blog/patterns/*.svg (4 diagrams) | compressed, size not reported | SVG |
| /og-default.jpg (OG only) | 58.7 KB | JPEG |
