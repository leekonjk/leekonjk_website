# On-Page SEO — leekon.studio

**Method:** live crawl of all 26 sitemap URLs on 2026-10-02 (raw HTML, no JS). Raw data: `../data/onpage.json`.
**Category score: 80 / 100** — titles, descriptions, canonicals and H1 counts are clean across the whole site; the losses are internal linking to the money pages, a few non-descriptive H1s, and heading order.

## What works

- 26/26 pages return 200, have exactly one `<h1>`, a self-referencing canonical, `lang="en"`, and an indexable robots meta.
- 26/26 titles are unique and 34–61 characters. 26/26 meta descriptions are unique.
- No internal link points at a redirect or a 404.
- Open Graph and Twitter card tags are present on every page; all five distinct `og:image` files return 200.
- Anchor text to `/services/` and `/game-studio-pakistan/` is descriptive where it exists ("Unity game development services", "indie game studio in Pakistan").

## Findings

| # | Severity | Finding | Evidence | Fix |
|---|---|---|---|---|
| O1 | High | The local landing page is barely linked from page content. | `/game-studio-pakistan/` has in-content links from only 3 pages (`/about/`, two blog posts). The other 26 links are the same footer link. The homepage `<main>` does not link to it at all. | Add a contextual link from the homepage (location line or studio section in `src/pages/index.astro`), from `/services/`, `/contact/` and `/work/`, using varied anchors ("game studio in Islamabad", "Unity developers in Pakistan"). |
| O2 | Medium | Three hub pages have brand-voice H1s with no topic words. | `/blog/` → "Field notes"; `/contact/` → "Press start"; `/devlog/` → "From idea to launch". | Keep the voice as an eyebrow/sub-line and put the topic in the H1, as was already done for `/services/` and `/work/` (e.g. "Indie game dev blog", "Contact Leekon Studio", "Indie game devlog"). |
| O3 | Medium | Home and About H1s carry their keyword only in screen-reader-only text. | H1 on `/` is `<span class="sr-only">Leekon Studio, an indie Unity game studio in Pakistan: </span>We make games worth finishing.` Same pattern on `/about/`. | Hidden-text H1 prefixes are low-risk at this scale but give less weight than visible text. Show the phrase visibly (the eyebrow already says it — make the eyebrow part of the H1, or drop the sr-only prefix and rely on title + eyebrow). |
| O4 | Medium | Game pages are near-identical templates with 214–274 words and (for 5 of 6) no `<img>`. | `/games/emberfall/` 226 words, `/gridlock/` 214, `/lumen/` 233, `/nova-post/` 225, `/void-drift/` 236; 0 `<img>` each. Descriptions follow one template ("X is a Y indie game made in Unity by Leekon Studio."). | See content findings. For on-page: add at least one real screenshot with alt text per game and a unique paragraph on mechanics/status. |
| O5 | Low | Heading order skips levels on every page. | Footer column headings are `<h4>` straight after `<h2>` (26/26 pages, first one "Games"). `/services/` and `/work/` jump `h1 → h3`. | Footer headings in `src/components/Footer.astro` → non-heading elements (`<p class>` / `<strong>`) or `<h2 class="sr-only">Site</h2>` + `<h3>`. Add an `<h2>` above the card grids on `/services/` and `/work/`. |
| O6 | Low | One meta description is too long; one has a grammar error. | `/games/layerfall/` description is 175 chars (will truncate). `/games/void-drift/` reads "Void Drift is **a arcade** racer indie game". | Trim Layerfall to ≤155. Fix the a/an logic in the description template in `src/pages/games/[slug].astro`. |
| O7 | Low | A legacy post has a doubled-separator, mislabelled title. | `/blog/starting-leekon-studio/` → "Devlog 001 — why we started Leekon — Leekon Studio Blog" (it lives in the blog, calls itself a devlog). | Retitle, e.g. "Why We Started Leekon Studio". |
| O8 | Low | `/work/` title is short and has no differentiator. | "Indie Unity Games by Leekon Studio" (34 chars). | e.g. "Indie Unity Games — Layerfall, Void Drift & More | Leekon". |
| O9 | Low | `/blog/category/business/` is `noindex, nofollow`. | Live robots meta on that URL; linked from `/blog/` and both other category pages. | `noindex` is reasonable for a one-post category, but use `noindex, follow` so link equity still flows to the post. |
| O10 | Info | `/devlog/game/studio/` has a single in-content inlink (`/devlog/`). | Crawl inlink table. | Fine if it stays a thin taxonomy page; otherwise link it from the two devlog posts. |

## Per-page table

| URL | Title len | Desc len | H1 | Words (main) | In-content inlinks |
|---|---|---|---|---|---|
| / | 51 | 160 | (sr-only prefix) We make games worth finishing. | 678 | 12 |
| /about/ | 61 | 154 | (sr-only prefix) Small team. Big worlds. | 245 | 9 |
| /services/ | 59 | 159 | Unity game development services | 607 | 7 |
| /work/ | 34 | 146 | Our indie games | 173 | 9 |
| /contact/ | 51 | 156 | Press start | 262 | 24 |
| /game-studio-pakistan/ | 57 | 153 | An indie game studio in Pakistan | 628 | 3 |
| /blog/ | 58 | 154 | Field notes | 428 | 10 |
| /blog/category/guides/ | 42 | 125 | Unity Game Dev Guides | 229 | 3 |
| /blog/category/studio/ | 54 | 119 | Inside an Indie Unity Game Studio | 170 | 3 |
| /blog/indie-game-studios-pakistan-2026/ | 57 | 145 | Indie Game Studios in Pakistan (2026)… | 1549 | 9 |
| /blog/indie-unity-game-studio-how-leekon-builds-games/ | 48 | 147 | Indie Unity Game Studio: How Leekon Builds Games | 1306 | 7 |
| /blog/mobile-game-development-cost/ | 56 | 156 | How much does it cost to make a mobile game in 2026? | 1612 | 4 |
| /blog/starting-leekon-studio/ | 55 | 117 | Devlog 001 — why we started Leekon | 475 | 4 |
| /blog/unity-game-design-patterns/ | 59 | 153 | Unity Game Design Patterns… | 2572 | 8 |
| /blog/unity-mobile-optimization-60-fps/ | 59 | 159 | Unity mobile optimization: 12 ways… | 1831 | 7 |
| /devlog/ | 59 | 156 | From idea to launch | 381 | 13 |
| /devlog/finding-the-fun/ | 57 | 127 | Grey boxes first: how we prototype | 409 | 7 |
| /devlog/layerfall-co-op-extraction-devlog/ | 51 | 157 | Layerfall devlog: designing a co-op dungeon extraction game | 1019 | 4 |
| /devlog/game/layerfall/ | 55 | 126 | Layerfall devlog | 150 | 2 |
| /devlog/game/studio/ | 57 | 123 | How we make games | 193 | 1 |
| /games/emberfall/ | 58 | 157 | Emberfall | 226 | 6 |
| /games/gridlock/ | 58 | 144 | Gridlock | 214 | 5 |
| /games/layerfall/ | 53 | 175 | Layerfall | 274 | 10 |
| /games/lumen/ | 55 | 148 | Lumen | 233 | 5 |
| /games/nova-post/ | 57 | 149 | Nova Post | 225 | 5 |
| /games/void-drift/ | 60 | 136 | Void Drift | 236 | 6 |

Word counts are for `<main>` with scripts/SVG removed, so they include card and UI text.
