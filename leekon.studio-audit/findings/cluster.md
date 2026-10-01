# Content Architecture and Topic Clusters: leekon.studio

**Audit date:** 2 October 2026 · **Scope:** planning only, no source files changed · **Status:** complete

**How this was measured (read first).**
- Internal links were read from the Astro source (`src/pages`, `src/components`, `src/content`) and cross-checked against the live HTML of 15 URLs.
- SERP overlap comes from 30 web searches run on 2 Oct 2026 through a US-based index, one run per keyword, 9 to 10 results each. These are **not** google.com.pk results and there is **no search-volume or keyword-difficulty data**. Overlap scores and priorities are directional. Confirm with Google Search Console (Country = Pakistan) once it has data.
- "Reach" ratings (winnable / stretch / out of reach) are judgements from who ranks today, given that the site has roughly 3 to 5 referring domains.
- Builds on `docs/seo-report-2026-10.md`. Its keyword map and topic list are kept; this document refines them where the SERP data disagrees.

---

## 1. Summary

| | |
|---|---|
| Existing structure | 26 indexable URLs. Four natural clusters exist, but only one (Studio and games) has a working hub. The Unity guides and Pakistan clusters have spokes without a real hub page. |
| Biggest structural gap | `/services/` is the commercial hub and receives links from every post, but links out to nothing except `/contact/`. Hub-to-spoke links are missing in every cluster. |
| Biggest cannibalisation risk | `/game-studio-pakistan/` and `/blog/indie-game-studios-pakistan-2026/` target the singular and plural of the same phrase and share two FAQ questions with FAQPage schema on both. |
| Second risk | "Indie Unity game studio" is the title keyword of four URLs (`/`, `/about/`, the "How Leekon builds games" post, `/blog/category/studio/`). |
| Orphans | No hard orphans. Three posts have **zero contextual inbound links** (design patterns, how Leekon builds games, starting Leekon) and five of six game pages are linked only from nav, footer and cards. |
| Where the site can win | Pakistan-modified commercial queries and narrow Unity how-to queries, where today's results are forum threads, small studio blogs and directories. |
| Out of reach for now | Global head terms: "unity game development services", "hire unity developers", "mobile game development cost", "unity design patterns", "unity mobile optimization", "unity object pooling", "indie unity game studio". |

---

## 2. Existing pages mapped into clusters

### Cluster A: Unity development services (commercial)

| Role | URL | Target today | Notes |
|---|---|---|---|
| Hub | `/services/` | Unity game development services (Pakistan) | Transactional. No outbound contextual links. |
| Spoke | `/blog/mobile-game-development-cost/` | mobile game development cost | Category "Business", the only post in it, so `/blog/category/business/` is `noindex, nofollow`. |
| Support | `/contact/` | conversion | |
| Process proof | `/devlog/finding-the-fun/` | prototyping process | 284 words. Receives the most contextual links on the site (5) and has no outbound links. |

### Cluster B: Unity engineering guides (informational)

| Role | URL | Target today | Notes |
|---|---|---|---|
| De facto hub | `/blog/category/guides/` | "Unity Game Dev Guides" | A bare card list. Posts do not link back to it (the breadcrumb category label is plain text). |
| Sub-pillar, performance | `/blog/unity-mobile-optimization-60-fps/` | unity mobile optimization, 60 fps android | 1,575 words. |
| Sub-pillar, architecture | `/blog/unity-game-design-patterns/` | unity design patterns | 2,148 words. Zero contextual inbound links. |

### Cluster C: Game development in Pakistan (local)

| Role | URL | Target today | Notes |
|---|---|---|---|
| Commercial hub | `/game-studio-pakistan/` | game studio in Pakistan, indie game studio Pakistan, game studio Islamabad | About 300 words plus duplicated service cards and FAQs. |
| Spoke | `/blog/indie-game-studios-pakistan-2026/` | indie game studios in Pakistan | Filed under "Guides" (titled "Unity Game Dev Guides"), which is a topical mismatch. |
| Informational pillar | missing | game development in Pakistan | No page exists. |

### Cluster D: Studio, games and devlog (brand)

| Role | URL | Notes |
|---|---|---|
| Hub, games | `/work/` | Links to all six game pages. |
| Hub, devlog | `/devlog/`, `/devlog/game/layerfall/`, `/devlog/game/studio/` | Each `/devlog/game/*` listing holds one entry and is indexable (blog categories with one post are noindexed, devlog listings are not). |
| Spokes | `/games/layerfall/`, `/games/void-drift/`, `/games/emberfall/`, `/games/lumen/`, `/games/gridlock/`, `/games/nova-post/` | Only Layerfall has real screenshots, a store link and a devlog. `src/data.ts` line 3 still says "All titles/numbers below are placeholders". Verify the five other games and the "250K+ players reached" stat are real before building links to them. |
| Spokes | `/devlog/layerfall-co-op-extraction-devlog/`, `/devlog/finding-the-fun/` | |
| Studio story | `/about/`, `/blog/indie-unity-game-studio-how-leekon-builds-games/`, `/blog/starting-leekon-studio/`, `/blog/category/studio/` | Three pages retell the same "find the fun, playable every week, cut scope" material. |

---

## 3. Internal links as they exist today

Legend: **C** contextual link in body copy · **R** "Related entries" card · **P** older/newer pager · **T** template only (header, footer, breadcrumb, author box, index card) · **-** no link.
Every page also carries the footer (all six games, `/work/`, `/services/`, `/about/`, `/game-studio-pakistan/`, `/contact/`, `/blog/`, `/devlog/`) and the header (`/work/`, `/services/`, `/about/`, `/blog/`, `/devlog/`, `/contact/`). Those are not repeated below.

Short names: SVC `/services/` · GSP `/game-studio-pakistan/` · PK `indie-game-studios-pakistan-2026` · HOW `indie-unity-game-studio-how-leekon-builds-games` · PAT `unity-game-design-patterns` · COST `mobile-game-development-cost` · OPT `unity-mobile-optimization-60-fps` · START `starting-leekon-studio` · FUN `/devlog/finding-the-fun/` · LFD `/devlog/layerfall-co-op-extraction-devlog/` · LF `/games/layerfall/`.

| From \ To | SVC | GSP | PK | HOW | PAT | COST | OPT | START | FUN | LFD | LF | /work/ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Home `/` | C | T | T (latest) | T (latest) | T (latest) | - | - | - | - | - | C (hero) | C |
| SVC | n/a | T | - | - | - | **-** | - | - | - | - | T | T |
| GSP | C | n/a | C | - | - | - | - | - | - | - | C | C |
| `/about/` | T | C | - | - | - | - | - | - | - | - | T | T |
| `/work/` | T | T | - | - | - | - | - | - | - | - | C (card) | n/a |
| PK | C | C x2 | n/a | R, P | R | C | R | - | C | - | C | T |
| HOW | C | T | R, P | n/a | R, P | - | C | R | C | - | C | C |
| PAT | C | C | R | R, P | n/a | P | C, R | - | C | - | T | T |
| COST | C | T | R | R | P | n/a | C, R, P | - | C | - | T | T |
| OPT | C | T | R | - | R | C, R, P | n/a | P | - | - | T | T |
| START | T | T | R | R | R | - | P | n/a | - | - | T | T |
| FUN | T | T | - | - | - | - | - | - | n/a | R | T | T |
| LFD | T | T | - | - | - | - | - | - | C, R | n/a | C | T |
| LF | T | T | - | - | - | - | - | - | - | C (rail) | n/a | C |
| `/blog/category/guides/` | T | T | card | - | card | - | card | - | - | - | T | T |
| `/blog/category/studio/` | T | T | - | card | - | - | - | card | - | - | T | T |

### Contextual inbound links per page

| Page | Contextual inbound | Other inbound | Verdict |
|---|---|---|---|
| `/services/` | Home, GSP, PK, HOW, PAT, COST, OPT | header, footer | Well linked in, nothing out |
| `/game-studio-pakistan/` | `/about/`, PK (x2), PAT | footer | Hub is under-linked. Not in header, not linked from the home body, `/services/`, HOW, COST, OPT |
| PK | GSP | 5 related cards, pager, home latest | One contextual link |
| HOW | **none** | 4 related cards, pager, home latest | Contextual orphan |
| PAT | **none** | 4 related cards, pager, home latest | Contextual orphan |
| COST | PK, OPT | 1 related card, pager | Not linked from its hub `/services/` |
| OPT | HOW, PAT, COST | 3 related cards | Best-linked post |
| START | **none** | 1 related card, 1 pager, studio category | Near-orphan, 251 words |
| FUN | PK, HOW, PAT, COST, LFD | devlog index | Over-linked for a 284-word page with no outbound links |
| LFD | **none from the blog** | LF rail, devlog index, 1 related | No blog post links to the flagship devlog |
| Void Drift, Emberfall, Lumen, Gridlock, Nova Post | **none** | footer, `/work/` cards, prev/next | HOW names four of them without linking |

### Structural findings

1. **`/services/` links out to nothing.** The hub never links to its only spoke (COST), to the Pakistan landing page, to `/work/` as proof, or to any guide. Its FAQ "What does a project usually cost?" gives no figure and no link to the cost post.
2. **The home page body does not link to `/game-studio-pakistan/`.** The prior report says it is linked "from the home page location line"; in `src/components/GameWorld.astro` line 20 that line is plain text. The live home page has exactly one link to the page, in the footer.
3. **Posts never link up to their category hub.** In `src/components/PostPage.astro` lines 59 to 63 the breadcrumb renders `Home / Blog / <category>` with the category as a `<span>`, and the category chip is static. `/blog/category/guides/` gets links only from `/blog/` and the other category pages.
4. **`/blog/category/business/` is `noindex, nofollow`.** It is linked from `/blog/` and both other category pages. `nofollow` also blocks the link it passes to the cost post. `noindex, follow` is the safer setting, and the page becomes indexable automatically once a second Business post exists.
5. **`/devlog/game/studio/` and `/devlog/game/layerfall/` are indexable with one entry each**, the same thinness the blog category rule guards against.
6. **Home "Field notes" shows only the latest three entries.** COST, OPT, START and both devlogs have no home link. Three posts share the date 2026-10-01, so their order is a tie.
7. **404 page mislabel:** `src/pages/404.astro` line 22 links `/blog/` with the anchor "Devlog".
8. **Related cards are tag-driven.** START (tags: studio, devlog, indie game studio) and COST (the only Business post) score poorly, so each gets one related card.

---

## 4. Keyword expansion and intent

Navigational terms (Leekon Studio, Layerfall, Leekon games) are excluded from clustering and belong to Cluster D.

### Seed 1: Unity game development (cost, hiring, outsourcing)

| Keyword | Intent | Maps to | Reach |
|---|---|---|---|
| unity game development services | Transactional | `/services/` | Out of reach (Innovecs, N-iX, Chetu, iLogos) |
| unity game development company | Transactional | `/services/` | Out of reach |
| unity game development company Pakistan | Transactional | `/services/` | Stretch. Page 1 is ensun, Clutch, The Manifest, Glassdoor. Listings matter more than content |
| outsource unity game development | Commercial | `/services/` (3 of 9 shared with "services") | Out of reach |
| game co-development studio | Transactional | `/services/` section | Out of reach (Juego, N-iX, Devoted) |
| hire unity developer Pakistan | Transactional, mixed with job seekers | `/services/` plus new piece 6 | Stretch. Page 1 is Upwork, Fiverr, LinkedIn, Glassdoor, Indeed |
| cost to hire a unity developer, unity developer hourly rate | Commercial | New piece 6 (Pakistan angle) | Global: out of reach. Pakistan long-tail: winnable |
| unity developer salary in Pakistan, game developer salary in Pakistan | Informational | Section inside piece 6 | Stretch. Glassdoor and SalaryExpert own it, with visibly inconsistent figures |
| mobile game development cost | Commercial | COST (existing) | Out of reach for page 1. Nine agency guides dated 2026 |
| how much does it cost to make a mobile game | Commercial | COST (6 of 9 shared: same page) | Out of reach |
| how long does it take to develop a mobile game | Informational | COST FAQ | Not searched |
| unity game development cost | Commercial | Separate page (0 shared with "mobile game development cost") | Stretch. Backlog |
| game development cost in Pakistan | Commercial | **New piece 1** | **Winnable.** Page 1 has two small studio blogs, a dev.to post, an app-cost page, a course-fee page |
| game development outsourcing Pakistan | Commercial | Piece 1 secondary | Winnable |
| game prototype cost, fixed-price game prototype | Commercial | Backlog | SERP is board games and Wikipedia: wrong intent. Needs "mobile game prototype cost" phrasing |

### Seed 2: Unity optimization and architecture for mobile

| Keyword | Intent | Maps to | Reach |
|---|---|---|---|
| unity mobile optimization | Informational | OPT (existing) | Stretch. unity.com x2, Unity Discussions x2, Medium, MDPI |
| unity 60 fps android low end devices | Informational | OPT (existing, already in the title) | **Winnable.** Page 1 is forum threads, itch.io posts, a Steam thread, Scribd |
| unity game locked at 30 fps android | Informational | OPT FAQ | Not searched |
| unity urp mobile settings low end | Informational, how-to | **New piece 4** | **Winnable.** Forum threads, one github.io blog, Unity docs, Scribd |
| unity reduce draw calls mobile | Informational, how-to | **New piece 7** | Winnable to stretch. Small blogs rank beside gamedeveloper.com |
| unity garbage collection spikes fix | Informational, how-to | **New piece 9** | Stretch. Forums plus gamedevbeginner and small blogs |
| unity texture compression android (ASTC) | Informational | Backlog | Not searched |
| unity thermal throttling, adaptive performance | Informational | Backlog | Not searched |
| unity design patterns | Informational | PAT (existing) | Out of reach for page 1 short term. Medium x2, LinkedIn, unity.com x2, gamedevbeginner, Habrador |
| unity singleton / observer / state machine / command pattern | Informational | PAT sections | Not searched |
| unity scriptableobject event channel architecture | Informational, explainer | **New piece 10** | Stretch. unity.com how-to plus GitHub repos and personal blogs |
| unity object pooling | Informational | Backlog | Out of reach. Unity Manual, Unity Learn, Scripting API |
| unity project architecture best practices | Informational | Backlog | Stretch to out of reach. unity.com x2, gamedeveloper.com |

### Seed 3: Game development in Pakistan

| Keyword | Intent | Maps to | Reach |
|---|---|---|---|
| game studio in Pakistan | Commercial | GSP | Stretch (6 to 12 months per the prior report). Lists plus studio home pages |
| game studio Islamabad, game development company in Islamabad | Commercial | GSP | Winnable with a Google Business Profile and listings |
| game development companies in Islamabad (plural) | Commercial, best-of | **New piece 2** | **Winnable.** A weak local site (webdevelopmentislamabad.pk) ranks with a "Top 10" list |
| unity game development company Pakistan | Transactional | `/services/` | Stretch |
| indie game studios in Pakistan | Informational / commercial list | PK (existing) | Winnable to stretch. itch.io profiles and small studio home pages rank |
| what is an indie game studio, is Minecraft indie | Informational | PK sections | Out of reach globally; harmless as FAQ |
| game development in Pakistan, scope of game development in Pakistan | Informational | **New piece 3 (pillar)** | Winnable to stretch. A dev.to "scope" post and a Scribd document rank beside Wikipedia and ensun |
| Pakistan game industry 2026, statistics | Informational | Section of piece 3 | Stretch. Tenjin, ProPakistani, Tribune, TechJuice, Wikipedia |
| how to start a game studio in Pakistan | Informational, how-to | **New piece 5** | Winnable to stretch. Wikipedia, Deconstructor of Fun, Nucamp, two small studio blogs |
| how to get paid from Steam / Google Play as a developer in Pakistan | Informational, how-to | **New piece 8** | Winnable but tiny demand. Every current result answers the buyer question (how to pay on Steam), none the developer question |
| game development courses in Pakistan | Commercial, local | Backlog | Stretch. Training institutes own page 1 |
| game jams in Pakistan | Informational | Backlog | Not searched |
| unity vs unreal for indie developers in Pakistan | Informational | Backlog | The global term is out of reach and the Pakistan modifier has no visible demand |

---

## 5. SERP overlap (shared URLs in the top 9 to 10)

Thresholds: 7 to 10 same page · 4 to 6 same cluster · 2 to 3 interlink · 0 to 1 separate.

### Seed 1

| Pair | Shared | Decision |
|---|---|---|
| mobile game development cost / how much does it cost to make a mobile game | **6 of 9** (Kevuru, RetroStyle, TekRevol, Trango, iLogos, 8ration) | Same page. Already true (COST) |
| mobile game development cost / unity game development cost | 0 | Separate pages |
| unity game development cost / cost to hire a unity developer | 0 | Separate pages |
| cost to hire a unity developer / hire unity developer pakistan | 0 URLs (Upwork and Fiverr domains in both) | Separate SERPs. One Pakistan-angled page can serve both because the Pakistan query has no editorial competitor |
| outsource unity game development / unity game development services | 3 of 9 (Innovecs, RetroStyle, Brave Zebra service pages) | Interlink. `/services/` covers both. No separate landing page |
| unity game development services / game co-development studio unity | 1 (iLogos) | Separate. Co-development stays a section on `/services/` |
| mobile game development cost / unity game development services | 0 URLs, but RetroStyle, iLogos and Innovecs each rank a service page for one and a blog post for the other | Confirms the split: service page plus cost article is the winning pattern |
| game development cost in Pakistan / mobile game development cost | 0 | Separate pages |
| game development cost in Pakistan / how to start a game studio in Pakistan | 2 (phantomcave outsourcing guide, dev.to "scope") | Interlink |
| game prototype cost / anything | 0 (wrong-intent SERP) | Do not target as phrased |

### Seed 2

| Pair | Shared | Decision |
|---|---|---|
| unity mobile optimization / unity 60 fps android low end | 0 | Different SERPs, but the long-tail SERP has no dedicated article. Keep on OPT |
| unity mobile optimization / unity reduce draw calls mobile | 0 | Separate spoke |
| unity mobile optimization / unity urp mobile settings low end | 0 | Separate spoke |
| unity 60 fps android low end / unity urp mobile settings low end | 1 (Scribd) | Separate |
| unity mobile optimization / unity garbage collection spikes fix | 0 | Separate spoke |
| unity design patterns / unity scriptableobject event channel architecture | 0 | Separate spoke |
| unity design patterns / unity object pooling | 0 | Separate spoke |
| unity design patterns / unity project architecture best practices | 0 URLs (gamedevbeginner domain in both) | Separate |
| unity object pooling / unity garbage collection spikes fix | 0 | Separate |

Every Unity sub-topic checked has its own SERP. OPT and PAT each cover many sub-topics in one section apiece, which is correct for pillar-style pages, and each section can grow into a dedicated spoke without cannibalising the pillar.

### Seed 3

| Pair | Shared | Decision |
|---|---|---|
| game studio in Pakistan / indie game studios in Pakistan | **3 of 9** (Medium Top 10, Techouse Top 10, Game Tech Studio) | Borderline. Two pages are acceptable only if their intent differs clearly. See section 6.1 |
| game studio in Pakistan / game development companies in Islamabad | 3 (Medium, Mustakbil, Ah Game Studio) | Interlink. Landing page for the singular, list post for the plural |
| unity game development company Pakistan / game development companies in Islamabad | 3 (Medium, ensun, Ah Game Studio) | Interlink |
| game development in Pakistan / unity game development company Pakistan | 3 (ensun, Medium, Glassdoor) | Interlink |
| game development in Pakistan / game studio in Pakistan | 1 (Medium) | Separate. The pillar does not compete with GSP |
| game development in Pakistan / indie game studios in Pakistan | 1 (Medium) | Separate. The pillar does not compete with PK |
| game development in Pakistan / how to start a game studio in Pakistan | 2 (Wikipedia, dev.to "scope") | Interlink. Separate posts |
| game development in Pakistan / Pakistan game industry 2026 | 1 (Wikipedia) | Separate SERPs, but one pillar should hold the statistics until the site can support a standalone stats page |
| indie game studios in Pakistan / how to start a game studio in Pakistan | 1 (itch.io profile) | Separate posts |
| indie game studios in Pakistan / game development companies in Islamabad | 1 (Medium) | Separate posts |
| game developer salary in Pakistan / unity developer salary in Pakistan | 0 URLs, same two domains (Glassdoor, SalaryExpert) | One section, one page |
| salary, courses, Steam payments / everything else | 0 to 1 | Separate |

**Pattern worth acting on:** the Medium "Top 10 Game Development Companies in Pakistan" article appears in 6 of the 9 Pakistan SERPs, ensun in 3, Ah Game Studio's home page in 3. Getting listed on those (already in the prior plan) is worth more than any single new article.

---

## 6. Cannibalisation findings

### 6.1 `/game-studio-pakistan/` vs `/blog/indie-game-studios-pakistan-2026/` (High)

Evidence:
- Landing page title "Indie Game Studio in Pakistan — Unity Developers | Leekon", H1 "An indie game studio in Pakistan".
- Post `focusKeyword: indie game studios in Pakistan`, SEO title "Indie Game Studios in Pakistan (2026): Who's Making Games".
- That is the singular and plural of one phrase. The prior keyword map assigns "indie game studio Pakistan" to the landing page.
- Two FAQ questions are near-verbatim on both pages, each with FAQPage schema: "What is considered an indie game studio?" and "How many game studios are there in Pakistan in 2026?".
- The post links to the landing page twice with the anchors "Leekon Studio" and "indie game studio in Pakistan". The second anchor is the post's own target phrase.
- SERP check: the two queries share 3 of 9 results. The "indie game studios" SERP is lists and studio profiles; the "game studio in Pakistan" SERP is lists plus company home pages.

Recommendation (keep both, separate the intent):
1. Landing page owns **"game studio in Pakistan"**, **"game studio Islamabad"** and **"game development company in Islamabad"**. Suggested title: "Game Studio in Islamabad, Pakistan — Unity Game Development | Leekon". Suggested H1: "A game studio in Islamabad, Pakistan". Keep "indie" in the body copy.
2. The post owns **"indie game studios in Pakistan"** (plural, list intent) and the definitional questions.
3. Remove the two duplicated informational FAQs from the landing page. Replace with commercial ones: rates and pricing model, team size, time zone overlap, contracts and payment, how to visit or meet in Islamabad.
4. In the post, change the closing anchor from "indie game studio in Pakistan" to "our game studio in Islamabad". Keep the landing page's link to the post with the anchor "indie game studios in Pakistan in 2026".
5. Move the post out of "Guides". Filing it under "Business" makes that category two posts and therefore indexable; a "Pakistan" category becomes worthwhile at three or more posts.

### 6.2 `/services/` vs `/blog/mobile-game-development-cost/` (Low for keywords, High for linking)

- The two target queries share no results, and competitors rank a service page and a cost article side by side. No keyword cannibalisation.
- The actual problems: the hub does not link to the spoke; the services FAQ "What does a project usually cost?" answers without a number or a link; the post's "How we price projects at Leekon" repeats the three work models from `/services/` (acceptable, but it should link with a descriptive anchor rather than only "co-development crew").
- Future risk: three cost pages are planned or implied (project budget by game type, cost in Pakistan, cost to hire a Unity developer). SERP data supports three pages, but only if each keeps a hard boundary. COST: budget by game type. Piece 1: what budgets buy when the team is in Pakistan. Piece 6: the price of people (hourly rates, salaries, freelancer vs studio). The "Who builds it (and where)" paragraph in COST should shrink to a summary that links to pieces 1 and 6 once they exist.

### 6.3 `/services/` vs `/game-studio-pakistan/` (Medium)

- Both carry "Unity game development ... Pakistan": the services title is "Unity Game Development Services in Pakistan", the landing page has the H2 "Unity game development from Pakistan" followed by the same four service cards with identical copy from `src/data.ts`. The home page renders the same four cards a third time.
- The landing page FAQ "Can I hire a Unity developer in Islamabad for my game?" targets a `/services/` query.
- Recommendation: `/services/` owns "Unity game development services / company (Pakistan)" and "hire Unity developers". On the landing page replace the four cards with one paragraph and a link, and point the "hire a Unity developer" FAQ answer at `/services/`.

### 6.4 "Indie Unity game studio" on four URLs (Medium)

| URL | Title |
|---|---|
| `/` | Leekon Studio — Indie Unity Game Studio in Pakistan |
| `/about/` | About Leekon — Indie Unity Game Studio in Islamabad, Pakistan |
| `/blog/indie-unity-game-studio-how-leekon-builds-games/` | Indie Unity Game Studio: How Leekon Builds Games (`focusKeyword: indie unity game studio`) |
| `/blog/category/studio/` | Inside an Indie Unity Game Studio |

The keyword map assigns this phrase to `/`. The global term is out of reach anyway (unity.com, TheGamer, N-iX), so the cost today is confusion over which URL represents the brand rather than lost traffic. Recommendation: keep it on `/` and `/about/`; retarget the post to its real subject ("how an indie game studio builds games: prototype to release", focus keyword "indie game development process"); retitle the category "Studio notes from Leekon".

### 6.5 The studio story told three times (Medium, thin content)

`/blog/starting-leekon-studio/` (251 words, titled "Devlog 001" but filed in the blog), the "How Leekon builds games" post and `/about/` all list the same three or four principles. `/devlog/finding-the-fun/` (284 words) is a fourth retelling of the first principle. Recommendation: merge START into the "How Leekon builds games" post or `/about/` with a 301 (the prior report suggested the same), and expand FUN into a full prototyping piece since it already holds five contextual links.

### 6.6 Object pooling in two posts (Low)

OPT section 10 and PAT section 4 both teach `ObjectPool<T>` with code. PAT links to OPT; OPT does not link back. No ranking conflict today ("unity object pooling" has its own SERP owned by Unity documentation). If a pooling spoke is ever written, both sections should shrink and link to it.

### 6.7 Primary keyword uniqueness after the fixes

| Page | Primary keyword |
|---|---|
| `/` | indie Unity game studio (brand) |
| `/services/` | Unity game development services Pakistan |
| `/game-studio-pakistan/` | game studio in Pakistan / Islamabad |
| PK | indie game studios in Pakistan |
| COST | mobile game development cost |
| OPT | unity mobile optimization (60 fps on low-end Android) |
| PAT | unity design patterns |
| HOW | indie game development process |

No two pages share a primary keyword once 6.1 and 6.4 are applied.

---

## 7. Target hub-and-spoke architecture

```
                       /  (brand: indie Unity game studio)
        ┌──────────────┬───────────────┬────────────────┐
   HUB A               HUB B                HUB C              HUB D
   /services/          /blog/category/      /game-studio-      /work/ + /devlog/
   (transactional)     guides/ (index)      pakistan/ (comm.)  (brand)
        │               ├ OPT pillar         + NEW pillar           │
        │               │   (performance)    "Game development      ├ 6 game pages
   ├ COST (exists)      │   ├ #4 URP         in Pakistan" (#3)      ├ Layerfall devlogs
   ├ #1 cost in PK      │   ├ #7 draw calls       │                 └ studio story
   ├ #6 hire cost PK    │   └ #9 GC spikes   ├ PK list (exists)       (/about/, HOW)
   └ FUN, expanded      └ PAT pillar         ├ #2 Islamabad list
     (prototyping)          (architecture)   ├ #5 start a studio
                            └ #10 SO events  └ #8 getting paid
```

Bridges between hubs: piece 1 links A and C. OPT and PAT link to `/services/` (already true). The Pakistan pillar links to `/services/` once.

Notes against the cluster specification (pillar 2,500 to 4,000 words, spokes 1,200 to 1,800, 2 to 5 clusters of 2 to 4 posts):
- OPT (1,575 words) and PAT (2,148) are below pillar length. Expand OPT when its first spoke ships, adding a short summary and link per spoke.
- Hub A's pillar is a transactional landing page, so the word-count rule does not apply; it needs links and proof, not length.
- Cluster sizes after the ten pieces: A has 4 spokes, B has 2 sub-pillars with 3 and 1 spokes, C has 4 spokes plus a pillar. B's architecture side stays below the 2-post minimum until a second architecture spoke is written (state machines or project structure are the next candidates).

---

## 8. Next 10 pieces, in priority order

Priority weighs how weak today's results are, commercial value, and whether the piece supports a hub that already exists. No volume data was available.

| # | Working title | Target keyword | Intent | Page type / template | Hub | Reach |
|---|---|---|---|---|---|---|
| 1 | Game development cost in Pakistan (2026): rates, budgets and what each buys | game development cost in Pakistan | Commercial | Blog, Business / explainer | A and C | Winnable |
| 2 | Game development companies in Islamabad (2026) | game development companies in Islamabad | Commercial | Blog / best-of list | C | Winnable |
| 3 | Game development in Pakistan: the 2026 guide (industry size, scope, studios, careers) | game development in Pakistan | Informational | Blog pillar, 2,500+ words / ultimate-guide | C (pillar) | Winnable to stretch |
| 4 | Unity URP settings for low-end Android: a tested mobile profile | unity urp mobile settings | Informational | Blog, Guides / how-to | B (OPT) | Winnable |
| 5 | How to start a game studio in Pakistan | how to start a game studio in Pakistan | Informational | Blog / how-to | C | Winnable to stretch |
| 6 | What it costs to hire a Unity developer in Pakistan (hourly rates, salaries, freelancer vs studio) | hire unity developer Pakistan cost | Commercial | Blog, Business / comparison | A | Winnable (long-tail) |
| 7 | How to reduce draw calls in Unity on mobile | unity reduce draw calls mobile | Informational | Blog, Guides / how-to | B (OPT) | Winnable to stretch |
| 8 | Getting paid as a game developer in Pakistan: Steam, Google Play and itch.io payouts | steam developer payout Pakistan | Informational | Blog / how-to | C | Winnable, small demand |
| 9 | Fixing garbage-collection spikes in Unity: a zero-allocation checklist | unity garbage collection spikes | Informational | Blog, Guides / how-to | B (OPT) | Stretch |
| 10 | ScriptableObject event channels in Unity: decoupling without singletons | unity scriptableobject event channel | Informational | Blog, Guides / explainer | B (PAT) | Stretch |

Relationship to the prior plan's topic list: pieces 3, 5, 6 and 8 are the prior plan's topics, re-scoped by SERP evidence. "Salaries" moves out of the industry guide into piece 6 so one page owns it. "Unity vs Unreal for indie developers in Pakistan" and "Game development courses and universities in Pakistan" drop to the backlog (the first has no reachable SERP, the second is owned by training institutes but stays worthwhile as a backlink asset for the COMSATS relationship). Layerfall devlogs continue separately under Hub D. New from this analysis: pieces 1, 2, 4, 7, 9, 10.

### Required internal links per piece

Suggested URLs are placeholders. Each new piece gets at least three inbound links.

**1. `/blog/game-development-cost-pakistan/`**
- Out: `/services/` "Unity game development services" · `/game-studio-pakistan/` "game studio in Islamabad" · COST "mobile game development cost by game type" · piece 6 "cost to hire a Unity developer in Pakistan" (when live) · `/contact/` "get a budget band for your game".
- In: `/services/` FAQ on cost, "what game development costs in Pakistan" · COST section "Who builds it (and where)", "game development cost in Pakistan" · `/game-studio-pakistan/` new pricing FAQ, "typical budgets for a Pakistani studio" · piece 3.

**2. `/blog/game-development-companies-islamabad/`**
- Out: `/game-studio-pakistan/` "Leekon Studio, a game studio in Islamabad" · PK "indie game studios in Pakistan" · piece 3 "game development in Pakistan" · `/services/` once.
- In: `/game-studio-pakistan/` "other game development companies in Islamabad" · PK, in the studio list section · piece 3 · `/about/`.
- Editorial caution: describe other studios only from their own published material, and say plainly that the list is written by one of the studios on it, as the PK post already does.

**3. `/blog/game-development-in-pakistan/` (pillar)**
- Out (mandatory, to every spoke): PK "indie game studios in Pakistan" · piece 2 "game development companies in Islamabad" · piece 5 "how to start a game studio in Pakistan" · piece 8 "getting paid as a game developer in Pakistan" · piece 1 "game development cost in Pakistan" · `/game-studio-pakistan/` "our game studio in Pakistan".
- In: `/game-studio-pakistan/` "game development in Pakistan: the 2026 guide" · PK section "How big is Pakistan's game industry in 2026?", "the full guide to game development in Pakistan" · every Cluster C spoke · `/about/`.
- The statistics section should absorb and extend the numbers now in PK; PK keeps a two-line summary and links here.

**4. `/blog/unity-urp-mobile-settings/`**
- Out: OPT "Unity mobile optimization checklist" · piece 7 "reduce draw calls" · piece 9 "garbage-collection spikes" · `/services/` "LiveOps and porting".
- In: OPT section 3 "Tune URP for mobile", "URP settings for low-end Android" · PAT (object pool section) optional · HOW step 4 "build for every screen" · `/blog/category/guides/`.

**5. `/blog/start-game-studio-pakistan/`**
- Out: piece 3 (pillar) · piece 8 "getting paid from Steam and Google Play in Pakistan" · PK · FUN "prototype with grey boxes first" · COST "how much a mobile game costs to make" · `/game-studio-pakistan/`.
- In: PK section "How to start an indie game studio in Pakistan", which should shrink to three lines plus the link "how to start a game studio in Pakistan" · piece 3 · piece 8 · START or its merged replacement.

**6. `/blog/hire-unity-developer-pakistan-cost/`**
- Out: `/services/` "hire our Unity team" · piece 1 "game development cost in Pakistan" · COST · `/game-studio-pakistan/` · `/contact/`.
- In: `/services/` work-models section, "what a Unity developer costs in Pakistan" · `/game-studio-pakistan/` FAQ "Can I hire a Unity developer in Islamabad" · piece 1 · COST.

**7. `/blog/unity-reduce-draw-calls-mobile/`**
- Out: OPT · piece 4 "URP settings for mobile" · piece 9 · `/services/` once.
- In: OPT section 4 "Cut draw calls and SetPass calls", "how to reduce draw calls on mobile" · piece 4 · piece 9 · `/blog/category/guides/`.

**8. `/blog/game-developer-payments-pakistan/`**
- Out: piece 3 (pillar) · piece 5 · PK · `/games/layerfall/` as the worked example.
- In: piece 5 · piece 3 · PK step 4 "Plan the money" · LFD optional.
- Accuracy caution: payout, banking and tax details must come from official sources (Steamworks documentation, Google Play Console help, State Bank of Pakistan, FBR, PSEB) and the studio's own experience. None of those facts were researched here.

**9. `/blog/unity-garbage-collection-spikes/`**
- Out: OPT · PAT "object pool pattern" · piece 4 · piece 7.
- In: OPT section 9 "Stop allocating garbage every frame", "fixing GC spikes in Unity" · PAT section 4 · piece 7 · `/blog/category/guides/`.

**10. `/blog/unity-scriptableobject-event-channels/`**
- Out: PAT "Unity design patterns" · OPT once · `/services/` once.
- In: PAT section 7 "ScriptableObject event channels", "a full guide to ScriptableObject event channels" · PAT section 2 (Observer) · piece 9 optional · `/blog/category/guides/`.

### Backlog (not in the first ten)

| Topic | Why it waits |
|---|---|
| Unity game development cost | Separate SERP confirmed, but nine agency guides hold it. Revisit after piece 1 and 6 earn links |
| How to outsource Unity game development (brief template, red flags) | Shares results with `/services/`; write only as a clearly informational checklist |
| Mobile game prototype cost / expanding FUN into "how to prototype a game" | Reword the keyword; FUN already has the link equity |
| Pakistan game industry statistics 2026 (standalone, citable) | Good link bait for press. Wait until the pillar ranks |
| Game development courses and universities in Pakistan | Institutes own page 1. Useful for the COMSATS link |
| Game jams in Pakistan | Not searched. Likely low competition and community links |
| Unity object pooling; Unity project structure; Unity state machines | Dominated by Unity's own documentation or strong tutorial sites |
| Unity vs Unreal for indie developers in Pakistan | No reachable SERP |

---

## 9. Internal-link matrix for existing pages: links to add

Ordered by impact. Anchors are suggestions; vary them so no single anchor exceeds roughly 40% of links to a page.

| # | From | To | Type | Suggested anchor | Where |
|---|---|---|---|---|---|
| 1 | `/services/` | COST | Mandatory (hub to spoke) | "how much a mobile game costs to make" | FAQ "What does a project usually cost?" (`src/data.ts` faqs) and the closing CTA |
| 2 | `/services/` | `/game-studio-pakistan/` | Mandatory (hub to hub) | "our game studio in Islamabad, Pakistan" | Lead paragraph or a short "who we are" line |
| 3 | Home `/` | `/game-studio-pakistan/` | Mandatory | "indie Unity game studio in Pakistan" | The hero eyebrow (`GameWorld.astro` line 20) or the studio teaser paragraph |
| 4 | `/services/` | `/work/` | Recommended | "games we have built in Unity" | After the service list |
| 5 | `/services/` | OPT | Recommended | "our Unity mobile optimization checklist" | "LiveOps & Porting" card or FAQ |
| 6 | COST | `/game-studio-pakistan/` | Recommended | "a game studio in Pakistan" | "Who builds it (and where)" paragraph |
| 7 | OPT | PAT | Recommended (sibling) | "object pool pattern" | Section 10 "Pool what you spawn" |
| 8 | OPT | `/game-studio-pakistan/` | Optional | "low-end Android phones common in Pakistan and South Asia" | Introduction |
| 9 | HOW | PK | Recommended | "indie game studios in Pakistan" | "What 'indie Unity game studio' means to us" |
| 10 | HOW | `/game-studio-pakistan/` | Recommended | "game studio in Islamabad" | Opening paragraph |
| 11 | HOW | PAT | Recommended | "the design patterns we use in Unity" | Step 2 or step 3 |
| 12 | HOW | `/games/void-drift/`, `/games/emberfall/`, `/games/lumen/`, `/games/gridlock/` | Recommended | the game names | "What we're making right now" (only if those games are real) |
| 13 | HOW | LFD | Recommended | "the Layerfall devlog" | Same section |
| 14 | PAT | HOW or `/about/` | Optional | "how we build games at Leekon" | "How to pick, in practice" |
| 15 | PK | LFD | Optional | "Layerfall devlog" | The Leekon entry in the studio list |
| 16 | START | HOW, FUN, `/about/`, `/services/` | Mandatory if kept | "how Leekon builds games", "grey boxes first" | "How we work" list. Better: merge and 301 |
| 17 | FUN | `/services/` | Recommended | "fixed-price prototype" | Closing paragraph |
| 18 | FUN | HOW, COST | Recommended | "how we build games", "what a prototype costs" | Closing paragraph |
| 19 | LFD | OPT | Optional | "keeping performance steady" | Low-poly paragraph |
| 20 | `/games/layerfall/` | `/services/` | Optional | "need a co-op game built in Unity?" | CTA block |
| 21 | `/work/` | `/services/` | Recommended | "Unity co-development and porting" | Existing co-development CTA copy (currently links only to `/contact/`) |
| 22 | `/about/` | `/services/`, `/work/`, HOW | Recommended | "client and co-dev productions", "our own titles", "how we build games" | "Who we are" paragraphs |
| 23 | Every post (template) | its category page | Mandatory (spoke to hub) | category name | Make the breadcrumb category and chip a link in `PostPage.astro` |
| 24 | `/blog/category/guides/` | `/services/` | Optional | "Unity game development services" | Intro paragraph (the page has no body copy beyond the description) |

Template-level items: 3, 23, the Business category `nofollow`, and the 404 anchor fix.

After items 1 to 23, every existing post has at least three inbound links including at least one contextual link, and every hub links to each of its spokes.

---

## 10. Validation checklist

| Check | Result |
|---|---|
| No two pages share a primary keyword | Fails today (6.1, 6.4). Passes after the recommended retargeting |
| Every spoke has 3+ incoming internal links planned | Pass for the ten new pieces. Existing: START fails until merged or item 16 is done |
| Every spoke links to its pillar | Planned for all new pieces. Existing: COST to `/services/` yes; PK to GSP yes; OPT and PAT to the Guides hub no (item 23) |
| Pillar links to every spoke | Fails today for `/services/` (item 1). Planned for piece 3 |
| No orphan pages | No hard orphans. Three contextual orphans (HOW, PAT, START) plus five game pages |
| Template matches intent | Pass |
| Word counts within specification | OPT and PAT are below pillar length; spokes planned at 1,200 to 1,800 |
| Cluster size within constraints | A: 4 spokes. C: 5 spokes plus pillar (one over the 2 to 4 guideline; acceptable because PK already exists). B architecture side: 1 spoke, below minimum |
| SERP overlap supports groupings | Partly. Spokes within a cluster show 0 to 3 shared URLs, below the 4+ the methodology asks for. Groupings rest on shared topic and intent, with SERP data used to confirm that keywords need **separate pages**. State this limitation when acting on the plan |

---

## 11. Structured findings (for `audit-data.json`, category "Content Architecture")

```json
{
  "category": "Content Architecture",
  "generated": "2026-10-02",
  "method": {
    "serp_source": "web search, US-based index, single run per keyword, 9-10 results",
    "searches": 30,
    "volume_data": false,
    "confidence": "directional"
  },
  "clusters": [
    {
      "id": "A", "name": "Unity development services", "hub": "/services/", "hub_intent": "transactional",
      "existing_spokes": ["/blog/mobile-game-development-cost/", "/devlog/finding-the-fun/"],
      "planned_spokes": ["game development cost in Pakistan", "hire unity developer Pakistan cost"]
    },
    {
      "id": "B", "name": "Unity engineering guides", "hub": "/blog/category/guides/", "hub_intent": "informational",
      "sub_pillars": ["/blog/unity-mobile-optimization-60-fps/", "/blog/unity-game-design-patterns/"],
      "planned_spokes": ["unity urp mobile settings", "unity reduce draw calls mobile", "unity garbage collection spikes", "unity scriptableobject event channel"]
    },
    {
      "id": "C", "name": "Game development in Pakistan", "hub": "/game-studio-pakistan/", "hub_intent": "commercial",
      "planned_pillar": "game development in Pakistan",
      "existing_spokes": ["/blog/indie-game-studios-pakistan-2026/"],
      "planned_spokes": ["game development companies in Islamabad", "how to start a game studio in Pakistan", "steam developer payout Pakistan"]
    },
    {
      "id": "D", "name": "Studio, games and devlog", "hub": "/work/", "hub_intent": "navigational",
      "existing_spokes": ["/games/layerfall/", "/games/void-drift/", "/games/emberfall/", "/games/lumen/", "/games/gridlock/", "/games/nova-post/", "/devlog/layerfall-co-op-extraction-devlog/", "/about/", "/blog/indie-unity-game-studio-how-leekon-builds-games/", "/blog/starting-leekon-studio/"]
    }
  ],
  "serp_overlap": [
    {"a": "mobile game development cost", "b": "how much does it cost to make a mobile game", "shared": 6, "decision": "same page"},
    {"a": "mobile game development cost", "b": "unity game development cost", "shared": 0, "decision": "separate"},
    {"a": "unity game development cost", "b": "cost to hire a unity developer", "shared": 0, "decision": "separate"},
    {"a": "cost to hire a unity developer", "b": "hire unity developer pakistan", "shared": 0, "decision": "separate SERPs, one Pakistan page"},
    {"a": "outsource unity game development", "b": "unity game development services", "shared": 3, "decision": "interlink, one landing page"},
    {"a": "unity game development services", "b": "game co-development studio unity", "shared": 1, "decision": "separate"},
    {"a": "game development cost in Pakistan", "b": "mobile game development cost", "shared": 0, "decision": "separate"},
    {"a": "game development cost in Pakistan", "b": "how to start a game studio in Pakistan", "shared": 2, "decision": "interlink"},
    {"a": "unity mobile optimization", "b": "unity 60 fps android low end devices", "shared": 0, "decision": "keep on existing post"},
    {"a": "unity mobile optimization", "b": "unity reduce draw calls mobile", "shared": 0, "decision": "separate spoke"},
    {"a": "unity mobile optimization", "b": "unity urp mobile settings low end", "shared": 0, "decision": "separate spoke"},
    {"a": "unity mobile optimization", "b": "unity garbage collection spikes fix", "shared": 0, "decision": "separate spoke"},
    {"a": "unity 60 fps android low end devices", "b": "unity urp mobile settings low end", "shared": 1, "decision": "separate"},
    {"a": "unity design patterns", "b": "unity scriptableobject event channel architecture", "shared": 0, "decision": "separate spoke"},
    {"a": "unity design patterns", "b": "unity object pooling", "shared": 0, "decision": "separate spoke"},
    {"a": "unity design patterns", "b": "unity project architecture best practices", "shared": 0, "decision": "separate"},
    {"a": "game studio in Pakistan", "b": "indie game studios in Pakistan", "shared": 3, "decision": "two pages only with distinct intent"},
    {"a": "game studio in Pakistan", "b": "game development companies in Islamabad", "shared": 3, "decision": "interlink"},
    {"a": "unity game development company Pakistan", "b": "game development companies in Islamabad", "shared": 3, "decision": "interlink"},
    {"a": "game development in Pakistan", "b": "unity game development company Pakistan", "shared": 3, "decision": "interlink"},
    {"a": "game development in Pakistan", "b": "game studio in Pakistan", "shared": 1, "decision": "separate"},
    {"a": "game development in Pakistan", "b": "indie game studios in Pakistan", "shared": 1, "decision": "separate"},
    {"a": "game development in Pakistan", "b": "how to start a game studio in Pakistan", "shared": 2, "decision": "interlink"},
    {"a": "game development in Pakistan", "b": "Pakistan game industry 2026", "shared": 1, "decision": "one pillar for now"},
    {"a": "indie game studios in Pakistan", "b": "how to start a game studio in Pakistan", "shared": 1, "decision": "separate"},
    {"a": "indie game studios in Pakistan", "b": "game development companies in Islamabad", "shared": 1, "decision": "separate"},
    {"a": "game developer salary in Pakistan", "b": "unity developer salary in Pakistan", "shared": 0, "decision": "same domains, one section"}
  ],
  "findings": [
    {"id": "CA-01", "severity": "high", "title": "Singular/plural cannibalisation between /game-studio-pakistan/ and /blog/indie-game-studios-pakistan-2026/", "evidence": "Titles target 'indie game studio in Pakistan' and 'indie game studios in Pakistan'; two FAQ questions duplicated with FAQPage schema on both", "fix": "Retarget landing page to 'game studio in Pakistan / Islamabad', replace duplicated FAQs, change the post's closing anchor"},
    {"id": "CA-02", "severity": "high", "title": "/services/ hub has no outbound contextual links", "evidence": "src/pages/services.astro links only to /contact/", "fix": "Link to the cost post, /game-studio-pakistan/, /work/ and the optimization guide"},
    {"id": "CA-03", "severity": "high", "title": "Home page body does not link to /game-studio-pakistan/", "evidence": "GameWorld.astro line 20 is plain text; live home has one footer link", "fix": "Link the hero eyebrow or studio teaser"},
    {"id": "CA-04", "severity": "medium", "title": "'Indie Unity game studio' is the title keyword of four URLs", "evidence": "/, /about/, how-Leekon-builds-games post, /blog/category/studio/", "fix": "Keep on / and /about/; retarget the post and retitle the category"},
    {"id": "CA-05", "severity": "medium", "title": "Three posts have zero contextual inbound links", "evidence": "unity-game-design-patterns, indie-unity-game-studio-how-leekon-builds-games, starting-leekon-studio", "fix": "Section 9 items 7, 11, 14, 16"},
    {"id": "CA-06", "severity": "medium", "title": "Posts do not link to their category hub", "evidence": "PostPage.astro breadcrumb category is a span", "fix": "Link the breadcrumb category and chip"},
    {"id": "CA-07", "severity": "medium", "title": "Service cards duplicated on /, /services/ and /game-studio-pakistan/", "evidence": "Same four cards from src/data.ts rendered on three pages", "fix": "Summarise and link on the landing page"},
    {"id": "CA-08", "severity": "medium", "title": "Thin, overlapping studio-story pages", "evidence": "starting-leekon-studio 251 words, finding-the-fun 284 words, overlap with /about/ and the how-Leekon-builds-games post", "fix": "Merge START with a 301; expand finding-the-fun"},
    {"id": "CA-09", "severity": "medium", "title": "No informational pillar for the Pakistan cluster", "evidence": "No page targets 'game development in Pakistan'", "fix": "Piece 3"},
    {"id": "CA-10", "severity": "low", "title": "Pakistan post filed under 'Unity Game Dev Guides'", "evidence": "category: Guides", "fix": "Move to Business now, a Pakistan category at 3+ posts"},
    {"id": "CA-11", "severity": "low", "title": "/blog/category/business/ is noindex, nofollow", "evidence": "Live robots meta", "fix": "Use noindex, follow; becomes indexable with a second post"},
    {"id": "CA-12", "severity": "low", "title": "Single-entry devlog listings are indexable", "evidence": "/devlog/game/studio/, /devlog/game/layerfall/", "fix": "Apply the same fewer-than-2 noindex rule or add entries"},
    {"id": "CA-13", "severity": "low", "title": "Five game pages have no contextual inbound links and placeholder screenshots", "evidence": "src/data.ts header comment says titles and numbers are placeholders", "fix": "Verify the games and stats are real, then link from the how-Leekon-builds-games post"},
    {"id": "CA-14", "severity": "low", "title": "404 page anchor mismatch", "evidence": "404.astro line 22 links /blog/ as 'Devlog'", "fix": "Correct the label or the target"}
  ],
  "next_pieces": [
    {"priority": 1, "keyword": "game development cost in Pakistan", "intent": "commercial", "template": "explainer", "hub": "/services/ + /game-studio-pakistan/", "words": 1500, "reach": "winnable"},
    {"priority": 2, "keyword": "game development companies in Islamabad", "intent": "commercial", "template": "best-of", "hub": "/game-studio-pakistan/", "words": 1500, "reach": "winnable"},
    {"priority": 3, "keyword": "game development in Pakistan", "intent": "informational", "template": "ultimate-guide", "hub": "pillar for cluster C", "words": 2800, "reach": "winnable to stretch"},
    {"priority": 4, "keyword": "unity urp mobile settings", "intent": "informational", "template": "how-to", "hub": "/blog/unity-mobile-optimization-60-fps/", "words": 1400, "reach": "winnable"},
    {"priority": 5, "keyword": "how to start a game studio in Pakistan", "intent": "informational", "template": "how-to", "hub": "cluster C pillar", "words": 1800, "reach": "winnable to stretch"},
    {"priority": 6, "keyword": "hire unity developer Pakistan cost", "intent": "commercial", "template": "comparison", "hub": "/services/", "words": 1500, "reach": "winnable"},
    {"priority": 7, "keyword": "unity reduce draw calls mobile", "intent": "informational", "template": "how-to", "hub": "/blog/unity-mobile-optimization-60-fps/", "words": 1400, "reach": "winnable to stretch"},
    {"priority": 8, "keyword": "steam developer payout Pakistan", "intent": "informational", "template": "how-to", "hub": "cluster C pillar", "words": 1400, "reach": "winnable, small demand"},
    {"priority": 9, "keyword": "unity garbage collection spikes", "intent": "informational", "template": "how-to", "hub": "/blog/unity-mobile-optimization-60-fps/", "words": 1400, "reach": "stretch"},
    {"priority": 10, "keyword": "unity scriptableobject event channel", "intent": "informational", "template": "explainer", "hub": "/blog/unity-game-design-patterns/", "words": 1500, "reach": "stretch"}
  ],
  "scorecard": {
    "hub_to_spoke_links_present": "1 of 4 hubs (/work/ only)",
    "hard_orphans": 0,
    "contextual_orphans": 3,
    "cannibalisation_pairs": 4,
    "content_gaps": 10
  }
}
```

---

## 12. Limitations

- One search run per keyword through a US index; Pakistani results will differ, most of all for the local queries.
- No volume or difficulty data. "Winnable" means today's page 1 contains weak pages, not that demand is proven.
- Fourteen candidate keywords were classified but not searched (marked "Not searched").
- Search-result summaries were not treated as facts. One discrepancy worth a manual check: a result summary gives Playdew's founding year as 2021, while the PK post says the studio started in 2010.
- Facts for pieces 2 and 8 (other studios, payout and tax rules) were not researched and need primary sources before writing.

## Sources (SERP research, 2 Oct 2026)

- [Kevuru Games: Mobile Game Development Cost](https://kevurugames.com/blog/mobile-game-development-cost-factors-influencing-cost-and-clear-estimates/)
- [RetroStyle Games: How Much Does It Cost To Make a Mobile Game](https://retrostylegames.com/blog/how-much-does-it-cost-to-make-a-mobile-game/)
- [Cubix: Unity Game Development Cost](https://www.cubix.co/blog/unity-game-development-cost/)
- [Upwork: Unity Developer Hourly Rates](https://www.upwork.com/hire/unity-3d-developers/cost/)
- [Upwork: Unity Developers in Pakistan](https://www.upwork.com/hire/unity-3d-developers/pk/)
- [Innovecs Games: Unity Game Development Services](https://www.innovecsgames.com/gaming-solutions/unity-game-development-services/)
- [Juego Studios: Game Co-Development](https://www.juegostudio.com/game-development-services/game-co-development)
- [Phantom Cave: Game Development Company in Pakistan](https://phantomcave.com/blog/game-development-outsourcing-guide/)
- [FunPulse Studios: Solo Game Development in Pakistan](https://funpulsestudios.com/blog/solo-game-dev-pakistan)
- [Unity: Optimize your mobile game performance](https://unity.com/blog/games/optimize-your-mobile-game-performance-tips-on-profiling-memory-and-code-architecture-from)
- [Generalist Programmer: Unity Mobile Game Optimization](https://generalistprogrammer.com/tutorials/unity-mobile-game-optimization-complete-guide)
- [Unity Discussions: Set the target frame rate to 60 on Android](https://discussions.unity.com/t/set-the-target-frame-rate-to-60-on-android/752893)
- [TheGamedev.Guru: Is Your Game Draw Call Bound?](https://thegamedev.guru/unity-cpu-performance/draw-call-bound/)
- [Unity Manual: Configure for better performance in URP](https://docs.unity3d.com/6000.0/Documentation/Manual/urp/configure-for-better-performance.html)
- [z4gon: Profile and Optimize FPS in low-end devices with URP](https://z4gon.github.io/blog/unity-4-profiler-optimize-fps-urp-low-end-mobile)
- [Game Dev Beginner: Design Patterns in Unity](https://gamedevbeginner.com/design-patterns-in-unity-and-when-to-use-them/)
- [Unity: ScriptableObjects as Event Channels](https://unity.com/how-to/scriptableobjects-event-channels-game-code)
- [Unity Manual: Pooling and reusing objects](https://docs.unity3d.com/6000.5/Documentation/Manual/performance-reusable-code.html)
- [Game Dev Beginner: Garbage collection in Unity](https://gamedevbeginner.com/garbage-collection-in-unity-what-it-is-and-how-to-avoid-it/)
- [Unity: Organizing your project](https://unity.com/how-to/organizing-your-project)
- [ensun: Top 100 Game Development Companies in Pakistan](https://ensun.io/search/game-development/pakistan)
- [Wikipedia: Video games in Pakistan](https://en.wikipedia.org/wiki/Video_games_in_Pakistan)
- [Medium: Top 10 Game Development Companies in Pakistan](https://aneesshah47.medium.com/top-10-game-development-companies-in-pakistan-2944d9b0aedd)
- [dev.to: Scope of game development in Pakistan](https://dev.to/geeksread/scope-of-game-development-in-pakistan-geeksread-pdn)
- [Techouse Games: Top 10 Gaming Studios in Pakistan](https://techousegames.com/top-10-gaming-studios-in-pakistan/)
- [Playdew](https://www.playdew.com/)
- [Glassdoor: Game Developer salary, Pakistan](https://www.glassdoor.com/Salaries/pakistan-game-developer-salary-SRCH_IL.0,8_IN192_KO9,23.htm)
- [SalaryExpert: Unity Developer Salary in Pakistan](https://www.salaryexpert.com/salary/job/unity-developer/pakistan)
- [Deconstructor of Fun: The Rise of Pakistan's Game Development Scene](https://www.deconstructoroffun.com/blog/2025/07/14/the-surprising-truth-about-gaming-startups-in-pakistan)
- [Pakera: Steam Payment in Pakistan](https://pakera.pk/steam-games-payment-pakistan/)
- [PNY Trainings: Game Development Course](https://www.pnytrainings.com/android-game-development)
- [Clutch: Top Unity Developers in Pakistan](https://clutch.co/pk/developers/unity)
- [The Manifest: Unity Companies in Pakistan](https://themanifest.com/pk/software-development/unity/companies)
- [webdevelopmentislamabad.pk: Top 10 Game Development Companies in Islamabad](https://webdevelopmentislamabad.pk/top-10-game-development-companies-in-islamabad/)
- [Tenjin: State of Mobile Gaming in Pakistan 2025](https://tenjin.com/blog/tenjin-the-state-of-mobile-gaming-in-pakistan-in-2025/)
- [Express Tribune: Pakistan's gaming industry is ready to play](https://tribune.com.pk/story/2505533/leveling-up-pakistans-gaming-industry-is-ready-to-play)
