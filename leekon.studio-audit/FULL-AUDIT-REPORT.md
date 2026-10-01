# leekon.studio — Full SEO Audit

**Date:** 2 October 2026 · **Scope:** all 26 sitemap URLs · **Business type:** agency/studio (Unity game studio offering client work) with a publisher-style blog and devlog
**Stack:** Astro 4 static site on Vercel

## SEO Health Score: 69 / 100

| Category | Weight | Score | Contribution |
|---|---|---|---|
| Technical SEO | 22% | 84 | 18.5 |
| Content Quality | 23% | 44 | 10.1 |
| On-Page SEO | 20% | 80 | 16.0 |
| Schema / Structured Data | 10% | 76 | 7.6 |
| Performance (CWV) | 10% | 72 | 7.2 |
| AI Search Readiness | 10% | 65 | 6.5 |
| Images | 5% | 68 | 3.4 |
| **Total** | | | **69.3** |

AI Search Readiness combines the GEO score (59) and the agent-readiness score (82) at 3:1. Sitemap (88) is reported under Technical. Search experience, content architecture and backlinks are not scored categories; their findings feed the action plan.

## The short version

The site is technically sound. Every page is crawlable, indexable, server-rendered, uniquely titled and correctly canonicalised, and the structured data is valid. Nothing on the site blocks indexing.

What holds it back is trust and fit, not code:

1. **The site makes claims nothing public supports.** Six games, two of them "released", and "250K+ players reached", all from a data file whose header says the values are placeholders.
2. **No person is named anywhere**, and the off-site profiles don't say "Leekon Studio".
3. **Several pages are aimed at searches where that kind of page doesn't rank.**
4. **No confirmed followed backlinks.**

## How this was measured, and what wasn't

- **Crawl:** every URL in the sitemap fetched live on 2 Oct 2026; findings cross-checked against the repo source.
- **Performance:** LAB data only — one local Lighthouse 13.5 run per page, simulated mobile throttling. No real-user (CrUX) data: no Google API key is configured and the keyless PageSpeed endpoint was rate-limited. INP cannot be measured in the lab; TBT is the proxy.
- **Search results:** observed through a web-search tool on a US index, one sample per query. Page-type mix is reliable; exact positions and Pakistani rankings are not.
- **Backlinks:** free sources only (Common Crawl, a verification crawler). This is a floor, not a profile. No DA/PA, referring-domain count or anchor data.
- **Not available:** Search Console, GA4, Bing Webmaster Tools, real AI-crawler IP behaviour on Vercel, Google's Rich Results Test, the Instagram profile (login wall).

---

## Top 5 issues

| # | Severity | Issue |
|---|---|---|
| 1 | Critical | Games and stats that appear to be template placeholders are published as fact (`src/data.ts:3`, `:314-319`). |
| 2 | Critical | No named person on the site or in schema; every author is the organisation. |
| 3 | Critical | The brand is not corroborated off-site: GitHub, itch.io and the site describe three different things. |
| 4 | High | `/services/`, `/work/` and `/game-studio-pakistan/` target queries where their page type doesn't appear on page 1. |
| 5 | High | Mobile LCP is 3.3–3.9 s on every page tested (LAB), mainly from render-blocking Google Fonts. |

## Top 5 quick wins

| # | Effort | Win |
|---|---|---|
| 1 | 10 min | Render the real stat values in HTML instead of `0` (`src/pages/index.astro:127`). Crawlers currently read "0 Games built · 0K+ Players reached". |
| 2 | 30 min | Add `https://leekon.studio` to the itch.io profile and Layerfall page, the GitHub "Website" field and the Instagram bio; rename the itch display name to "Leekon Studio". |
| 3 | 30 min | Add the ten missing internal links (list in section 3), starting with `/services/` → cost post and homepage body → `/game-studio-pakistan/`. |
| 4 | 30 min | Add a `headers` block to `vercel.json`: security headers, long cache for `/video/*` and `/games/*`, `X-Robots-Tag: noindex` for `/admin/*`. |
| 5 | 1 hr | Add `width`/`height` to all 35 `<img>` tags, or move them to `astro:assets`. |

---

## 1. Technical SEO — 84

**Clean:** 26/26 URLs return 200 with no redirect; self-referencing absolute canonicals; `index, follow` everywhere; real 404s with `noindex`; legacy blog URLs redirect in one hop; homepage content (about 770 words, H1, JSON-LD) is in the raw HTML, so the three.js canvas is decorative; `lang="en"`; sitemap matches the routes the source generates.

| Severity | Finding | Fix |
|---|---|---|
| Medium | Only HSTS is sent. No CSP, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy` or `Permissions-Policy`. | `headers` block in `vercel.json`; start CSP as Report-Only. |
| Medium | `/devlog/game/layerfall/` and `/devlog/game/studio/` hold one post each but are indexable and in the sitemap; single-post blog categories are already noindexed. | Apply the same `< 2 posts` rule in `src/pages/devlog/game/[game].astro` and `astro.config.mjs:50`. |
| Medium | 8 URLs have no `lastmod`; posts never set `updatedDate`, so `dateModified` always equals `datePublished`. | Add `updatedDate` on real revisions; add static pages to `indexDates` in `astro.config.mjs`. |
| Low | All 25 non-root URLs also load without the trailing slash (200, no redirect). `/about` canonicalises correctly; the rest share the layout but were not individually checked. | `trailingSlash: true` in `vercel.json`, `trailingSlash: 'always'` in `astro.config.mjs`. |
| Low | `/admin/` has a `noindex` tag but robots.txt disallows it, so Google can't see the tag. | `X-Robots-Tag: noindex` header for `/admin/*`. |
| Low | `http://www.leekon.studio/` takes two 308 hops. | Vercel dashboard domain settings. |
| Low | `/sitemap.xml` and `/favicon.ico` return 404. IndexNow not implemented. | Redirect `/sitemap.xml` → `/sitemap-index.xml`; add a `favicon.ico`; add an IndexNow key file. |
| Low | RSS lacks `atom:link rel="self"`, `language`, `lastBuildDate`. | `src/pages/rss.xml.ts`. |
| Low | Scroll-reveal hides sections at `opacity: 0` until scrolled. Hiding applies only under `.js`, so no-JS clients see everything and all text is in the DOM. | Low risk as built. Optionally reveal everything after a short timeout as a safety net. |

Details: `findings/technical.md`, `findings/sitemap.md`.

## 2. Content Quality — 44

E-E-A-T sub-scores: Experience 45 · Expertise 50 · Authoritativeness 15 · Trustworthiness 25.

**Working:** readable prose (Flesch 49–77); the statistics in the Pakistan post match their cited sources; no duplicate titles; game pages are not near-duplicates of each other; no AI-pattern hits from the bundled scorer.

| Severity | Finding | Evidence |
|---|---|---|
| Critical | **Placeholder games and stats presented as real.** | `src/data.ts:3` reads "All titles/numbers below are placeholders: swap in your real games." The homepage states "6 Games built", "3 In production", "250K+ Players reached". Lumen and Gridlock show "Released · 2025" with no store link. Five game pages render literal "Key art — coming soon / Screenshot 01" tiles. The studio's itch.io profile lists only Layerfall. **Only the owner knows whether these titles exist privately; this audit could not confirm any of them.** |
| Critical | **No named person.** | Every byline and `author` is "Leekon Studio". `/about/` is 245 words with no names, founding date or team size. The Layerfall itch page publicly credits two people. |
| High | Service copy implies a client track record with no evidence. | "We've been through the gauntlet before", "almost every client asks us", "based on our own quotes". No case study, testimonial or shipped client title. |
| High | No privacy policy or terms; the contact form collects names and emails. | Nothing in `src/` or `public/`. |
| High | Thin, overlapping studio content. | `starting-leekon-studio` (198 body words) and `finding-the-fun` (227) repeat sentences found on `/about/` and in the "How Leekon builds games" post. Both were flagged in the 1 Oct report and are unchanged. |
| High | All six game pages are 214–274 words; five have no images. | Also flagged on 1 Oct, unchanged. |
| Medium | The site and the itch page describe Layerfall differently, and the site says the team draws its own art while itch credits a purchased asset pack and discloses AI assistance. | |
| Medium | Location inconsistency: site says Islamabad, GitHub says Wah Cantt. No address or phone. | |
| Medium | Guides contain no first-hand data (devices, measurements, project examples); the cost post's rates and percentages are unsourced. | |
| Medium | `/contact/` shares about 85% of its content with `/services/` via the same FAQ block. | |

Per-page word counts and thresholds: `findings/content.md`.

## 3. On-Page SEO — 80

**Clean:** 26/26 unique titles (34–61 chars) and descriptions; one H1 per page; no broken or redirecting internal links; OG/Twitter tags everywhere.

| Severity | Finding | Fix |
|---|---|---|
| High | `/game-studio-pakistan/` gets in-body links from only 3 pages. The homepage links to it only from the footer. | Add contextual links from `/`, `/services/`, `/contact/`, `/work/`. |
| High | Keyword overlap: "indie Unity game studio" is the title keyword of `/`, `/about/`, one post and one category page; `/game-studio-pakistan/` and the Pakistan blog post target the singular and plural of one phrase and share two word-for-word FAQs. | Section 8. |
| Medium | H1s with no topic words: `/blog/` "Field notes", `/contact/` "Press start", `/devlog/` "From idea to launch". | Move the voice line to a sub-heading. |
| Medium | Home and About H1s carry their keyword only in screen-reader-only text. | Make the phrase visible. |
| Low | Heading order: footer `<h4>` after `<h2>` on all 26 pages; `/services/` and `/work/` jump h1 → h3. | `src/components/Footer.astro`. |
| Low | `/games/layerfall/` description is 175 chars; `/games/void-drift/` says "a arcade racer"; the 404 page labels its `/blog/` link "Devlog"; `/blog/category/business/` is `noindex, nofollow` (should be `noindex, follow`). | |

**Ten internal links to add first**

1. `/services/` → cost post ("how much a mobile game costs to make")
2. `/services/` → `/game-studio-pakistan/`
3. Homepage body → `/game-studio-pakistan/`
4. Every post → its category page (the breadcrumb category in `PostPage.astro` is a `<span>`)
5. Optimization post → design patterns post ("object pool pattern")
6. "How Leekon builds games" post → the game pages and devlog it names without linking
7. Cost post → `/game-studio-pakistan/`
8. `/devlog/finding-the-fun/` → `/services/`
9. `/work/` and `/about/` → `/services/`
10. `starting-leekon-studio` → anything beyond `/contact/`, or merge it

Details: `findings/onpage.md`, `findings/cluster.md` (24 links with anchors).

## 4. Schema — 76

**Clean on all 26 URLs:** every JSON-LD block parses; every `@id` resolves; 21 BreadcrumbLists end on the page's own URL; absolute URLs; ISO dates; no fake ratings or offers.

| Severity | Finding | Location |
|---|---|---|
| Medium | Organization has no `founder`, `foundingDate`, `contactPoint`; no Person entity exists on the site. | `src/seo.ts:29-63` |
| Medium | BlogPosting `author` is a bare Organization; most posts reuse `og-default.jpg`. | `src/seo.ts:192-195` |
| Medium | Five of six VideoGame nodes have no `image`; "released" games lack `datePublished` and a URL; Nova Post lists "Game jam build" as `gamePlatform`. | `src/data.ts` |
| Medium | ProfessionalService on `/services/` has no `@id`, duplicates Organization fields and uses `parentOrganization` rather than `provider`. | `src/pages/services.astro` |
| Medium | `sameAs` has three profiles (itch.io, GitHub, Instagram). | `src/seo.ts:19-23` |
| Low | `alternateName` includes the misspellings "Leakon" and "Leakon Studio"; VideoObject `embedUrl` points at the homepage itself; `/about/` and `/contact/` lack AboutPage/ContactPage. | `src/seo.ts:13`, `:152` |
| Info | FAQPage is present on 8 pages and is valid. Google retired FAQ rich results on 7 May 2026, so it earns no SERP feature. No change recommended. | |

Ready-to-paste JSON-LD (with placeholders for founder name, founding year, LinkedIn): `findings/schema.md`.

## 5. Performance — 72 (LAB only)

| Page (mobile unless noted) | Lighthouse | LCP | CLS | TBT | Transfer |
|---|---|---|---|---|---|
| / | 61 | 3.50 s | 0.001 | 1035 ms | 453 KB |
| / (desktop) | 92 | 1.29 s | 0.004 | 0 ms | 444 KB |
| /services/ | 91 | 3.33 s | 0 | 0 ms | 141 KB |
| /work/ | 85 | 3.89 s | 0 | 0 ms | 288 KB |
| /games/layerfall/ | 75 | 3.66 s | 0 | 0 ms | 763 KB |
| /blog/unity-game-design-patterns/ | 81 | 3.71 s | 0.021 | 0 ms | 205 KB |

Mobile LCP exceeds the 2.5 s "good" threshold on all five pages. CLS is good everywhere. Server response is 76–133 ms.

| Severity | Finding | Fix |
|---|---|---|
| High | Google Fonts is a render-blocking stylesheet on every page: 3 families, 100 KB. | Self-host variable woff2, preload the hero font, trim weights (`BaseLayout.astro:122-127`). |
| High | three.js costs about 1 s of main-thread blocking on mobile (homepage only; 132 KB transfer). | Start it from `requestIdleCallback` or after `load`; default to the lite scene on low-end phones (`GameWorld.astro:719`). |
| High | Layerfall hero is 187 KB with no responsive variants. | `astro:assets` with `srcset` and AVIF; preload the hero. |
| Medium | `public/` assets (videos, game images) are served with `max-age=0`. | Cache headers in `vercel.json`. |
| Medium | Videos are 3.7 MB and 4.5 MB on disk (about 140 KB fetched initially). | Re-encode; add WebM. |

Details: `findings/performance.md`.

## 6. Images — 68

- 35/35 `<img>` have descriptive alt text; raster art is WebP; largest file 187 KB.
- **High:** 35/35 lack `width`/`height`. **Medium:** 0/35 have `srcset`; five of six game pages contain no `<img>` at all, so they can't appear in image search and fall back to the default OG image.

Details: `findings/images.md`.

## 7. AI Search Readiness — 65 (GEO 59, agent readiness 82)

| Sub-score | |
|---|---|
| Crawler access | 93 |
| Structure | 70 |
| Citability | 62 |
| Entity / brand | 22 |

- **Access is fine:** 12 AI and search user agents all received identical 200 responses; content is server-rendered; `max-snippet:-1`. (User-agent test only — real crawler IPs on Vercel's firewall were not tested.)
- **Entity is the problem:** `github.com/leekonjk` presents as a personal student account describing the site as a freelance portfolio; the itch profile is named "leekonjk"; the Layerfall itch page credits a university final-year project and does not link to the site. No LinkedIn, YouTube or Wikidata entry. The brand query is dominated by an unrelated fitness-equipment company.
- **Citable passages exist** (the 240-studios paragraph, the indie-studio definition, the cost table) but the commercial pages are slogan copy with few quotable facts.
- **Agent readiness is good:** landmarks, skip link, labelled form with `autocomplete`, canvases hidden from the accessibility tree. The Lighthouse Agentic Browsing fraction was not measured (quota).
- **Optional, unproven benefit:** `llms.txt`, Markdown delivery, `Content-Signal`, WebMCP. The only established gaps are `security.txt` and footer heading order.

Details: `findings/geo.md`, `findings/agentic.md`.

## 8. Search experience and content architecture

What ranks for each target query versus the page pointed at it (US index, one sample):

| Query | Your page | What ranks | Verdict |
|---|---|---|---|
| Unity game development Pakistan | `/services/` | Job boards (67%) | Mismatch — drop as a page target |
| hire Unity developer Pakistan | `/services/`, `/contact/` | Job boards (89%) | Mismatch |
| indie games made in Unity | `/work/` | Listicles, itch.io tag pages | Mismatch — presence comes from itch tags |
| game studio in Pakistan / indie game studio Pakistan | `/game-studio-pakistan/` | Studio homepages, lists | Homepage is the better fit |
| game studio Islamabad | `/game-studio-pakistan/` | Homepages, lists, Facebook pages | Rebuild as a true local page |
| indie Unity game studio | `/` | Listicles, unity.com | Keep as a descriptor; get onto the lists |
| Unity game development services | `/services/` | Service pages (89%) | Aligned |
| mobile game development cost | cost post | Blog guides (100%) | Aligned, but thin next to competitors |
| unity mobile optimization / design patterns | the two guides | Tutorials | Aligned |

**Realistic targets.** Global head terms are out of reach at current authority. Pakistan-modified commercial queries and narrow Unity how-tos are winnable. Suggested next pieces, in order: game development cost in Pakistan; game development companies in Islamabad; a "game development in Pakistan" pillar; Unity URP mobile settings; how to start a game studio in Pakistan.

Details and the full top-10 with link plans: `findings/sxo.md`, `findings/cluster.md`.

## 9. Backlinks

- Not present in the Common Crawl web graph (Jan–Mar 2026 release) — expected for a new site.
- One confirmed referring source: the GitHub profile, `nofollow`.
- The itch.io profile does not link to the site. Instagram could not be verified.
- **Confirmed followed referring domains: 0.** The earlier internal estimate of 3–5 was not corroborated.

Details: `findings/backlinks.md`.

---

See `ACTION-PLAN.md` for the prioritised plan. Screenshots (desktop and mobile, 8 pages): `screenshots/`.
