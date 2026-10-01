# leekon.studio — Action Plan

From the audit of 2 October 2026 (SEO Health Score 69/100). Items are ordered by dependency, not just severity: later items assume earlier ones are done.

Each item gives the observation it rests on, how you'd know the fix failed, and a signal you can watch without re-running the audit.

---

## Status (2 October 2026)

Code-side fixes are implemented on branch `claude/claude-seo-setup-015a78`, built and checked in the browser. Not committed or deployed.

**Done**

| Plan item | What changed |
|---|---|
| 1 (part) | Homepage stats render their real values in the HTML; the count-up still animates. |
| 2 (part) | Founder (Mustafa Riaz, Founder & CEO) and founding year (2025) on `/about/` and in the Organization schema. Post bylines are still "Leekon Studio". |
| 4 | `/privacy/` page added, linked from the footer and beside the contact form. **Draft — review the wording before publishing.** |
| 6 (part) | `/services/` now shows a price on each work model and a budget table by game type; the cost FAQ gives figures. **Prices are taken from the cost blog post — confirm them.** Titles for `/contact/` and `/work/`; the two FAQs duplicated from the blog post removed from `/game-studio-pakistan/`. |
| 7 | In-body links added: home, `/services/`, `/contact/`, `/work/`, `/about/` and five posts. Post breadcrumbs now link to the category or game timeline. |
| 8 (part) | Fonts self-hosted (no Google Fonts request). All images carry `width`/`height`, including Markdown images. |
| 14 (part) | `ProfessionalService` `@id`; AboutPage and ContactPage; `embedUrl` removed; non-platform labels filtered from `gamePlatform`; duplicate keywords removed. |
| 15 (part) | `vercel.json`: security headers, one-week cache for videos and images, `X-Robots-Tag: noindex` for `/admin/`, `/sitemap.xml` redirect. `/admin/` removed from robots.txt so the noindex can be read. |
| 16 | Single-post devlog listings are `noindex` and out of the sitemap; `/games/layerfall/` gets a `lastmod`. |
| 17 | Topic words are visible inside the H1 on `/blog/`, `/devlog/`, `/contact/` and `/about/`, with no change to the look. |
| 18 (part) | Mobile menu button and footer links are now 44px tap targets. |
| Phase 4 | Footer and page heading order; Layerfall description length; "an arcade racer"; 404 link label; `noindex, follow`; `favicon.ico`; RSS self-link, language and build date; `security.txt`. |

**Left out on purpose**

- **Trailing-slash redirects** (`trailingSlash` in `vercel.json`): it would also redirect `/api/contact`, and the contact form can't be tested against Vercel locally. Canonical tags already cover the duplicates.
- **Content-Security-Policy:** needs testing against the CMS, analytics and the 3D scene before it can be enforced.
- **Responsive images (`srcset`, AVIF):** needs images moved into `astro:assets`, which changes where the CMS stores uploads.
- **Homepage hero heading and small text sizes:** both touch the hero layout, which was tuned to fit one screen.
- **Misspelled alternate names** (`Leakon`): the code comment says they are deliberate.

**Waiting on you**

- Items 1–3: whether the five non-Layerfall games and the stats are real (Nova Post is dated 2024, before the 2025 founding year); the off-site profiles (the GitHub profile still says Wah Cantt; the studio location is Islamabad).
- Item 5: Search Console and Bing verification.
- Item 6 (rest): `/game-studio-pakistan/` now has Islamabad in its title and H1; a street address would make it a full local page. `/services/` has a Layerfall case study (our own game); a client case study would be stronger once there is one.
- Items 9–13: listings, content merges and new articles.

---

## Decision needed first

**Are Void Drift, Emberfall, Lumen, Gridlock and Nova Post real projects, and is "250K+ players reached" a real figure?**

`src/data.ts` opens with "All titles/numbers below are placeholders: swap in your real games." The audit found no public trace of five of the six games, and the GitHub README describes the site as a freelance portfolio. Only you know the answer. Everything in Phase 1 depends on it:

- **If they are placeholders:** remove the five titles (or relabel them clearly as concepts), delete the stats, and build the site around Layerfall plus the real past projects on GitHub. A smaller, true site will outrank a larger one nothing corroborates.
- **If they are real:** publish store or itch links, screenshots and dates for each, and a source for the player figure.

---

## Phase 1 — Critical: make the site true and attributable (week 1)

### 1. Resolve the placeholder games and stats
- **Rests on:** search engines and AI systems cross-check on-site claims against off-site evidence. Here the off-site evidence (itch.io, GitHub) contradicts the site.
- **Where:** `src/data.ts` (games, `stats` at lines 314–319); copy that repeats the claims — "Six worlds and counting", "Everything we've shipped", the `/work/` description, "our released games Lumen and Gridlock" in the blog.
- **Also fix:** `src/pages/index.astro:127` renders `0` and counts up in JS, so crawlers read "0 Games built". Render the real value in the HTML and animate from it.
- **Failed if:** any page still shows "Released" on a game with no public link, or a number with no source.
- **Watch:** how AI assistants and search snippets describe "Leekon Studio".

### 2. Put named people on the site
- **Rests on:** no author, founder or team member is named anywhere; Trust was the lowest dimension for every persona on every page.
- **Do:** add founders and roles to `/about/` with the real origin story (the itch page already credits two people publicly); give posts Person authors; add `founder`, `foundingDate` and Person nodes to the schema (`src/seo.ts:29-63`, `:195`). Ready-to-paste JSON-LD is in `findings/schema.md` — fill the placeholders.
- **Depends on:** item 1 (the story has to match).
- **Failed if:** a post's byline and `author` are still the organisation.
- **Watch:** Search Console → Enhancements for the article markup.

### 3. Make the off-site profiles say the same thing
- **Rests on:** entity/brand scored 22/100. The three `sameAs` profiles don't name the studio and only one links back (nofollow).
- **Do:**
  - itch.io: set the display name to "Leekon Studio", add the site URL to the profile and the Layerfall page, tag Layerfall "Unity" and "Indie".
  - GitHub: set the Website field; align the README wording with the site.
  - Instagram: set the bio link.
  - Create LinkedIn company and YouTube pages named exactly "Leekon Studio"; add every profile to `SAME_AS` (`src/seo.ts:19-23`).
  - Use one location everywhere (the site says Islamabad, GitHub says Wah Cantt).
  - Remove the misspellings from `alternateName` (`src/seo.ts:13`).
- **Failed if:** searching "Leekon Studio" still returns only the fitness company and a GitHub profile after 6 weeks.
- **Watch:** the brand query in Search Console.

### 4. Add a privacy policy
- **Rests on:** the contact form collects names and emails with no policy anywhere on the site.
- **Do:** add `/privacy/`, link it from the footer and beside the form.

### 5. Verify Search Console and Bing Webmaster Tools
- **Rests on:** every number in this audit is lab or third-party. Without Search Console there is no way to see real rankings, indexing or links.
- **Do:** verify the domain, submit `sitemap-index.xml`. Status was not checkable from outside, so confirm whether this was done after the 1 Oct report.

---

## Phase 2 — High: point pages at searches they can win (weeks 2–3)

### 6. Retarget the pages that are aimed at the wrong results
- **Rests on:** for "Unity game development Pakistan" and "hire Unity developer Pakistan", 67–89% of results are job boards; for "indie games made in Unity", listicles and itch tag pages. No studio page ranks there.
- **Do:**
  - `/services/` → "Unity game development services" and "Unity game development company in Pakistan". Add what ranking competitors show: a price band (the cost post already gives "$3k–$10k, 2–4 weeks" for a prototype), one case study, named people.
  - `/` → owns "game studio in Pakistan" and "indie game studio Pakistan".
  - `/game-studio-pakistan/` → rebuild as a local page for "game studio Islamabad": title with "Islamabad", real address, replace the two definitional FAQs duplicated from the blog post with commercial ones.
  - `/work/` → "Leekon Studio games".
  - `/contact/` → retitle; add budget band, target date and non-client enquiry types.
  - "How Leekon builds games" post → refocus on process so it stops sharing the homepage's keyword.
- **Depends on:** items 1–2 (a case study and named people need to exist).
- **Failed if:** Search Console shows two of your URLs alternating for the same query.
- **Watch:** which URL Search Console reports per query.

### 7. Add the missing internal links
- **Rests on:** `/game-studio-pakistan/` has in-body links from 3 pages; `/services/` links out only to `/contact/`; posts don't link to their category.
- **Do:** the ten links in section 3 of the report; the full list of 24 with anchors is in `findings/cluster.md`. Make the breadcrumb category in `src/components/PostPage.astro` a link.
- **Failed if:** a crawl still shows fewer than 8 in-body links to `/game-studio-pakistan/`.

### 8. Fix mobile LCP
- **Rests on:** LAB mobile LCP is 3.3–3.9 s on all five pages tested; fonts block rendering on every page.
- **Do, in order:**
  1. Self-host the fonts as variable woff2, preload the hero face, cut to the weights in use (`BaseLayout.astro:122-127`).
  2. Start three.js from `requestIdleCallback` or after `load` (`GameWorld.astro:719`).
  3. Move images to `astro:assets` — this adds `width`/`height`, `srcset` and AVIF in one step, and fixes the 35 images without dimensions.
- **Failed if:** a mobile Lighthouse run still reports LCP above 2.5 s on `/services/`.
- **Watch:** Search Console → Core Web Vitals once there is enough traffic for field data. Lab numbers here are from single runs and can move by a few hundred ms.

### 9. Get listed where the results already are
- **Rests on:** confirmed followed referring domains: 0. Directory and list pages hold a third to nine-tenths of the Pakistan results.
- **Do:** Clutch, ensun, The Manifest, IndieDB, and outreach to the Pakistan "top studios" list authors (the 1 Oct report has the list). Do this after items 1–3 so the listing matches the site.
- **Watch:** Search Console → Links.

---

## Phase 3 — Medium: content and structure (month 2)

10. **Merge or expand the thin posts.** `starting-leekon-studio` (198 words) and `finding-the-fun` (227 words); 301 the merged one.
11. **Expand the game pages that survive item 1** to 300+ words with at least one real screenshot each; add `image` to their VideoGame schema.
12. **Add evidence to the guides.** Device names, measurements, project examples; cite Unity docs; source the rates and percentages in the cost post; set `updatedDate` when posts change.
13. **Publish the next pieces**, in this order: game development cost in Pakistan; game development companies in Islamabad; a "game development in Pakistan" pillar; Unity URP mobile settings; how to start a game studio in Pakistan. Rebuild the existing Pakistan studios post as a real list of 12–20 studios.
14. **Schema clean-up.** ProfessionalService `@id` and `provider`; AboutPage and ContactPage; drop the self-referencing `embedUrl`; fix "Game jam build" as a platform.
15. **`vercel.json` headers.** Security headers (CSP as Report-Only first), long cache for `/video/*` and `/games/*`, `X-Robots-Tag: noindex` for `/admin/*`, `trailingSlash: true`.
16. **Noindex single-post devlog listings** and add `lastmod` for static pages (`astro.config.mjs`).
17. **Readable H1s** on `/blog/`, `/contact/`, `/devlog/`; make the Home and About keyword phrase visible.
18. **Mobile usability.** Raise text under 12px; make the MENU toggle, footer links and "Get a quote" at least 44px tall; add a scroll cue to the card sliders; improve hero link contrast on desktop.

---

## Phase 4 — Low and optional (backlog)

- Footer heading order (`<h4>` after `<h2>`), and h1 → h3 jumps on `/services/` and `/work/`.
- Trim the Layerfall description to 155 chars; fix "a arcade racer"; relabel the 404 page's `/blog/` link; `noindex, follow` on the business category.
- `/sitemap.xml` redirect, `favicon.ico`, RSS `atom:link`, single-hop `http://www.` redirect.
- IndexNow key file.
- `security.txt`.
- Optional, benefit unproven: `llms.txt`, Markdown delivery, a `Content-Signal` line in robots.txt.

---

## Ongoing

- Monthly: Search Console → Performance, filtered to Pakistan, for the target queries; note which URL ranks for each.
- After Phase 1 ships, capture a baseline with `/seo drift baseline https://leekon.studio/` so later changes can be compared.
- Re-run this audit after Phase 2.
