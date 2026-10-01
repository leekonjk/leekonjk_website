# Content Quality and E-E-A-T Findings: leekon.studio

Audit date: 2026-10-02. Status: COMPLETE.
Scope: all 26 URLs in `leekon.studio-audit/data/urls.txt`, fetched live (HTTP 200 on all 26), cross-checked against source in `src/`.
Framework: Google Quality Rater Guidelines (11 Sep 2025 version). E-E-A-T weights are this skill's internal model, not Google's.

## Scores

| Measure | Score |
|---|---|
| **Content Quality (category score)** | **44 / 100** |
| E-E-A-T composite (weighted) | 33 / 100 |
| Experience (20%) | 45 / 100 |
| Expertise (25%) | 50 / 100 |
| Authoritativeness (25%) | 15 / 100 |
| Trustworthiness (30%) | 25 / 100 |
| AI citation readiness | 58 / 100 |
| Templated metadata (`metadata_template.py`) | site_risk low, templated_ratio 0.0, no shared CTA phrases |

Why the score is low despite good writing: the prose is clean, readable, technically accurate and well sourced where it cites anything. The score is held down by trust. The site presents a portfolio, a player count and a client track record that nothing on or off the site supports, and no named human appears anywhere.

## Method

- Live fetch: `render_page.py --mode never` for all 26 URLs, about 1 s apart. No page is an SPA shell.
- Word counts: "Main" = visible text inside `<main>` on the live page, excluding nav, footer, forms and code blocks (includes related-post cards and CTAs). "Body" for articles = markdown prose + code + FAQ answers from source, which is the unique content.
- Readability: Flesch Reading Ease (FRE) and Flesch-Kincaid Grade (FKGL) on live `<p>`/`<li>` text.
- Duplication: 4-word shingle Jaccard and containment between every pair of live pages.
- External checks: the studio's own linked profiles (`leekonjk.itch.io`, `github.com/leekonjk`, both in the Organization `sameAs`) and three sources cited in the Pakistan post.
- Bundled `content_quality.py` on eight pages: 0 filler hits, 0 AI-pattern hits, overall 70 to 88.

## Per-page word counts

| URL | Page type | Main words (live) | Body words (unique) | Floor | Result | FRE / FKGL |
|---|---|---|---|---|---|---|
| / | Homepage | 662 | n/a | 500 | Pass (about 250 is game-card and tag text) | 65 / 7.0 |
| /about/ | About | 245 | n/a | 400 | Below | 76 / 5.9 |
| /services/ | Service | 607 | n/a | 800 | Below | 65 / 8.0 |
| /contact/ | Contact | 233 | about 35 unique (rest is the shared FAQ) | n/a | Thin, 85% shared with /services/ | 76 / 6.6 |
| /work/ | Category/listing | 173 | n/a | 400 | Below | 61 / 7.0 |
| /game-studio-pakistan/ | Location (primary) | 628 | about 300 prose + 6 FAQs | 600 | Pass, borderline | 58 / 8.6 |
| /games/layerfall/ | Product | 274 | n/a | 300 to 400 | Below | 76 / 6.2 |
| /games/void-drift/ | Product | 236 | n/a | 300 to 400 | Below | 65 / 7.4 |
| /games/emberfall/ | Product | 226 | n/a | 300 to 400 | Below | 66 / 7.2 |
| /games/lumen/ | Product | 233 | n/a | 300 to 400 | Below | 72 / 6.5 |
| /games/gridlock/ | Product | 214 | n/a | 300 to 400 | Below | 66 / 6.9 |
| /games/nova-post/ | Product | 225 | n/a | 300 to 400 | Below | 63 / 8.1 |
| /blog/ | Listing | 424 | n/a | 400 | Pass (all card text) | 57 / 9.0 |
| /blog/category/guides/ | Category | 220 | about 25 unique intro | 400 | Below | 49 / 11.0 |
| /blog/category/studio/ | Category | 161 | about 25 unique intro | 400 | Below | 61 / 9.1 |
| /blog/indie-game-studios-pakistan-2026/ | Blog post | 1,482 | 1,230 (905 prose + 325 FAQ) | 1,500 | Slightly below | 61 / 8.0 |
| /blog/indie-unity-game-studio-how-leekon-builds-games/ | Blog post | 1,218 | 961 (874 + 87) | 1,500 | Below | 68 / 7.6 |
| /blog/mobile-game-development-cost/ | Blog post | 1,537 | 1,324 (1,059 + 265) | 1,500 | Slightly below | 59 / 8.4 |
| /blog/starting-leekon-studio/ | Blog post | 446 | **198** | 1,500 | **Thin** | 68 / 7.2 |
| /blog/unity-game-design-patterns/ | Blog post | 1,534 (code excluded) | 1,970 (985 prose + 682 code + 303 FAQ) | 1,500 | Pass | 61 / 8.4 |
| /blog/unity-mobile-optimization-60-fps/ | Blog post | 1,637 | 1,489 (1,188 + 60 + 241) | 1,500 | Pass (at floor) | 56 / 9.3 |
| /devlog/ | Listing | 381 | n/a | 400 | Borderline | 66 / 10.0 |
| /devlog/finding-the-fun/ | Devlog post | 382 | **227** | 1,500 | **Thin** | 75 / 5.5 |
| /devlog/layerfall-co-op-extraction-devlog/ | Devlog post | 973 | 768 (631 + 137) | 1,500 | Below (fine for a devlog) | 76 / 6.3 |
| /devlog/game/layerfall/ | Hub | 145 | 1 entry | 400 | Below | 70 / 6.8 |
| /devlog/game/studio/ | Hub | 187 | 1 entry | 400 | Below | 77 / 5.4 |

Word count is not a ranking factor. These floors are coverage checks. A 770-word devlog with real detail is fine; a 198-word founding story with no founder in it is not.

Status of the two items from `docs/seo-report-2026-10.md`:
- Two posts under 300 words: **still true.** `starting-leekon-studio` is 198 body words, `finding-the-fun` is 227.
- Game pages lacking real screenshots: **still true, and worse than described.** Five of six game pages show literal placeholder tiles ("Key art — coming soon", "Screenshot 01", "Screenshot 02") and have zero `<img>` in main content. See C1.

---

## Findings

### C1. Critical: five of the six games, and the homepage stats, look like template placeholders published as fact

Evidence:
- `src/data.ts` line 3: `// All titles/numbers below are placeholders: swap in your real games.` The games array and the `stats` array sit under that comment.
- The studio's own itch.io profile (linked in `sameAs`) lists exactly one game: LayerFall. The founder's GitHub profile lists Layerfall, an isometric zombie survival mobile game, a game-jam game on the theme "countdown", and a Temple Run clone. None of Void Drift, Emberfall, Lumen, Gridlock or Nova Post appears on either profile.
- https://leekon.studio/games/lumen/ and https://leekon.studio/games/gridlock/ carry a "Released" badge, "Status Released", "Year 2025", and VideoGame JSON-LD with `"creativeWorkStatus":"Published"`. Neither has a store link, download, screenshot or trailer. The CTA reads: "Store links are on the way — until then, drop us a line and we'll send you a build directly."
- Feature copy states specifics as fact: "60 hand-built chambers", "300 handcrafted levels ... Every puzzle authored and difficulty-tested by humans", "a global time-attack board".
- https://leekon.studio/games/nova-post/: "The jam build found a small devoted audience, and the prototype still gets played in the studio on Fridays ... free forever." No jam is named, no link to the build.
- Homepage stats (live HTML `data-count` values): "6 Games built", "3 In production", "250K+ Players reached". With one unreleased game published two days ago on itch.io, 250K+ players has no visible basis.
- The claims are repeated in body copy and metadata: homepage hero "Six worlds and counting"; /work/ "Everything we've shipped"; the /work/ meta description "Play indie games by Leekon Studio: Layerfall, Void Drift, Emberfall, Lumen, Gridlock and more"; the blog post "How Leekon Builds Games" says "our released games Lumen and Gridlock"; the site-tour video description says "six games".

Why it matters: the QRG treat inaccurate or misleading information about who is behind a site and what they have done as a direct Trust failure, and Trust is the factor the other three support. A prospective client who asks for the "released" Gridlock build, or a journalist who looks for Lumen, finds nothing. This also undermines the true and interesting story (C2).

I could not prove these games do not exist as private prototypes. The source comment, the missing store pages and the studio's own profiles all point the same way.

Fix:
1. If the five titles are not real projects, remove them from `games` in `src/data.ts`, which removes the five `/games/*` pages, their VideoGame schema, and the homepage/work/footer entries. Redirect the five URLs to `/work/`.
2. If some are real concepts, keep them but set status to a new "Concept" label, drop "Released" and the year, change `creativeWorkStatus`, remove counts that are not yet true ("60 chambers", "300 levels"), and replace the "Screens" placeholder tiles with nothing until art exists.
3. Replace the placeholder portfolio with the real one from the GitHub profile: the zombie survival mobile game, the "countdown" jam game (name the jam, link the build), with real screenshots.
4. Delete the "250K+ Players reached" stat, and correct "6 Games built" and "3 In production" to true numbers. Fix "Six worlds and counting", "Everything we've shipped", the /work/ meta description, the `siteTour` description, and the "released games Lumen and Gridlock" sentence in `indie-unity-game-studio-how-leekon-builds-games.md`.

### C2. Critical: no named person anywhere on the site

Evidence:
- Every post byline is "By Leekon Studio"; the author box reads "Written by Leekon Studio". BlogPosting JSON-LD has `"author":{"@type":"Organization","name":"Leekon Studio"}`. `<meta name="author" content="Leekon Studio">` on every page.
- https://leekon.studio/about/ is 245 words of principles. It says "Small team" and "everyone on the team" but names nobody, shows no photo, and gives no founding date, team size or background. Its meta description promises "Meet the studio".
- The blog post titled "why we started Leekon" (198 words) never says who started it, when, or why in concrete terms.
- Off site, the people are public: the itch.io page credits "Developed by Mustafa Riaz & Mohees Ahmed", supervised at COMSATS University Islamabad, Wah Campus, as a BS Software Engineering final-year project.

Why it matters: Expertise and Experience are assessed for the content creator. An anonymous "studio" voice gives a rater nothing to assess, and anonymity is one of the QRG's listed markers of low-quality AI content ("no author attribution or expertise signals").

Fix:
1. Add a "Team" section to /about/ with each person's name, role, a real photo, two or three lines of background, and links (GitHub, itch.io, LinkedIn). Add founding year and team size.
2. Set `author` in each post's frontmatter to the person who wrote it. In `PostPage.astro` emit `author` as a `Person` with `url` pointing to their bio anchor or an `/about/#name` section, and `sameAs` to their profiles.
3. Tell the real origin story. A final-year project at COMSATS that became a studio, with a named supervisor and a co-developer, is a specific, verifiable, first-hand account. It is a far stronger E-E-A-T asset than the generic copy it would replace.

### H1. High: service and client claims with no supporting evidence

Evidence:
- /services/: "Launch — Store pages, certification, release builds, day-one patch. We've been through the gauntlet before." "Co-development — A dedicated Leekon crew slots into your team as a feature, porting, or LiveOps squad", "Dedicated developers", "Scale up or down monthly".
- FAQ (on /services/ and /contact/): "we slot in as a feature team, a porting team, or the crew that carries a build through certification and launch".
- /blog/mobile-game-development-cost/: "the first question almost every client asks us", and budget ranges "based on our own quotes and what we see across the industry".
- /blog/category/business/ and other category pages: "Every post here comes out of real production work."
- There is no client name, testimonial, case study, shipped store title or review anywhere on the site. The founder's GitHub profile describes the business as "leekon.studio — freelance".

Fix: either back each claim with evidence (a named or anonymised case study with scope, duration and outcome; a client quote; a link to a shipped build) or rewrite to what is true today. For example: "We are a two-person Unity team. So far we have built Layerfall (co-op, Unity Relay networking) and [X]. We take one client prototype at a time." Remove "certification", "LiveOps squad" and "scale up or down monthly" unless they have been done. In the cost post, replace "based on our own quotes" with cited sources for the ranges, or state plainly that they are estimates.

### H2. High: no privacy policy or terms, on a site that collects personal data

Evidence: `grep -ri "privacy|terms of service|cookie"` across `src/` and `public/` returns nothing. /contact/ posts name, email and message to `/api/contact` (sent through Resend). The footer has a subscribe link (`/blog/#subscribe`). No policy link exists in the header, footer or form.

Fix: publish `/privacy/` (what is collected, the Resend processor, retention, a contact for deletion) and link it in the footer and under the contact form. Add a short terms or "how we work with clients" page if client work is sold through the site.

### H3. High: thin, overlapping "studio" content

Evidence:
- `starting-leekon-studio` (198 words) and `finding-the-fun` (227 words) are still thin.
- The same three principles and the same sentences recur across pages. "Progress you can play beats progress you're told about" appears on /about/, in `starting-leekon-studio` and in `how-leekon-builds-games`. "Scope is the ... boss battle" appears on the same three. "telephone game" appears on the homepage, /about/, the footer (every page) and the how-we-build post. "small on purpose" appears on three pages. "Find the fun first" appears on five.
- `how-leekon-builds-games` Step 1 restates `finding-the-fun` nearly paragraph for paragraph ("Polished art makes an average mechanic *feel* better in a playtest ... nowhere for boredom to hide ... it only cost us a week to find out").
- Four URLs (/about/, `starting-leekon-studio`, `how-leekon-builds-games`, `finding-the-fun`) cover one idea with no new facts between them.

Fix: merge `starting-leekon-studio` into /about/ as the founding story and 301 the post. Keep `how-leekon-builds-games` as the single process article, and rewrite `finding-the-fun` as an actual devlog: one named prototype, what was built in the week, what testers did, what was killed, with a grey-box screenshot or GIF. Vary or delete the repeated aphorisms.

### H4. High: game pages under the product floor and visibly unfinished

Evidence: all six `/games/*` pages are 214 to 274 words against a 300 to 400 floor. Five have no image in main content and render the placeholder tiles named above. Each has a "Behind [Game]" devlog rail with no entries except Layerfall. Only /games/layerfall/ has real art (4 images) and a store link.

Fix: after C1 is resolved, bring each remaining game page to 400+ words with real content: current build state, what is playable today, controls, team credits, engine and networking stack, a dated changelog, and at least three real screenshots. For Layerfall, see M4.

### M1. Medium: Layerfall is described differently on the site and on itch.io, and art credit is missing

Evidence:
- Site (/games/layerfall/, the devlog): climbers, torches and lanterns, loot left behind "for the next crew to find".
- itch.io page: "There are no swords here. No guns. Your only tools are artifacts: rune-etched relics with strange powers", "Candlelit Dungeons", online co-op with join codes.
- The site never mentions the artifact system, which is the game's actual hook, or the networking model.
- itch.io credits "Environment Art: POLYGON Dungeons by Synty Studios" and discloses "AI Assisted, Code, Graphics". The site says "The team designs, codes and draws its own games" (/game-studio-pakistan/) and "We design, code, and art our own titles" (/about/), with no asset or AI credit.

Fix: align the two descriptions and lead with the no-weapons artifact mechanic on the site. Add a credits block to /games/layerfall/ (developers, supervisor, Synty asset pack, tools). Soften "draws its own games" to something accurate. If cover or key art is AI-assisted, say so in the credits.

### M2. Medium: location claim is not corroborated

Evidence: the site says "Islamabad" on every page and in Organization and ProfessionalService schema. The founder's GitHub profile says "Based: Wah Cantt, Pakistan" and the itch.io page says "COMSATS University Islamabad, Wah Campus". There is no street address, phone number or map on the site.

I could not verify where the studio operates. If it is Wah Cantt, the "Islamabad" positioning on /game-studio-pakistan/ and in the planned Google Business Profile needs to match reality, or the profile risks suspension and the page reads as a doorway.

Fix: state the true base (for example "Wah Cantt, near Islamabad" or a service-area description), keep it identical across the site, schema, GitHub, itch.io and any business profile, and add whatever real contact detail can be published.

### M3. Medium: dates and freshness signals are unreliable

Evidence:
- `dateModified` equals `datePublished` on every post, and no post sets `updatedDate`, although git shows edits after publication (for example `mobile-game-development-cost.md`: pubDate 2026-09-29, edited twice on 2026-10-01).
- Several `pubDate` values are earlier than the file's first appearance in the repository: `starting-leekon-studio` 2026-06-18 (first commit 2026-07-21), `finding-the-fun` 2026-07-02 (2026-07-21), `unity-mobile-optimization-60-fps` 2026-09-15 (2026-09-29), `layerfall-co-op-extraction-devlog` 2026-09-22 (2026-10-01). I could not verify from git alone when each went live.
- Three posts totalling about 4,200 words share one publication date, 2026-10-01. All eight content files were last edited that day.
- Game pages and /about/ show no date at all. Lumen and Gridlock say "2025" and Nova Post "2024", which predates everything else known about the studio.

Fix: set `pubDate` to the real first-publication date, set `updatedDate` whenever a post changes (the template already renders "Updated" and passes `modifiedTime`), and space future posts out. Add a "last updated" line to each game page.

### M4. Medium: little first-hand evidence in the guides

Evidence:
- /blog/unity-mobile-optimization-60-fps/ opens "This is the checklist we run on our own Unity games" but contains no measurement from any game: no device model, no before/after frame time, no Profiler or Frame Debugger screenshot. All twelve tips are standard Unity guidance. They are accurate (I checked the 30 FPS mobile default, `vSyncCount` behaviour, ASTC, IL2CPP/ARM64, SRP Batcher default).
- /blog/unity-game-design-patterns/ has correct code and four original SVG diagrams, but no example from Layerfall or any Leekon project.
- /blog/mobile-game-development-cost/ gives hourly rates ("$80–$150/hour in North America ... $20–$45 in South and Southeast Asia"), the "30–50% of a mobile game budget" art share and "15–20% ... per year" LiveOps figure with no source and zero external links.
- "We test on real low-end Android phones" appears on three pages; no phone is ever named.
- The Layerfall devlog is the strongest first-hand piece: it explains design reasoning and has two real screenshots. It still has no numbers, build notes or dated progress.

Fix: add one concrete, dated result to each guide. For example a Profiler capture from Layerfall with draw calls before and after static batching on a named device; the event-channel or state-machine class actually used in Layerfall; a real (anonymised) prototype quote with its line items. Cite sources for every market figure in the cost post. Name the test devices.

### M5. Medium: duplicated FAQ blocks and overlapping hub pages

Evidence:
- /contact/ shares 85% of its 4-word shingles with /services/: both render the same five-question FAQ and both emit FAQPage schema for it.
- /game-studio-pakistan/ and /blog/indie-game-studios-pakistan-2026/ both answer "What is considered an indie game studio?" and "How many game studios are there in Pakistan in 2026?" with near-identical text and FAQPage schema on both.
- /blog/category/guides/ shares 79% of its content with /blog/; /blog/category/studio/ 71%; /devlog/game/studio/ 61% with /devlog/. /devlog/game/layerfall/ and /devlog/game/studio/ each list a single entry. /blog/category/business/ is correctly `noindex` because it has one post; the other thin hubs are indexable.

No harmful duplication was found among the six game pages (pairwise Jaccard 0.01 to 0.13) or between /game-studio-pakistan/ and the homepage (0.11) or /about/ (0.01). The Pakistan page is not a doorway on content grounds: its prose is unique and it shares only the game cards and four service blurbs with the homepage.

Fix: keep the FAQ and its schema on /services/ only and link to it from /contact/. Keep the two definitional questions on the blog post and leave the studio-specific ones on /game-studio-pakistan/. Apply the same single-entry `noindex` rule to devlog game hubs and to any category with fewer than three posts until they fill out.

### L1. Low: service, about and listing pages below coverage floors

/services/ 607 words (floor 800), /about/ 245 (400), /work/ 173 (400). The service descriptions are one sentence each. Fix: expand each of the four services with what is delivered, a typical timeline, the tools used and one real example. /about/ grows naturally once the team section from C2 is added.

### L2. Low: AI-typical phrasing in the older copy

The bundled scorer found no AI-pattern or filler hits. Reading by hand, the older copy (homepage, /about/, services, `starting-leekon-studio`, `finding-the-fun`, the cost post) leans on slogans and contrast constructions with heavy em-dash use (10 to 18 per 1,000 words): "not the feature list, not the monetisation deck — the ten seconds of play", "Cut ruthlessly, ship proudly", "Polish is a lie detector's worst enemy". The three posts dated 2026-10-01 have none and read plainly. The underlying issue is not style but the absence of specifics: names, numbers, dates and devices. Fix: replace slogans with facts as the other findings are addressed.

### L3. Low: homepage stats render as "0" without JavaScript

The live HTML contains `<span data-count="250">0</span>`, so a non-rendering crawler or AI fetcher reads "0 Games built ... 0 K+ Players reached". Fix: server-render the final number and animate from it, after correcting the numbers per C1.

### L4. Low: metadata details

- /games/layerfall/ meta description is 175 characters (truncates).
- /games/void-drift/ meta description reads "Void Drift is a arcade racer indie game" (article error from the template in `src/pages/games/[slug].astro`).
- `metadata_template.py` flags `brand_suffix_in_description` (low) on 10 pages, including all six game pages, whose descriptions all open "[Title] is a [genre] indie game made in Unity by Leekon Studio." This is a shared template, not yet a risk at six pages.
- `starting-leekon-studio` is titled "Devlog 001" but lives in the blog, not the devlog.

### Info: what is working

- All three external statistics I checked in the Pakistan post match their sources: "over 240 studios" (Express Tribune), "50.9 million mobile gamers", "40% ... 1-10 people" and "80% ... simulation" (TechJuice/Tenjin), and Playdew's "over 20 titles with more than 7 million downloads" and 2010 start (80.lv). The post also says plainly "anyone who gives you a 'top 10' is giving an opinion" and discloses "(that's us)".
- Readability is good throughout (FRE 49 to 77, mostly grade 6 to 9).
- No duplicate titles; descriptions are unique; templated-metadata risk is low.
- Posts show a visible byline, date and reading time, and have FAQ sections, tables, numbered lists and question-style headings that are easy to quote.
- Layerfall has real key art, three captioned screenshots and a working itch.io link.
- Keyword use is natural; no stuffing found.

## AI citation readiness: 58 / 100

Strengths: direct question headings with one-paragraph answers, FAQPage and BlogPosting schema, a cost table and a pattern-to-problem table, sourced statistics in the Pakistan post, clear heading hierarchy.

Gaps: organisation-only authorship; unsourced numbers in the cost post (the page most likely to be quoted); `dateModified` never updated; stats invisible without JavaScript; entity facts that conflict across the site, itch.io and GitHub (game list, location, team), which makes the studio harder for a model to describe confidently.

## Could not verify

- Whether Void Drift, Emberfall, Lumen, Gridlock and Nova Post exist in any form. Evidence says placeholders; only the owner can confirm.
- The "250K+ players" figure and any client engagements.
- The studio's actual operating location (Islamabad versus Wah Cantt).
- True first-publication dates of posts (git history is the only evidence I had).
- External reputation: reviews, press and backlinks were out of scope here. The internal report estimates 3 to 5 referring domains.
- The Instagram profile (not fetched).
- Whether blog cover images or Layerfall key art are AI-generated; itch.io discloses AI assistance for "Code, Graphics".

## Priority order

1. C1: remove or relabel placeholder games and stats.
2. C2: named people, bios, Person authorship.
3. H1: evidence for or removal of client and launch claims.
4. H2: privacy policy.
5. H3, H4: consolidate studio posts; rebuild game pages around real material.
6. M1 to M5, then L1 to L4.

## Structured findings (for audit-data.json, category "Content Quality")

```json
{
  "category": "Content Quality",
  "score": 44,
  "eeat": { "experience": 45, "expertise": 50, "authoritativeness": 15, "trustworthiness": 25, "composite": 33 },
  "ai_citation_readiness": 58,
  "templated_metadata": { "site_risk": "low", "templated_ratio": 0.0, "shared_cta_phrases": {} },
  "pages_checked": 26,
  "findings": [
    { "id": "C1", "severity": "Critical", "title": "Placeholder games and stats published as fact", "urls": ["/", "/work/", "/games/lumen/", "/games/gridlock/", "/games/nova-post/", "/games/void-drift/", "/games/emberfall/"], "evidence": "src/data.ts line 3 says titles/numbers are placeholders; itch.io lists only LayerFall; Lumen and Gridlock marked Released with creativeWorkStatus Published and no store link; homepage stat 250K+ Players reached", "fix": "Remove or relabel the five titles, delete or correct the stats, fix dependent copy and schema" },
    { "id": "C2", "severity": "Critical", "title": "No named person, bio or Person author anywhere", "urls": ["/about/", "/blog/*", "/devlog/*"], "evidence": "Byline and JSON-LD author are the Organization 'Leekon Studio' on all 8 posts; /about/ names nobody", "fix": "Add team section with names, roles, photos, links; per-post Person authors" },
    { "id": "H1", "severity": "High", "title": "Unsupported client, launch and certification claims", "urls": ["/services/", "/contact/", "/blog/mobile-game-development-cost/"], "evidence": "'We've been through the gauntlet before'; 'dedicated Leekon crew'; 'based on our own quotes'; no case study or testimonial on site", "fix": "Add evidence or rewrite to current reality" },
    { "id": "H2", "severity": "High", "title": "No privacy policy or terms despite contact form", "urls": ["/contact/"], "evidence": "No privacy/terms/cookie text in src or public; form posts name and email to /api/contact", "fix": "Publish /privacy/ and link it in footer and form" },
    { "id": "H3", "severity": "High", "title": "Thin and overlapping studio content", "urls": ["/blog/starting-leekon-studio/", "/devlog/finding-the-fun/", "/about/", "/blog/indie-unity-game-studio-how-leekon-builds-games/"], "evidence": "198 and 227 body words; identical sentences reused across 3 to 5 pages", "fix": "Merge founding post into /about/, rewrite finding-the-fun as a real devlog" },
    { "id": "H4", "severity": "High", "title": "Game pages below product floor with placeholder screenshot tiles", "urls": ["/games/*"], "evidence": "214 to 274 words; 5 of 6 render 'Key art — coming soon / Screenshot 01 / Screenshot 02' with zero images", "fix": "400+ words and 3+ real screenshots per remaining game" },
    { "id": "M1", "severity": "Medium", "title": "Layerfall described inconsistently; asset and AI credits missing", "urls": ["/games/layerfall/", "/about/", "/game-studio-pakistan/"], "evidence": "itch.io: artifacts replace weapons, Synty environment art, AI-assisted disclosure; site: 'draws its own games', no credits", "fix": "Align copy, add credits block" },
    { "id": "M2", "severity": "Medium", "title": "Islamabad location not corroborated", "urls": ["sitewide"], "evidence": "GitHub profile says Wah Cantt; no street address or phone on site", "fix": "State true base consistently everywhere" },
    { "id": "M3", "severity": "Medium", "title": "Unreliable dates", "urls": ["/blog/*", "/devlog/*"], "evidence": "dateModified equals datePublished on all posts despite later edits; four pubDates precede first git commit of the file; three posts dated 2026-10-01", "fix": "Real pubDate, set updatedDate, pace publishing" },
    { "id": "M4", "severity": "Medium", "title": "Guides lack first-hand evidence and sources", "urls": ["/blog/unity-mobile-optimization-60-fps/", "/blog/mobile-game-development-cost/", "/blog/unity-game-design-patterns/"], "evidence": "No measurements, device names or project examples; cost post has zero external links for rates and percentages", "fix": "Add own data, screenshots, named devices and citations" },
    { "id": "M5", "severity": "Medium", "title": "Duplicated FAQ blocks and thin hub pages", "urls": ["/contact/", "/services/", "/game-studio-pakistan/", "/blog/category/*", "/devlog/game/*"], "evidence": "/contact/ 85% contained in /services/; same FAQ schema on two pages twice over; hubs with one entry are indexable", "fix": "One home per FAQ; noindex hubs with fewer than three entries" },
    { "id": "L1", "severity": "Low", "title": "Services, about and work pages below coverage floors", "urls": ["/services/", "/about/", "/work/"], "evidence": "607/800, 245/400, 173/400 words", "fix": "Expand with deliverables, timelines, examples" },
    { "id": "L2", "severity": "Low", "title": "Slogan-heavy phrasing in older copy", "urls": ["/", "/about/", "/blog/starting-leekon-studio/", "/devlog/finding-the-fun/"], "evidence": "10 to 18 em dashes per 1,000 words; repeated aphorisms; tool found 0 AI-pattern hits", "fix": "Replace slogans with specifics" },
    { "id": "L3", "severity": "Low", "title": "Homepage stats render as 0 without JavaScript", "urls": ["/"], "evidence": "<span data-count=\"250\">0</span>", "fix": "Server-render final values" },
    { "id": "L4", "severity": "Low", "title": "Metadata details", "urls": ["/games/layerfall/", "/games/void-drift/"], "evidence": "175-char description; 'a arcade racer'; brand_suffix_in_description on 10 pages", "fix": "Trim, fix article, vary game description template" }
  ]
}
```
