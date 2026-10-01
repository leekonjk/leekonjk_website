# GEO / AI Search Readiness — leekon.studio

Audit date: 2026-10-02 · Scope: 26 URLs (leekon.studio-audit/data/urls.txt), deep read of 6 blog posts + `/`, `/services/`, `/game-studio-pakistan/`, `/about/` · Status: COMPLETE

Method: live raw HTML fetched with curl under 12 user agents (no JS execution), source read from `src/` (read-only), off-site profile checks via curl/WebFetch, the two external statistics sources re-fetched and compared with the copy.

---

## 1. Score

**AI Search Readiness: 59 / 100**

| Dimension (weight) | Score | Notes |
|---|---|---|
| Citability (25%) | 62 | Blog posts are good; landing pages are slogan copy with almost no extractable facts |
| Structural readability (20%) | 70 | Clean H1/H2/H3, lists, 3 tables, visible FAQs, dates; few question headings, no person bylines |
| Multi-modal (15%) | 45 | 4 SVG diagrams with alt text, 1 self-hosted showreel with VideoObject; no YouTube, game pages show "Key art — coming soon" placeholders |
| Authority and brand signals (20%) | 22 | No Wikipedia/Wikidata/LinkedIn/YouTube; the three `sameAs` profiles do not name "Leekon Studio"; name collision with a fitness-equipment company |
| Technical accessibility (20%) | 93 | Static SSR, every AI crawler gets 200 and identical bytes, `max-snippet:-1` |

Sub-scores in the form requested:

| Sub-score | Score |
|---|---|
| Crawler access | 93 |
| Citability | 62 |
| Entity / brand | 22 |
| Structure | 70 |

Platform estimates (directional, not measured rankings):

| Platform | Score | Limiting factor |
|---|---|---|
| Google AI Overviews / AI Mode | 50 | Follows Googlebot and normal ranking; site is crawlable but has very little authority and loses its own brand query |
| ChatGPT Search | 45 | OAI-SearchBot allowed; depends heavily on Bing's index, where brand visibility could not be confirmed |
| Perplexity | 50 | PerplexityBot allowed; the Pakistan-industry and Unity posts are the most quotable assets |
| Bing Copilot | 40 | Bing Webmaster Tools verification not confirmed; weakest entity footprint |

The gap is not technical. The site is fully readable by every AI system. What is missing is (a) an off-site footprint that lets a model confirm "Leekon Studio" is a game studio and not a fitness brand, and (b) factual, self-contained statements on the commercial pages.

---

## 2. AI crawler access

### 2.1 robots.txt (live, 107 bytes, matches `public/robots.txt`)

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /api/
Sitemap: https://leekon.studio/sitemap-index.xml
```

No AI-specific groups, so every bot inherits the wildcard rule. Each bot reported against the capability it actually governs:

| Bot | Governs | robots.txt | Live fetch `/` | Live fetch `/blog/` |
|---|---|---|---|---|
| OAI-SearchBot | ChatGPT Search inclusion | Allowed | 200, 67,395 B | 200, 26,135 B |
| ChatGPT-User | User-triggered fetches in ChatGPT | Allowed | 200, 67,395 B | 200, 26,135 B |
| Claude-SearchBot | Claude search inclusion | Allowed | 200, 67,395 B | 200, 26,135 B |
| PerplexityBot | Perplexity index | Allowed | 200, 67,395 B | 200, 26,135 B |
| Googlebot | Google Search, AI Overviews, AI Mode | Allowed | 200, 67,395 B | 200, 26,135 B |
| bingbot | Bing, Copilot (and feeds ChatGPT Search) | Allowed | 200, 67,395 B | 200, 26,135 B |
| Applebot | Siri / Spotlight / Safari | Allowed | 200, 67,395 B | 200, 26,135 B |
| GPTBot | OpenAI model training only | Allowed | 200, 67,395 B | 200, 26,135 B |
| ClaudeBot | Anthropic model training only | Allowed | 200, 67,395 B | 200, 26,135 B |
| Google-Extended | Gemini/Vertex training and grounding (not Search/AIO) | Allowed | 200, 67,395 B | 200, 26,135 B |
| Applebot-Extended | Apple Intelligence training only | Allowed (wildcard) | not separately tested (robots token only, no distinct UA) | — |
| CCBot | Common Crawl (training corpora) | Allowed | 200, 67,395 B | 200, 26,135 B |
| Browser baseline (Chrome UA) | — | — | 200, 67,395 B | 200, 26,135 B |

Byte counts are identical across all 12 user agents on both URLs. Response headers under a GPTBot UA show `Server: Vercel`, `X-Vercel-Cache: HIT`, no `x-vercel-mitigated`, no challenge page, no `X-Robots-Tag`. All 26 URLs returned 200 under an OAI-SearchBot UA.

### 2.2 Server-side rendering — confirmed

`astro.config.mjs` has `output: 'static'`. Raw HTML (no JS) contains the full article body, headings, tables, FAQ answers and JSON-LD on every page checked. Visible word counts in raw HTML: home 768, services ~560, game-studio-pakistan 719, about 336, blog posts 567–2,662. One hoisted module script; FAQ answers are in the DOM (collapsed by CSS, not injected by JS). `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">` — no snippet restriction.

One exception — see finding H3 (stat counters render as `0` without JS).

### 2.3 llms.txt / RSL

- `/llms.txt` → 404 (HTML 404 page, 10,462 B). `/llms-full.txt` → 404. Presence only noted here; depth is covered by the seo-agentic agent. llms.txt is optional and is ignored by Google Search.
- `/license.xml` → 404; no `License:` line in robots.txt. No RSL 1.0 licensing declared. Informational.

---

## 3. Findings

### Critical

**C1. The brand entity cannot be corroborated off-site; all three `sameAs` targets fail to name "Leekon Studio"**

Evidence:
- `src/seo.ts` `SAME_AS` = `leekonjk.itch.io`, `github.com/leekonjk`, `instagram.com/leekon.studio/`.
- `github.com/leekonjk` (GitHub API): `type: User`, `name: "MUSTAFA RIAZ"`, `bio: "Student at COMSATS Islamabad, Wah Campus"`, `company: null`, `blog: ""` (no link back to leekon.studio), 4 followers, 22 repos that are coursework (ai-study-buddy, Loan-Default-Prediction, DevOps_SPRING26 …). "Leekon Studio" appears nowhere.
- `https://leekonjk.itch.io` 302s to `https://itch.io/profile/leekonjk` (no creator page). Display name is "leekonjk", registered 5 May 2025, one project.
- `https://leekonjk.itch.io/layerfall`: title "LayerFall by leekonjk", empty meta description, no link to leekon.studio, the string "Leekon Studio" does not appear. Credits read: "Developed by Mustafa Riaz & Mohees Ahmed. Supervised by Mr. Ashfaq Ahmed … Final Year Project, BS Software Engineering, COMSATS University Islamabad, Wah Campus".
- Instagram returns a login wall to unauthenticated fetches — could not confirm the profile exists or what it says.
- Wikidata `wbsearchentities` for "Leekon": 0 results. Wikipedia search for "Leekon": 0 hits.
- LinkedIn `/company/leekon-studio` and `/company/leekon`: 404. YouTube `@leekonstudio`, `@leekonjk`: 404; `@leekon` belongs to an unrelated person ("Lee Kon"). X `@leekonstudio`: 404.
- Prior internal report (docs/seo-report-2026-10.md): the query "Leekon Studio" is led by Alibaba pages for Guangzhou Leekon Fitness.

Why it matters: generative engines resolve a brand by cross-checking independent sources. Right now the only source that says "Leekon Studio is a game studio in Islamabad" is leekon.studio itself, while the stronger web signal for the token "Leekon" is a fitness manufacturer. `sameAs` links that point to profiles which do not carry the same name weaken the claim rather than support it.

Fix (in order):
1. Make each existing profile say the same thing as the site. GitHub: create an organization `leekon-studio` (or set name "Leekon Studio", company "Leekon Studio", website `https://leekon.studio`, bio "Indie Unity game studio in Islamabad, Pakistan") and move/pin game repos there; keep the personal account personal. itch.io: set display name "Leekon Studio", enable the creator page, add the site URL to the profile and to the Layerfall page, write a description, and add "A Leekon Studio game" to the page while keeping the academic credit. Spell the game one way everywhere (site says "Layerfall", itch says "LayerFall").
2. Create LinkedIn company page "Leekon Studio" (industry Computer Games, Islamabad) and a YouTube channel `@leekonstudio`; upload the showreel and a Layerfall gameplay clip with "Leekon Studio — indie Unity game studio, Islamabad" in the channel description. Add both to `SAME_AS`.
3. Create a Wikidata item only once there is at least one independent reference (press, directory, store listing); Wikipedia is not realistic yet and should not be attempted.
4. Add a disambiguating line where engines extract descriptions (Organization `description`, About first paragraph, every profile bio): "Leekon Studio is a video game developer in Islamabad, Pakistan. It is not affiliated with Guangzhou Leekon Fitness Equipment." Add `disambiguatingDescription` to `organizationLd`.
5. Get the name onto third-party pages that models already retrieve for Pakistan game-studio queries (Clutch PK Unity list, ensun, M-LABS tracker, 80.lv pitch — already listed in the prior report).

### High

**H1. Headline claims on the site have no public evidence behind them**

Evidence: `src/data.ts:315-317` — "6 Games built", "3 In production", "250K+ Players reached". Lumen (2025, PC/Web) and Gridlock (2025, Android/iOS) are labelled "Released" but have no `storeUrl`; `/games/lumen/` shows "Key art — coming soon / Screenshot 01 / Screenshot 02" placeholders. Only Layerfall has an external listing, and that listing describes a university final-year project published about two days before this audit. `/services/` says "We've been through the gauntlet before" about store certification. No store page, download count, or third-party mention for any released title could be found.

Why it matters: assistants increasingly verify before citing, and a claim that cannot be matched to any listing either gets dropped or gets contradicted in the answer ("no released titles could be found"). This also conflicts with the E-E-A-T emphasis of the blog, which leans on "games we shipped". I am reporting that the claims are unverifiable from outside, not that they are false.

Fix: for each released game add the real Google Play / App Store / itch / web-build URL to `storeUrl` (it then flows into `VideoGame.sameAs`). If a title is not publicly available, change its status to what is true ("prototype", "unreleased", "student project") and remove or replace the 250K+ figure with a number that has a source (store console downloads with a date). Mention Layerfall's origin as a COMSATS final-year project on the Layerfall page and About page — that is a real, checkable fact and reads as credibility, not weakness.

**H2. No named people, founding date or team facts anywhere on the site**

Evidence: grep for founder/founded/team-size across `src/pages`, `src/content`, `src/data.ts`, `src/seo.ts` returns nothing about the studio. About page (336 words) contains zero proper nouns besides Leekon, Unity, Islamabad, Pakistan. `organizationLd` has no `founder`, `foundingDate`, `numberOfEmployees`, `legalName`. Every post is `author: Leekon Studio`; `blogPostingLd` emits `author: {"@type":"Organization"}` with no `@id` and no Person. The author box shows a logo mark, not a human.

Why it matters: "Who founded Leekon Studio?", "How big is Leekon Studio?", "When was Leekon Studio founded?" are exactly the entity questions assistants answer, and there is nothing to quote. Technical Unity guides without a named developer also carry weaker expertise signals.

Fix: add to `/about/` a facts block and a short team section (name, role, one-line bio, link to a profile for each person). Add `founder` (Person with `sameAs`), `foundingDate`, `numberOfEmployees` to `organizationLd`. Add an optional `authorPerson` field to the content schema and emit `author: {"@type":"Person","name":…,"url":"/about/#name","worksFor":{"@id":".../#organization"}}`; keep the Organization as `publisher`. Put the person's name in the visible byline.

**H3. Home-page stats are `0` in the HTML that AI crawlers read**

Evidence: `src/pages/index.astro:127` renders `<span data-count={s.value}>0</span>`; live raw HTML reads "0 Games built · 0 In production · 0K+ Players reached · 0fps Or it doesn't ship". The real numbers exist only in a `data-count` attribute and appear after a JS count-up. OAI-SearchBot, Claude-SearchBot, PerplexityBot and GPTBot do not run JS.

Fix: server-render the final value as the text node (`<span data-count={s.value}>{s.value}</span>`) and let the script reset to 0 before animating. Resolve H1 first so the numbers that become readable are ones you can stand behind.

**H4. Commercial landing pages contain almost no extractable facts**

Evidence: `/` hero: "We make games worth finishing. Six worlds and counting, built in Unity — our own games, and a hired hand for teams who need one." `/about/`: "No pipeline, no departments, no telephone game." `/services/` FAQ "What does a project usually cost?" answers "It depends on scope, but we work in clear bands" with no bands, while `/blog/mobile-game-development-cost/` publishes actual ranges. Question-style H2/H3 count: home 1, about 0, services 0 (FAQ questions are buttons, not headings), game-studio-pakistan 0. Tables: 0 on all four pages. The single best definitional sentence about the company sits in JSON-LD and the meta description, not prominently in body copy on `/`.

Fix: see rewrites in section 5. Add one plain "Studio facts" block (definition sentence, location, founded, team size, engine, platforms, games with status, contact) to `/` and `/about/`. Put price and timeline bands on `/services/` as a table. Render FAQ questions as `<h3>` inside the button.

### Medium

**M1. Statistics without attribution in the mobile-cost post (0 external links)**

Evidence: `mobile-game-development-cost.md` — "Art is often 30–50% of a mobile game budget", hourly rates "$80–$150 … $40–$70 … $20–$45", budget split percentages, "15–20% of the original development cost per year", "15–30%" platform commission, "$99 per year", "$25". Stated basis: "our own quotes and what we see across the industry". No outbound links.

Fix: link the verifiable ones (Apple Developer Program fee, Google Play registration fee, Apple Small Business Program / Google Play service-fee pages). For rates and splits either cite a public survey or make the first-party basis explicit and specific ("across N quotes Leekon prepared in 2025–26"). First-party data stated precisely is more citable than an unsourced industry claim.

**M2. Unity technical posts cite no primary documentation**

Evidence: `unity-mobile-optimization-60-fps.md` and `unity-game-design-patterns.md` have 0 external links; the studio-process post has 1 (Unity Profiler manual). Claims such as "Unity defaults to 30 FPS on mobile, `vSyncCount` is ignored", "SRP Batcher is on by default in URP", "64-bit is required by Google Play" are correct as far as I can tell but unlinked.

Fix: add 4–6 links per post to docs.unity3d.com (Application.targetFrameRate, SRP Batcher, ASTC, Incremental GC, `UnityEngine.Pool.ObjectPool<T>`, Adaptive Performance) and to Google Play's 64-bit requirement. State the tested version near the top of the optimization post the way the patterns post does ("works in Unity 2022 LTS and Unity 6").

**M3. Freshness signals are flat**

Evidence: no post has `updatedDate`; `dateModified` equals `datePublished` on all eight articles; `article:modified_time` is never emitted. Three posts carry `pubDate: 2026-10-01`. Landing pages have no visible date and no `dateModified` in their WebPage schema. Two titles are year-stamped "2026".

Fix: set `updatedDate` whenever content changes (the template already renders "Updated …" and the meta tag). Add `dateModified` to the `/game-studio-pakistan/` WebPage node. Add a visible "Figures last checked: October 2026" line under the cost table and the Pakistan industry numbers. Plan a January refresh for the two year-stamped posts.

**M4. Question headings exist in only one post**

Evidence: question-style H2/H3 — Pakistan post 4, patterns 1, optimization 0 in body, cost post 0 in body (H1 is a question), studio-process post 0, founding post 0. FAQ questions at the end of posts are rendered inside the FAQ component rather than as headings.

Fix: convert the headings that already answer a question: "What actually drives the price" → "What drives the cost of a mobile game?"; "The costs nobody puts in the quote" → "What are the hidden costs of launching a mobile game?"; "2. Actually ask for 60 FPS" → "2. Why is Unity capped at 30 FPS on mobile?"; "1. Singleton: one instance, global access" can stay (definition-style headings are fine). Do not convert everything; keep headings natural.

**M5. Section openings that delay the answer**

Evidence (first-paragraph analysis of each H2): cost post intro is 95 words before any number; "The costs nobody puts in the quote" opens with an 11-word lead-in; "What we're making right now" opens "Here's a look at what's on the workbench"; "What 'indie Unity game studio' means to us" opens "'Indie' isn't a budget size for us. It's a way of working." Most other sections do open with a 20–45 word direct statement, which is good.

Fix: rewrites in section 5.

**M6. Thin and mislabeled founding post**

Evidence: `/blog/starting-leekon-studio/` — 251 source words, titled "Devlog 001 — why we started Leekon" but lives in the blog, has no date of founding, no people, no place. It is the page an assistant would retrieve for "why/when was Leekon Studio founded" and it answers neither.

Fix: rewrite to 600+ words with the founding facts (who, when, where, the COMSATS origin, first project), retitle "Why we started Leekon Studio", and link it from `/about/`.

**M7. Organization/Article schema gaps that affect entity resolution**

Evidence: `organizationLd` lacks `founder`, `foundingDate`, `disambiguatingDescription`, `legalName`; `alternateName` includes "Leekon" alone, which is the exact token owned by the fitness company. `/about/` has no `AboutPage` node. BlogPosting `author` is an unlinked Organization (no `@id`), `image` falls back to `og-default.jpg` on 4 of 6 posts, and every post gets the keyword "devlog" regardless of content (`blogPostingLd` hard-codes `['indie game dev','Unity','devlog', …]`).

Fix: add the missing properties; set BlogPosting `author` to `{"@id": ".../#organization"}` at minimum and a Person when available; add `AboutPage` with `mainEntity: {"@id": ".../#organization"}`; drop the hard-coded "devlog" keyword for blog-section posts. Note: FAQPage markup is present on 9 pages — keep it for consistency, but there is no confirmed AI-citation benefit from FAQPage schema and Google shows FAQ rich results only for a narrow set of sites; the value is in the visible Q&A text.

### Low

**L1. No deliberate AI-crawler policy.** Everything is allowed by wildcard, which is the right outcome for visibility. If the studio later wants to opt out of model training without losing AI search, add groups that disallow `GPTBot`, `ClaudeBot`, `CCBot`, `Google-Extended`, `Applebot-Extended` while leaving `OAI-SearchBot`, `Claude-SearchBot`, `PerplexityBot`, `Googlebot`, `bingbot`, `Applebot` allowed. For a studio with a 22/100 entity score I would leave training crawlers allowed: being in training data is one of the few ways a new brand becomes known to a model.

**L2. Outbound profile links are incomplete in the UI.** Footer links Instagram and GitHub with `rel="me"`; itch.io appears only as a Layerfall store button. Add the itch creator page (once it exists), LinkedIn and YouTube to the footer with `rel="me"`.

**L3. The showreel is self-hosted only.** `VideoObject` points at `/video/showreel.mp4`. YouTube presence is the brand signal with the strongest reported correlation to AI citations (~0.74 in third-party studies); a self-hosted MP4 contributes nothing to it. Upload the same video to YouTube and keep the self-hosted copy.

**L4. Same Q&A text duplicated across pages.** "What is considered an indie game studio?" and "How many game studios are there in Pakistan in 2026?" appear on both `/game-studio-pakistan/` and the Pakistan blog post with near-identical answers. Harmless, but the landing page's FAQ slots would be better spent on questions only Leekon can answer (rates, team, timezone overlap, payment, past work).

### Info

- **I1.** `/llms.txt` 404, `/llms-full.txt` 404. Optional; ignored by Google Search. Detail delegated to seo-agentic.
- **I2.** No RSL 1.0 (`/license.xml` 404, no `License:` directive).
- **I3.** External statistics verified against their sources on 2026-10-02: Express Tribune (27 Oct 2024) does say "over 240 studios of all sizes" attributed to the Animation, Graphics and Gaming Ecosystem Report (2022–23); TechJuice does report the Tenjin study of 50 studios, 50.9 million mobile gamers by 2026, 40% with 1–10 people, 80% simulation. The Pakistan post represents both accurately and is transparent that no newer count exists. This is the best-practice model for the other posts.
- **I4.** RSS at `/rss.xml` is valid and discoverable via `<link rel="alternate">`.
- **I5.** FAQ answers are in the server HTML inside collapsed panels; readable by non-JS crawlers.

---

## 4. Brand mention analysis

| Platform | Result | Verified? |
|---|---|---|
| Wikipedia | No article; search for "Leekon" returns 0 hits | Yes |
| Wikidata | No item (0 results for "Leekon") | Yes |
| GitHub | `github.com/leekonjk` exists but is a personal student account named "MUSTAFA RIAZ"; no studio name, no site link | Yes |
| itch.io | Profile "leekonjk" (member since May 2025), one game "LayerFall", in development, published ~2 days before audit; no studio name, no site link | Yes |
| Instagram | `instagram.com/leekon.studio/` returns a login wall | Not verifiable |
| LinkedIn | `/company/leekon-studio`, `/company/leekon` → 404 (LinkedIn also blocks bots, so treat as "not found at the obvious slugs") | Partially |
| YouTube | No studio channel at `@leekonstudio` / `@leekonjk`; `@leekon` is an unrelated person | Yes for those handles |
| Reddit | Search blocked (403 / fetch refused) | Not verifiable |
| X | `@leekonstudio` → 404 | Yes for that handle |
| Steam | No Layerfall page referenced by the site; search result parsing returned nothing | Not verifiable |
| Web search for the brand | Bing via WebFetch returned "no results"; DuckDuckGo returned a CAPTCHA | Not verifiable; rely on prior report (fitness company leads) |

Net: zero independent third-party mentions found. The entity score of 22 reflects correct on-site schema (name, alternateName, address, areaServed, knowsAbout) with nothing outside the domain to confirm it.

---

## 5. Passage-level citability

### 5.1 Citation-ready as written

1. `/blog/indie-game-studios-pakistan-2026/` — "How big is Pakistan's game industry in 2026?": "The most-quoted count comes from Pakistan's Animation, Graphics and Gaming Ecosystem Report (2022–23), which found over 240 studios of all sizes. The Express Tribune reported that figure in its 2024 industry overview. No newer official count exists yet." Named source, dated, linked, states its own limits. Verified accurate.
2. Same post — "What is considered an indie game studio?": "An indie game studio is an independent one. The team pays for its own games, owns its own ideas and decides what to build. No large publisher controls the project." Definition in the first 30 words; the follow-up "A 10-person team building a game to a publisher's brief is a work-for-hire studio. A 10-person team building its own game is indie." is a clean contrast pair.
3. `/blog/mobile-game-development-cost/` — the "at a glance" table (5 rows: type, examples, budget, timeline) plus FAQ: "A playable prototype takes 2–4 weeks, a small casual game 2–5 months, and a mid-core game with online features 9–18 months or more. Scope — not engine or platform — is what stretches the timeline." Self-contained, numeric, no pronoun dependencies. (Needs attribution — M1.)
4. `/blog/unity-mobile-optimization-60-fps/` — FAQ: "On Android and iOS, Unity renders at 30 FPS by default when Application.targetFrameRate is left at -1. Set Application.targetFrameRate = 60 at startup to allow 60 FPS; on mobile, QualitySettings.vSyncCount is ignored." Exact API names, direct answer to a real query. Also "60 FPS gives you about 16.6 milliseconds per frame … aim … around 11–13 ms".
5. `/blog/unity-game-design-patterns/` — FAQ: "They look the same in code, since both swap an object behind an interface. The difference is intent. With State, the object changes its own behaviour over time … With Strategy, something outside picks one algorithm …". Also the 7-row problem → pattern table.
6. `/game-studio-pakistan/` — FAQ: "Yes. Leekon Studio is an independent Unity game studio based in Islamabad, Pakistan. We make our own original games for PC, Android, iOS and Web, and build games for clients worldwide." Best entity sentence on the site; it should also be the first body sentence on `/` and `/about/`.

### 5.2 Not citation-ready, with rewrites

Bracketed items are facts I could not confirm; fill them in rather than publishing the brackets.

**1. Home hero (`/`)**
Current: "We make games worth finishing. Six worlds and counting, built in Unity — our own games, and a hired hand for teams who need one."
Problem: metaphor ("worlds", "hired hand"), no location, no entity type, nothing checkable.
Rewrite (keep the tagline as the H1, add this as the first paragraph): "Leekon Studio is an independent video game developer in Islamabad, Pakistan, founded in [year]. The [N]-person team builds original games in Unity for PC, Android, iOS and the web, and takes on Unity development for other studios. Its current project is Layerfall, an online co-op extraction game for up to four players."

**2. About (`/about/`)**
Current: "Leekon is an indie Unity game studio built around one belief: the best games come from small teams that stay close to the play. … No pipeline, no departments, no telephone game."
Problem: values, not facts; no people, dates or history; uses "Leekon" alone, the ambiguous token.
Rewrite: "Leekon Studio is an indie game studio based in Islamabad, Pakistan. It was started in [year] by [founder names], who met at COMSATS University Islamabad, where Layerfall began as a final-year project. The studio works in Unity and C# and has [N] games: [list with status and link]. Leekon Studio makes video games and is not connected to Guangzhou Leekon Fitness Equipment." Then the existing "House rules" section.

**3. Services FAQ — cost (`/services/`)**
Current: "It depends on scope, but we work in clear bands: a playable prototype is a fixed-price engagement, full productions are quoted per milestone after the discovery week."
Problem: promises bands, gives none.
Rewrite: "A playable prototype is a fixed price, typically [$3,000–$10,000] for two to four weeks of work. A full production is quoted per milestone after a one-week discovery; small casual mobile games usually land between [$40,000 and $150,000] over three to eight months. Co-development is billed monthly per developer." (Ranges taken from the studio's own cost post; confirm they are the studio's rates and not only industry ranges.) Add the same information as a 3-row table under "Ways to work with us".

**4. Cost post — regional rates**
Current: "As a rough guide, experienced game developers bill around $80–$150/hour in North America and Western Europe, $40–$70 in Eastern Europe, and $20–$45 in South and Southeast Asia."
Problem: a statistic with no source or date; an assistant cannot attribute it.
Rewrite: "Hourly rates for outsourced game development in 2026 run roughly $80–$150 in North America and Western Europe, $40–$70 in Eastern Europe and $20–$45 in South and Southeast Asia, according to [source, year] / based on [N] quotes Leekon Studio prepared or reviewed between [dates]."

**5. Cost post — introduction**
Current (95 words before a number): "'How much will my game cost?' is the first question almost every client asks us — and the honest answer, 'it depends', is useless on its own. So this post puts real numbers on it …"
Rewrite: "A mobile game costs between $10,000 and $500,000 or more to develop in 2026, depending mainly on scope. A playable prototype is $3,000–$10,000, a hyper-casual game $10,000–$40,000, a casual game $40,000–$150,000 and a mid-core game with online features $150,000–$500,000+. These are ranges for outsourced development, based on Leekon Studio's own quotes [and source]. The table below breaks them down."

**6. Studio-process post — definition section**
Current: "'Indie' isn't a budget size for us. It's a way of working. We choose our own projects, we keep the team small on purpose …"
Problem: answers "what it means to us", depends on context, cannot be lifted as a definition. The good definition is hidden in the FAQ at the bottom.
Rewrite the opening: "An indie Unity game studio is a small, independent team that funds and makes its own games using the Unity engine, without a publisher deciding what gets built. Because Unity builds for PC, Android, iOS and the web from one project, a team of a few people can ship on every major platform. At Leekon Studio that means …" Retitle the H2 "What is an indie Unity game studio?"

**7. Home stats**
Current (raw HTML): "0 Games built · 0 In production · 0K+ Players reached · 0fps Or it doesn't ship".
Rewrite: server-render real, sourced numbers as text, e.g. "[N] games in development · Layerfall playable on itch.io since [date] · 60 fps target on low-end Android". See H1 and H3.

### 5.3 Passage length

Third-party heuristics favour self-contained blocks of roughly 130–170 words; Google states content does not need to be chunked for AI. Section lengths here (code excluded): Pakistan post 68–166 words per H2, cost post 90–298, studio-process 71–129, optimization 20–190, patterns 68–164. Most sections sit below or inside the range and open with a direct statement, so no restructuring is needed. The two short optimization sections (8: 33 words, 10: 20 words plus code) would benefit from one more sentence stating the measurable effect.

---

## 6. Top 5 changes by impact

| # | Change | Finding | Effort |
|---|---|---|---|
| 1 | Align GitHub, itch.io and Instagram profiles with the name "Leekon Studio", add site backlinks, create LinkedIn company page and YouTube channel, update `SAME_AS` | C1, L2, L3 | 3–4 hours, no code beyond one array |
| 2 | Add a facts block and team section to `/about/` and a definitional first paragraph to `/`; add `founder`, `foundingDate`, `disambiguatingDescription` to `organizationLd` | H2, H4, M7 | Half a day |
| 3 | Substantiate or correct the released-games and 250K+ claims; add store URLs; server-render the stat values | H1, H3 | 1–2 hours of code, plus the decision |
| 4 | Add source links and first-party attribution to the cost and Unity posts; add named authors; set `updatedDate` | M1, M2, M3 | 2–3 hours |
| 5 | Put price/timeline bands on `/services/` as a table and rewrite the FAQ answers and the six passages in section 5.2 | H4, M4, M5 | 2–3 hours |

---

## 7. Could not verify

- Whether Vercel treats real AI-crawler IP ranges differently from spoofed user agents (tests were UA-only from a residential IP; no challenge observed, no Vercel Firewall/bot-protection config in the repo, but dashboard settings are not visible).
- Instagram profile existence and content (login wall).
- LinkedIn company page beyond two guessed slugs; Reddit mentions (blocked); Steam listing.
- Live brand SERP: Bing returned "no results" and DuckDuckGo a CAPTCHA to automated fetches; the "fitness company leads the brand query" statement rests on the prior internal report dated 1 Oct 2026.
- Actual citation presence in ChatGPT, Perplexity, Gemini or Copilot (no DataForSEO / LLM-mention tooling available). Platform scores are estimates.
- Bing Webmaster Tools and Google Search Console verification status.
- Founders, founding year, team size, and whether Lumen and Gridlock are publicly released — not stated anywhere I could reach.

---

## 8. Structured findings (for audit-data.json, category "AI Search Readiness")

```json
{
  "category": "AI Search Readiness",
  "score": 59,
  "subscores": {
    "crawler_access": 93,
    "citability": 62,
    "entity_brand": 22,
    "structure": 70,
    "multimodal": 45
  },
  "platform_scores": { "google_aio": 50, "chatgpt": 45, "perplexity": 50, "bing_copilot": 40 },
  "crawler_access": {
    "robots_ai_specific_rules": false,
    "allowed": ["OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "PerplexityBot", "Googlebot", "bingbot", "Applebot", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"],
    "blocked": [],
    "waf_challenge_detected": false,
    "ua_tested": 12,
    "identical_bytes_across_uas": true,
    "ssr": true
  },
  "llms_txt": "missing (404)",
  "rsl": "missing",
  "brand_mentions": {
    "wikipedia": "none",
    "wikidata": "none",
    "github": "personal account, studio not named",
    "itch": "profile 'leekonjk', studio not named, no backlink",
    "instagram": "unverified (login wall)",
    "linkedin": "not found at obvious slugs",
    "youtube": "no channel found",
    "reddit": "unverified (blocked)"
  },
  "findings": [
    { "id": "GEO-C1", "severity": "Critical", "title": "Brand entity not corroborated off-site; sameAs profiles do not name Leekon Studio; name collision with Guangzhou Leekon Fitness", "fix": "Rename/complete GitHub, itch.io, Instagram profiles with studio name and site link; create LinkedIn and YouTube; add disambiguatingDescription" },
    { "id": "GEO-H1", "severity": "High", "title": "250K+ players and two 'Released' games have no public listing or evidence", "fix": "Add store URLs or correct statuses and figures in src/data.ts" },
    { "id": "GEO-H2", "severity": "High", "title": "No named founders, authors, founding date or team size on site or in schema", "fix": "Team section on /about/, Person authors, founder/foundingDate in organizationLd" },
    { "id": "GEO-H3", "severity": "High", "title": "Home stats render as 0 in raw HTML (JS count-up)", "fix": "Server-render final values in src/pages/index.astro:127" },
    { "id": "GEO-H4", "severity": "High", "title": "Landing pages (/ , /about/, /services/) are slogan copy with no extractable facts, tables or question headings", "fix": "Definitional first paragraphs, facts block, price/timeline table, rewrites in geo.md section 5.2" },
    { "id": "GEO-M1", "severity": "Medium", "title": "Unsourced statistics in mobile-game-development-cost (0 external links)", "fix": "Cite Apple/Google fee pages; attribute rates to a survey or explicit first-party sample" },
    { "id": "GEO-M2", "severity": "Medium", "title": "Unity guides cite no primary documentation", "fix": "Add 4-6 docs.unity3d.com links per post; state tested Unity version" },
    { "id": "GEO-M3", "severity": "Medium", "title": "dateModified always equals datePublished; no updatedDate on any post; landing pages undated", "fix": "Use updatedDate; add dateModified to WebPage; visible 'last checked' lines" },
    { "id": "GEO-M4", "severity": "Medium", "title": "Question-style headings in only one of six posts", "fix": "Convert the headings that already answer a question" },
    { "id": "GEO-M5", "severity": "Medium", "title": "Several sections and the cost-post intro delay the answer", "fix": "Answer-first rewrites" },
    { "id": "GEO-M6", "severity": "Medium", "title": "Founding post is 251 words with no founding facts", "fix": "Expand with who/when/where; retitle" },
    { "id": "GEO-M7", "severity": "Medium", "title": "Schema gaps: no founder/foundingDate/AboutPage; BlogPosting author is unlinked Organization; hard-coded 'devlog' keyword", "fix": "Update src/seo.ts" },
    { "id": "GEO-L1", "severity": "Low", "title": "No explicit AI-crawler policy in robots.txt (all allowed by wildcard)", "fix": "Optional: explicit groups if a training opt-out is ever wanted" },
    { "id": "GEO-L2", "severity": "Low", "title": "Footer omits itch.io/LinkedIn/YouTube profile links", "fix": "Add with rel=me" },
    { "id": "GEO-L3", "severity": "Low", "title": "Showreel self-hosted only; no YouTube presence", "fix": "Upload to a studio YouTube channel" },
    { "id": "GEO-L4", "severity": "Low", "title": "Two FAQ answers duplicated between /game-studio-pakistan/ and the Pakistan blog post", "fix": "Replace with studio-specific questions" },
    { "id": "GEO-I1", "severity": "Info", "title": "/llms.txt 404 (optional, ignored by Google Search)", "fix": "See seo-agentic findings" },
    { "id": "GEO-I2", "severity": "Info", "title": "No RSL 1.0 licensing", "fix": "None required" },
    { "id": "GEO-I3", "severity": "Info", "title": "External statistics in the Pakistan post verified accurate against Express Tribune and TechJuice", "fix": "Use as the model for other posts" }
  ]
}
```
