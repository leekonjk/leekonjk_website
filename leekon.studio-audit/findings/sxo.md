# Search Experience (SXO) findings: leekon.studio

Date: 2 October 2026. Status: complete.

**How SERPs were observed.** Every SERP below was read through a web search tool backed by a US index, not Google.com.pk, on 2 Oct 2026. Each query returned 9 or 10 organic links. Positions are approximate; ads, People Also Ask, local/map packs, AI Overviews and related searches were not visible. Treat page-type mix as reliable and exact rank order as indicative.

**How pages were read.** The 8 Leekon pages scored here were fetched with `render_page.py --mode auto` (all returned 200, none detected as SPA, so raw HTML was used). Source was read but not modified.

**The SXO Gap Score is separate from the SEO Health Score.**

---

## 1. Headline

Three of the five keyword groups in the studio's map point a page at a query where that page type does not appear on page 1 at all. No amount of on-page tuning fixes that; the page type or the target has to change.

| # | Finding | Severity |
|---|---|---|
| F1 | `/services/` is aimed at "Unity game development Pakistan" and "hire Unity developer"; those SERPs are job boards, marketplaces and directories | Critical |
| F2 | `/work/` is aimed at "indie games made in Unity"; that SERP is listicles and itch.io/IndieDB tag pages, 0 studio portfolios | Critical |
| F3 | Proof claims on the live site cannot be verified and conflict with the only Leekon asset that ranks for the brand | Critical |
| F4 | Geo queries reward root homepages, social profiles and listicles; `/game-studio-pakistan/` is an inner page with no local-page elements | High |
| F5 | Four to five pages compete for the same "indie (Unity) game studio (in) Pakistan" phrases | High |
| F6 | Brand SERP: correct page type, missing entity signals | High |
| F7 | "indie Unity game studio" (global) is not a homepage SERP | High |
| F8 | `/contact/` title targets "Hire a Unity Game Developer" with a 179-word form page | High |
| F9 | `/services/` has no price signal, case study, testimonial or team, which is what the ranking directories display | High |
| F10 | The Pakistan "listicle" post is an explainer with a 5-item list; ranking listicles name 10 to 18+ studios | Medium |
| F11 | Cost post is the right type but about one fifth the depth of the top result and has no named author | Medium |
| F12 | Player journey dead-ends: 5 of 6 games have no play/wishlist link | Medium |
| F13 | Student / job-seeker intent is the largest share of "Unity game development Pakistan" and the least served persona | Medium |
| F14 | Small on-page items (stats render as 0 without JS, FAQPage placement, "Book a call" label) | Low |
| F15 | The two Unity tutorials are type-aligned; Medium and LinkedIn Pulse rank for the same topics | Info |
| F16 | itch.io profiles rank for "indie game studio Pakistan" queries | Info |

---

## 2. SERP observations by keyword group

Page types use the 8-type taxonomy (Landing, Blog Post, Product, Hybrid, Service, Comparison, Local, Tool). Formats the taxonomy does not name (directory, job board, social profile, forum, marketplace) are labelled as such.

### Group A: "indie Unity game studio", "Leekon Studio" (mapped to `/`)

**"indie Unity game studio"** (9 results)

| Result | Format |
|---|---|
| facebook.com/IndieGamesStudio | Social profile |
| unity.com/solutions/indie | Vendor landing page |
| thegamer.com "Best Indie Games Made With Unity" | Listicle (Comparison) |
| gamestudio.n-ix.com "Top Unity Game Studios" | Listicle (Comparison) |
| discussions.unity.com "How to start an indie game studio" | Forum |
| gamestudio.n-ix.com "Top 15 Unity Game Development Companies" | Listicle (Comparison) |
| youtube.com "Indie Studio" channel | Video / social |
| indiedb.com/engines/unity/games | Directory |
| bogiegames.com "Top 11 Unity Game Development Companies" | Listicle (Comparison) |

Consensus: listicle 4/9 (44%), social/video 2/9, directory 1, forum 1, vendor 1. Studio homepages: 0/9. Intent is fragmented between "who are the Unity studios" and "how do I become one".

**"Leekon Studio"** (10 results)

7 of 10 are Guangzhou Leekon Fitness (Alibaba x4, made-in-china x2, Facebook). Others: github.com/leekonjk/leekonjk (ours), archdaily.com "Leeko Studio", megacorepilates.com. leekon.studio itself is not in the link list. The search tool's own summary described leekon.studio as "a freelance game developer's portfolio website", wording that comes from the GitHub README (see F3).

### Group B: "game studio in Pakistan", "game studio Islamabad", "indie game studio Pakistan" (mapped to `/game-studio-pakistan/`)

**"game studio in Pakistan"** (9 results): Medium "Top 10" (listicle), revenuebase.ai "Top 18" (directory), Wikipedia "Evernew Studios" (a film studio, so "studio" is ambiguous), then homepages of Sablo Studio, Ah Game Studio, The Occess Studios, Game Tech Studio, Mizo Studio, and techousegames.com "Top 10" (listicle).
Consensus: studio **root homepages** 5/9 (56%), listicle/directory 3/9, encyclopedia 1. Inner landing pages: 0.

**"game studio Islamabad"** (10 results): Facebook pages x2 (GamePro Studio, Lads Game Studio), Medium "Top 10", revenuebase.ai directory, webdevelopmentislamabad.pk "Top 10 in Islamabad", then homepages of Gamotronix, Ah Game Studio (title "Mobile Game Development Islamabad"), we.R.play, Retro Game Studios, Interactive Game Studio.
Consensus: root homepages 5/10, listicle/directory 3/10, social 2/10. Inner landing pages: 0.

**"game development company Islamabad"** (9 results): ensun.io x3, Medium list, mustakbil.com company directory, Clutch gaming directory, webdevelopmentislamabad.pk list, Ah Game Studio homepage, techousegames list.
Consensus: directory/listicle 8/9 (89%), homepage 1/9.

**"indie game studio Pakistan"** (9 results): 80.lv Playdew feature (editorial), Medium "Top 10", Playdew homepage, Bold Aesthetic Creative Games homepage, M-LABS industry tracker (directory), Game Pixel Studio homepage, gamedev-ayaan.itch.io (itch profile), CB Insights compare page (directory), itch.io Pakistan Game Jam entries.
Consensus: root homepages 3/9, itch.io 2/9, directory 2/9, editorial 1, listicle 1.

### Group C: "Unity game development Pakistan", "hire Unity developer" (mapped to `/services/` + `/contact/`)

**"Unity game development Pakistan"** (9 results): LinkedIn jobs, generation.org news (Generation x Unity training programme), Glassdoor jobs x2, Indeed jobs x2, mustakbil.com jobs, Clutch "Top Unity Developers in Pakistan", one personal portfolio on github.io.
Consensus: **job boards 6/9 (67%)**, directory 1, news 1, personal portfolio 1. Service pages: 0.

**"Unity game development company Pakistan services"** (9 results): ensun.io x2, Clutch, Upwork PK, twine.net, themanifest.com, plus homepages of Ah Game Studio, GoalDiggers Studio, Codenex Studios.
Consensus: directory/marketplace 6/9 (67%), root homepages 3/9. Inner service pages: 0.

**"hire Unity developer"** (9 results): Bacancy, Juego Studios and Kevuru "hire Unity developers" pages (dedicated staff-augmentation landing pages), lemon.io, Fiverr Pro, Fiverr, Toptal (marketplaces), Unity Discussions "[FOR HIRE]" thread, KORE1 "How to hire Unity developers in 2026" guide.
Consensus: marketplaces 4/9 (44%), dedicated "hire X developers" landing pages 3/9, forum 1, guide 1.

**"hire Unity developer Pakistan"** (9 results): LinkedIn jobs x2, Glassdoor x4, Indeed, mustakbil.com jobs, Fiverr.
Consensus: job boards 8/9 (89%), marketplace 1/9. Service pages: 0.

**"Unity game development services"** (9 results): 8 dedicated service pages on established outsourcing studios (Innovecs, Chetu, Stepico, N-iX, Juego, iLogos, Brave Zebra, SDLC Corp), 1 listicle (Azumo).
Consensus: Service Page 8/9 (89%). This is the only query in the group where `/services/` is the right page type, and it is global and held by large firms.

### Group D: "indie games made in Unity" (mapped to `/work/` and `/games/*`)

10 results: itch.io tag pages x3, listicles x5 (300mind, Stepico, create-learn, gamedesignskills, ScreenRant), YouTube "Inspiring indie games made with Unity", IndieDB directory.
Consensus: listicle 5/10, storefront/directory tag pages 4/10, video 1/10. Studio portfolio pages: 0.

### Group E: long-tail blog

| Query | What ranks | Consensus |
|---|---|---|
| mobile game development cost | Kevuru, Game-Ace, RetroStyle, TekRevol, TrangoTech, iLogos, Koderspedia, 8ration, NGS | Blog Post 9/9 (100%), all from outsourcing studios |
| unity mobile optimization 60 fps | GitHub repo, Microsoft Learn archive, Medium, unity.com how-to, Unity blog, Unity Discussions, generalistprogrammer.com, metabulagames.com, an itch.io game | Tutorial/blog 6/9, repo 1, forum 1 |
| unity game design patterns | Medium, LinkedIn Pulse "Top 7 Design Patterns", unity.com e-book, Unity-Technologies GitHub demo, gamedevbeginner.com, habrador.com, munnica.com, itch.io forum, Scribd | Tutorial/blog 6/9 |
| indie game studios pakistan 2026 | ProPakistani (CEGA investor summit news), revenuebase.ai, Medium "Top 10", mimigames.games "Best Mobile Game Studios in Pakistan 2026", Ah Game Studio homepage, Game Pixel Studio homepage, techousegames "Top 5", two itch.io pages | Listicle/directory 4/9, homepages 2/9, itch 2/9, news 1 |
| how much does it cost to hire a Unity developer in Pakistan | Upwork x2, Fiverr, Indeed, alliancerecruitmentagency, salaryexpert, payscale, moldstud x2, abbacustechnologies | Marketplaces and salary data; no Pakistani studio with first-hand numbers |
| how to start an indie game studio in Pakistan | 80.lv, LinkedIn Pulse, Wikipedia "Video games in Pakistan", phantomcave.com, mimigames, itch.io posts x4, dev.to | No dedicated Pakistan how-to guide on page 1 |

---

## 3. Page-type mismatch table

| Keyword | Leekon page | Leekon page type | SERP dominant type (share) | Severity | Best-fit existing page | New page type needed? |
|---|---|---|---|---|---|---|
| Unity game development Pakistan | `/services/` | Service | Job board (67%) | **CRITICAL** | None. Drop as a service target | No. Do not chase; optional careers note (F13) |
| hire Unity developer Pakistan | `/services/` + `/contact/` | Service + form | Job board (89%) | **CRITICAL** | None | No |
| hire Unity developer | `/services/` + `/contact/` | Service + form | Marketplace (44%) + "hire X developers" landing (33%) | **CRITICAL** for `/contact/`, HIGH for `/services/` | `/services/` | Not now. A staff-aug landing page only makes sense with named developers and rates |
| indie games made in Unity | `/work/` | Portfolio index (nearest: Hybrid) | Listicle (50%) + itch/IndieDB tag pages (40%) | **CRITICAL** | None | Presence comes from itch.io tags, not a Leekon page |
| indie Unity game studio | `/` | Hybrid (studio homepage) | Listicle (44%), fragmented | HIGH | `/` (long term only) | No. Get onto the listicles |
| game studio Islamabad | `/game-studio-pakistan/` | Service/Hybrid with geo copy | Root homepage (50%) + social (20%) + list (30%) | HIGH | `/game-studio-pakistan/` once it is a true Local page | Convert, do not add |
| game development company Islamabad | `/game-studio-pakistan/` | as above | Directory/listicle (89%) | HIGH | None | Listings, not pages |
| Unity game development company Pakistan (services) | `/services/` | Service | Directory (67%) + root homepage (33%) | HIGH | `/services/` | Listings first |
| game studio in Pakistan | `/game-studio-pakistan/` | Service/Hybrid with geo copy | Root homepage (56%) + list (33%) | MEDIUM | `/` and `/game-studio-pakistan/` both plausible; pick one (F5) | No |
| indie game studio Pakistan | `/game-studio-pakistan/` | as above | Root homepage (33%), itch (22%), directory (22%) | MEDIUM | `/` (homepages self-described as "indie" rank) | No |
| indie game studios pakistan 2026 | `/blog/indie-game-studios-pakistan-2026/` | Blog Post (explainer) | Listicle/directory (44%) | MEDIUM (format, not type) | The blog post | Rework into a real list |
| Leekon Studio | `/` | Homepage | Brand entity results (wrong entity) | ALIGNED | `/` | No |
| Unity game development services | `/services/` | Service | Service Page (89%) | ALIGNED | `/services/` | No |
| mobile game development cost | cost post | Blog Post | Blog Post (100%) | ALIGNED | The cost post | No |
| unity mobile optimization 60 fps | optimization post | Blog Post | Tutorial (67%) | ALIGNED | That post | No |
| unity game design patterns | patterns post | Blog Post | Tutorial (67%) | ALIGNED | That post | No |

---

## 4. Findings

### F1. `/services/` targets job-board and marketplace SERPs: Critical

**Evidence.** "Unity game development Pakistan": 6 of 9 results are LinkedIn, Glassdoor, Indeed and mustakbil job listings, plus a Generation x Unity training-programme news item. "hire Unity developer Pakistan": 8 of 9 are job boards. "hire Unity developer": 4 marketplaces (Toptal, lemon.io, Fiverr x2) and 3 dedicated "hire Unity developers" staff-augmentation pages. Not one studio service page ranks for the two Pakistan variants. The searcher is mostly a developer looking for work, or an employer looking for staff.

**Fix.**
1. In the keyword map, replace this group for `/services/` with "Unity game development services", "Unity game development company in Pakistan" and "outsource Unity game development Pakistan". The first is the only observed SERP that is 89% service pages.
2. Treat the Pakistan variants as a **listing problem**: the SERP is Clutch (`/pk/developers/unity`), ensun.io, themanifest.com, Upwork PK and twine.net. Getting a profile on those is the only route onto that page 1. The 1 Oct report already lists Clutch and ensun; add themanifest, twine and Upwork agency profile.
3. Remove "Hire a Unity Game Developer" from the `/contact/` title (see F8).

### F2. `/work/` targets "indie games made in Unity": Critical

**Evidence.** 10 results: 5 listicles of famous titles (Hollow Knight, Cuphead, Among Us), 3 itch.io "made with Unity" tag pages, IndieDB, one YouTube video. `/work/` is a 149-word catalogue of six of Leekon's own games. The searcher wants a broad list of notable games, or a storefront to browse.

**Fix.**
1. Retarget `/work/` to branded and descriptive terms: "Leekon Studio games", "indie games from Pakistan". Title suggestion: "Games by Leekon Studio: Indie Unity Games from Pakistan".
2. Give each `/games/*` page its own genre query ("co-op extraction game", "one-touch arcade racer"). The existing titles already do this.
3. To appear in this SERP at all, tag the Layerfall itch.io page "Unity" and "Indie" so it is eligible for `itch.io/games/made-with-unity/tag-indie`, and create an IndieDB entry with engine set to Unity. Those two domains hold 4 of the 10 slots.

### F3. Proof claims cannot be verified and conflict with the brand SERP: Critical

This is the largest trust gap for every persona, so it is raised here even though it is not a ranking factor on its own.

**Evidence.**
- `src/data.ts` line 3: "All titles/numbers below are placeholders: swap in your real games." That file feeds the live site.
- Live homepage shows "6 Games built", "3 In production", **"250K+ Players reached"**.
- `/work/` labels Lumen and Gridlock **"Released 2025"**. Their game pages say "Store links are on the way — until then, drop us a line and we'll send you a build". No store, itch or web link exists for either. Only Layerfall has an external link (itch.io).
- `/services/` says of store certification and launch: "We've been through the gauntlet before."
- Site copy throughout says "small team", "designers who code, artists who play", "Islamabad".
- The only Leekon-owned result on the brand SERP is the GitHub profile README. It reads: `Studio => 'leekon.studio — freelance'`, "My freelance portfolio site", `Based => 'Wah Cantt, Pakistan'`, BS Software Engineering final year at COMSATS Wah Campus, and Layerfall being built "with Mohees Ahmed". The search tool summarised leekon.studio as "a freelance game developer's portfolio website".

I could not determine which account is accurate. What a founder, publisher or journalist sees is a studio site claiming released games and 250K players, and a first-page brand result describing a freelance student portfolio. Competitors in the same SERPs show checkable proof: Ah Game Studio lists 34 published titles and 16 named team members with photos; Clutch profiles show verified reviews.

**Fix.** Decide which is true and make both surfaces say it.
- If Lumen, Gridlock and the 250K figure are real: publish the store/itch links and a source for the number.
- If they are placeholders: remove the "250K+" stat, change statuses to what they actually are, and drop "we've been through the gauntlet before". A site that says "two people, one game on itch.io, here is the build" is more convincing to a scout than unverifiable numbers, and it is safe if anyone checks.
- Align the GitHub README wording with the site ("Leekon Studio, indie game studio") or the reverse.
- Use one location everywhere. Wah Cantt is in Rawalpindi District, Punjab; the Organization schema says `addressRegion: Islamabad Capital Territory`. A Google Business Profile needs the real address.

### F4. Geo queries reward homepages, social profiles and lists, not inner landing pages: High

**Evidence.** Across "game studio in Pakistan", "game studio Islamabad" and "indie game studio Pakistan", 13 of 28 results are studio **root homepages** (Sablo, Ah Game Studio, Mizo, Gamotronix, we.R.play, Playdew, Bold Aesthetic and others) and 0 are inner geo landing pages. Ah Game Studio's homepage title is "Mobile Game Development Islamabad"; it shows phone, WhatsApp, email and street address, 34 games, 16 team members, a 4-step process, and about 2,400 words. Two Facebook pages rank in the top 2 for "game studio Islamabad".

`/game-studio-pakistan/` has 501 words, no phone, no street address, no map, no hours, WebPage + FAQPage schema but no LocalBusiness or geo. Its title says "Pakistan" but not "Islamabad", yet the keyword map points "game studio Islamabad" at it. Per the taxonomy, a generic service page missing local signals on a local query is a HIGH mismatch.

**Fix.**
1. Split the group by what ranks:
   - `/` owns "indie game studio Pakistan" and "game studio in Pakistan". Its title already reads "Leekon Studio — Indie Unity Game Studio in Pakistan".
   - `/game-studio-pakistan/` becomes a true **Local page** for "game studio Islamabad" / "game development company Islamabad": title "Game Studio in Islamabad, Pakistan | Leekon Studio", H1 "Game studio in Islamabad, Pakistan", full NAP, WhatsApp/phone, map embed, hours, LocalBusiness schema with geo. Only do this with a real address (F3).
2. Build the Facebook and LinkedIn pages named "Leekon Studio" with "Game studio in Islamabad" in the description. Social profiles hold 2 of 10 slots.
3. Run `/seo local` for the Google Business Profile once the address is settled.

### F5. Cannibalisation across four to five URLs: High

**Evidence.** Pages carrying near-identical primary phrases:

| URL | Title / H1 phrase |
|---|---|
| `/` | Title "Leekon Studio — Indie Unity Game Studio in Pakistan"; H1 "an indie Unity game studio in Pakistan" |
| `/about/` | Title "Indie Unity Game Studio in Islamabad, Pakistan"; H1 "an indie Unity game studio in Pakistan" (identical lead-in to `/`) |
| `/game-studio-pakistan/` | Title "Indie Game Studio in Pakistan — Unity Developers"; H1 "An indie game studio in Pakistan" |
| `/blog/indie-game-studios-pakistan-2026/` | focusKeyword "indie game studios in Pakistan"; title "Indie Game Studios in Pakistan (2026)" |
| `/blog/indie-unity-game-studio-how-leekon-builds-games/` | focusKeyword "indie unity game studio"; title begins "Indie Unity Game Studio:" |

The last row directly breaks the report's own rule ("don't create a second page that targets the same group"): it shares its focus keyword with `/`.

**The specific pair asked about**, `/game-studio-pakistan/` vs the 2026 listicle post:
- Titles differ only by plural and year. Google treats singular and plural as the same query class.
- Both carry FAQPage schema with two **word-for-word identical questions**: "What is considered an indie game studio?" and "How many game studios are there in Pakistan in 2026?".
- They do link to each other with sensible anchors (post to landing page: "indie game studio in Pakistan"; landing page to post: "indie game studios in Pakistan in 2026"), which helps.
- The SERPs do separate: the plural + year query returns lists and news; the singular returns homepages. So the intents are separable if the pages stop sharing a title stem and FAQ.

**Fix.**
1. `/game-studio-pakistan/`: retitle toward Islamabad (F4) and delete the two definitional FAQs. Keep the four about Leekon.
2. Listicle post: owns "indie game studios in Pakistan" (plural, informational). Keep the two definitional FAQs there.
3. `/about/`: change the screen-reader H1 lead-in to "About Leekon Studio" so it stops duplicating the homepage H1.
4. "How Leekon builds games" post: change focusKeyword and title to the process angle, for example "How a Small Unity Studio Builds Games: From Grey Box to Release", and link "indie Unity game studio" to `/`.

### F6. Brand SERP: right page type, wrong entity: High

**Evidence.** "Leekon Studio": 7 of 10 results are Guangzhou Leekon Fitness (est. 2003, Alibaba and made-in-china storefronts). Ours: GitHub only. `sameAs` lists three profiles (itch.io, GitHub, Instagram), all under mixed handles (`leekonjk`, `leekon.studio`).

**Fix.** A homepage is the correct type for a brand query, so this is ALIGNED on type. The gap is entity signals: create LinkedIn company page, Facebook page, YouTube channel and a Steam or itch developer page all named exactly "Leekon Studio"; add each to `sameAs`. Realistic goal is "Leekon Studio" and "Leekon games"; the bare word "Leekon" will stay with the fitness manufacturer.

### F7. "indie Unity game studio" is not a homepage SERP: High

**Evidence.** 0 of 9 results are studio homepages. 4 are "top Unity studios/games" listicles (N-iX x2, Bogie Games, TheGamer), plus unity.com, a Unity forum thread, IndieDB, a Facebook page and a YouTube channel.

**Fix.** Keep the phrase in the homepage title as a descriptor, but stop treating it as the homepage's primary target. Primary targets for `/` should be the brand and "indie game studio Pakistan", where homepages do rank. Reach this SERP by pitching the N-iX and Bogie Games lists and listing Layerfall on IndieDB.

### F8. `/contact/` is a form page aimed at a head term: High

**Evidence.** Title "Contact Leekon Studio — Hire a Unity Game Developer", H1 "Press start", 179 words, a 4-field form and the same 5 FAQs as `/services/`. "hire Unity developer" returns Toptal, lemon.io, Fiverr and 2,000-word staff-augmentation landing pages. The H1 does not name the page's purpose for a visitor arriving from search.

Form gaps for the buyer the SERP describes: no budget band, no timeline, no platform field, no calendar link although `/services/` promises "Book a call", no phone or WhatsApp (Ah Game Studio shows both). The enquiry-type select has six project options and nothing for press, publishers, players requesting a build, or job seekers, though game pages send players here ("drop us a line and we'll send you a build").

**Fix.**
- Title: "Contact Leekon Studio — Start a Unity Game Project". H1: "Start a project" with "Press start" kept as the eyebrow.
- Add optional fields: budget band (under $5k / $5k–$20k / $20k–$75k / $75k+), target date, platform.
- Add enquiry types: "Press / publisher", "Request a game build", "Jobs / internships".
- Either add a scheduling link or rename the `/services/` button from "Book a call" to "Request a call".

### F9. `/services/` shows none of what the ranking results show: High

**Evidence.** The Clutch page that ranks for these queries displays, per company: rating, review count, minimum project size ($1,000+ to $25,000+), hourly rate ($25–$49 or $50–$99), team size and client case studies. Ah Game Studio shows 34 titles, 16 team members and a phone number. `/services/` has 454 words, 0 images, 0 case studies, 0 testimonials, 0 named people and no number of any kind. The cost FAQ answers "It depends on scope". Leekon's own cost post already publishes "$3k – $10k, 2 – 4 weeks" for a prototype.

The taxonomy's required elements for a Service Page include "at least one case study or testimonial"; none is present. The FAQ is visible on `/services/` but FAQPage schema is emitted on `/contact/` instead.

**Fix.**
- Put the prototype band on the page: "Fixed-price prototype: from $3,000, 2–4 weeks", linking to the cost post. Add a rate band for co-development.
- Add one case study, even if it is Layerfall treated as a case study: team size, duration, what was built, link to the playable build.
- Add a "Who you work with" block with real names, roles and LinkedIn links.
- Move or duplicate FAQPage schema onto `/services/`. Run `/seo schema` for the markup.

### F10. The Pakistan listicle is an explainer, not a list: Medium

**Evidence.** Ranking pieces for "indie game studios pakistan 2026": Medium "Top 10", revenuebase "Top 18" (of 252 tracked), techousegames "Top 5", mimigames "Best Mobile Game Studios in Pakistan 2026" (about 900 words; it lists mainly itself and still ranks). Leekon's post is 898 words; the list section names 5 studios in one line each, and two H2s are off-topic for the query ("Is Minecraft indie or AAA?", "Who is the richest indie game developer?").

**Fix.** Make the list the body: 12 to 20 studios with a comparison table (city, founded, team size, platforms, notable game, indie or work-for-hire), each with a source link. Move the Minecraft and "richest developer" sections to the end or to a separate post. Add ItemList schema. The mimigames result shows the bar is low; a sourced table would be the most complete page in that SERP.

### F11. Cost post: right type, thin against the top result: Medium

**Evidence.** SERP is 9/9 blog guides from outsourcing studios. Kevuru (first result): about 5,500–6,000 words, named author, 16 H2s, 4 tables, 3 charts, 7 FAQs, two budget examples. Leekon: 1,039 words, 1 image, 4 FAQs, author "Leekon Studio" with Organization as schema author, no external sources, no worked example. Strengths: budget table in the first screen, table of contents, BlogPosting + FAQPage schema, dated 29 Sep 2026.

**Fix.**
- Named author with Person schema and a one-line credential. Run `/seo content` for E-E-A-T.
- Add 2 anonymised or first-party worked budgets (Layerfall prototype hours and cost is enough).
- Add a "What it costs with a Pakistani studio" section. Clutch shows Pakistani Unity firms at $25–$49 and $50–$99 per hour with $1k–$25k minimums; the post currently says "$20–$45 in South and Southeast Asia".
- Sister post: "How much does it cost to hire a Unity developer in Pakistan?". That SERP is Upwork, Fiverr, salaryexpert and payscale with no studio offering first-hand numbers. It is already in the 1 Oct content plan; this confirms the gap.

### F12. Player journey dead-ends: Medium

**Evidence.** Homepage primary CTA is "Play our games" leading to `/work/`. Of six games, one (Layerfall) has an external link. The two "Released" games ask the player to email for a build. 5 of 6 games use placeholder cover art.

**Fix.** Rename the CTA "See our games" until more than one is playable. Publish itch.io pages (Lumen is listed as PC/Web, so a WebGL build would be playable in-browser). Add a wishlist or follow action per game.

### F13. Student and job-seeker intent is unserved: Medium

**Evidence.** 67% of "Unity game development Pakistan" and 89% of "hire Unity developer Pakistan" results are job listings. A Generation x Unity training programme ranks. itch.io profiles and Pakistan Game Jam entries rank for the indie queries. No Leekon page says whether the studio hires, takes interns or runs anything for the community, and `/contact/` has no such option. "how to start an indie game studio in Pakistan" has no dedicated Pakistan guide on page 1; the listicle post covers it in five bullets.

**Fix.** One sentence on `/about/` stating hiring or internship status honestly. Promote the "How to start an indie game studio in Pakistan" section into its own guide (payments, Steam, CEGA incubation, COMSATS). This audience is also the most likely source of backlinks from university and jam pages.

### F14. Small items: Low

- Homepage stats are count-up animations whose static HTML value is `0`. Without JS they read "0 Games built, 0K+ Players reached". Render the final value in HTML and animate from it.
- Footer "FAQ" link goes to `/services/#faq`, but FAQPage schema lives on `/contact/`.
- `/services/` "Book a call" leads to a form with no scheduling option.

### F15. Tutorials are aligned; syndication is available: Info

"unity game design patterns" includes a Medium post and a LinkedIn Pulse article titled "Top 7 Design Patterns Every Unity Game Developer Should Know", the same angle as Leekon's seven-pattern post. "unity mobile optimization 60 fps" includes a Medium post and a GitHub repo. Republishing summaries on Medium and LinkedIn with a canonical link back, and putting the optimization checklist in a GitHub repo, uses domains that already rank. I did not compare these two posts' depth against competitors.

### F16. itch.io profiles rank for the indie queries: Info

gamedev-ayaan.itch.io, gamingzone-studios.itch.io and Pakistan Game Jam entry pages appear for "indie game studio Pakistan" and "indie game studios pakistan 2026". Leekon's itch profile is `leekonjk.itch.io`. Set its display name to "Leekon Studio" and put "indie game studio, Islamabad, Pakistan" in the bio.

---

## 5. User stories

1. As a **founder with a game idea and a budget to protect**, I want a price range and a named team before I fill in a form, because I have been quoted wildly different numbers, but I am blocked by **price opacity and no proof**.
   Signal: "mobile game development cost" is 9/9 budget guides; Clutch's ranking page shows hourly rate, minimum project size and reviews per company; "hire Unity developer" is led by marketplaces promising vetted developers in 24 hours. Stage: consideration to decision.

2. As a **buyer comparing Pakistani Unity vendors**, I want to see Leekon next to the others on a list I already trust, because I shortlist from directories, but I am blocked by **Leekon's absence from every list that ranks**.
   Signal: ensun.io, Clutch, themanifest, Upwork and twine hold 6 of 9 slots for "Unity game development company Pakistan services"; Medium/techousegames/webdevelopmentislamabad lists recur across four queries. Leekon is on none of the ones I could read (revenuebase, webdevelopmentislamabad, mimigames). Stage: consideration.

3. As a **publisher scout or journalist**, I want shipped titles, traction and a playable build, because I need a credible story about indie development in Pakistan, but I am blocked by **unverifiable claims**.
   Signal: 80.lv's Playdew feature ranks first for "indie game studio Pakistan" and leads with "20+ titles, 7M downloads"; ProPakistani's CEGA investor-summit piece ranks for the 2026 query; CB Insights and M-LABS tracker pages rank. Stage: consideration.

4. As a **player browsing for something new**, I want to play or wishlist the game now, because I found it through a tag page or a list, but I am blocked by **no play link**.
   Signal: itch.io tag pages hold 3 of 10 slots and IndieDB 1 for "indie games made in Unity"; a YouTube video ranks. Stage: decision.

5. As a **Pakistani student or junior Unity developer**, I want to know who is hiring and how to start, because I am looking for a first job or a way into indie development, but I am blocked by **no careers or how-to-start answer**.
   Signal: 6 of 9 results for "Unity game development Pakistan" are job boards; Generation x Unity junior developer programme ranks; itch.io jam entries and solo-dev profiles rank. Stage: awareness.

---

## 6. SXO Gap Score per key page

Seven dimensions, 100 points. Scored against what ranks for each page's mapped keyword.

| Page | Page Type /15 | Depth /15 | UX /15 | Schema /15 | Media /15 | Authority /15 | Freshness /10 | **SXO Gap Score** |
|---|---|---|---|---|---|---|---|---|
| `/` | 9 | 7 | 9 | 10 | 9 | 3 | 8 | **55** |
| `/services/` | 11 | 7 | 10 | 10 | 1 | 2 | 5 | **46** |
| `/game-studio-pakistan/` | 8 | 8 | 9 | 8 | 5 | 3 | 6 | **47** |
| `/work/` | 4 | 3 | 9 | 9 | 5 | 2 | 5 | **37** |
| `/contact/` | 3 | 4 | 11 | 7 | 1 | 3 | 5 | **34** |
| Cost post | 15 | 9 | 12 | 13 | 4 | 5 | 9 | **67** |

Evidence per row:
- `/`: 413 words against about 2,400 on Ah Game Studio's homepage. Organization + WebSite + VideoObject schema; no LocalBusiness. One showreel video, 2 images. No testimonials, named people, press or client logos. Blog cards dated 1 Oct 2026.
- `/services/`: real service page with a 5-step process and 3 work models. 454 words, 0 images, 0 case studies. ProfessionalService + OfferCatalog with no prices.
- `/game-studio-pakistan/`: 501 words, 1 image, 6 FAQs, WebPage + FAQPage. No NAP, map or LocalBusiness.
- `/work/`: 149 words, ItemList schema, 1 real cover image and 5 placeholders, 1 of 6 games with an external link.
- `/contact/`: Media is close to not applicable for a form page, so read the score mainly as Page Type and Depth against "hire Unity developer". 4-field form, response time stated.
- Cost post: 1,039 words, budget table first, TOC, BlogPosting + FAQPage, organisation author.

---

## 7. Persona scores

Personas and the SERP signals behind them:

- **Founder / client** hiring a Unity team. Signals: marketplaces and "hire developers" landing pages; Clutch fields; 9/9 cost guides. Stage: consideration to decision. Questions: what does it cost, how long, who does the work, what have you shipped, what happens after I send the form.
- **Publisher / scout / press.** Signals: 80.lv feature, ProPakistani investor-summit article, CB Insights, M-LABS tracker. Stage: consideration. Questions: what is shipped, what traction, who is on the team, where is the build or press kit.
- **Player.** Signals: itch.io tag pages, IndieDB, YouTube, game listicles. Stage: decision. Questions: what is it, can I play it now, where do I wishlist.
- **Pakistani student / developer.** Signals: job boards at 67–89% of two SERPs, Unity training programme, jam entries, solo-dev itch profiles. Stage: awareness. Questions: are you hiring, how do I start, what does a studio here look like.

Each cell is Relevance / Clarity / Trust / Action (25 each) and total. "n/a" means the page is not meant for that persona.

| Page | Founder | Publisher / scout | Player | Student / dev |
|---|---|---|---|---|
| `/` | 15/12/8/16 = **51** | 16/13/7/9 = **45** | 19/18/11/14 = **62** | 9/7/10/6 = **32** |
| `/services/` | 21/17/7/15 = **60** | 12/12/6/9 = **39** | n/a | 8/8/8/4 = **28** |
| `/game-studio-pakistan/` | 17/14/8/15 = **54** | 16/13/8/9 = **46** | 11/12/9/10 = **42** | 14/11/11/8 = **44** |
| `/work/` | 14/15/6/12 = **47** | 18/16/6/8 = **48** | 20/19/8/9 = **56** | 8/10/8/4 = **30** |
| `/contact/` | 20/19/10/19 = **68** | 12/14/8/11 = **45** | 6/10/7/8 = **31** | 5/8/7/5 = **25** |
| Cost post | 23/21/13/18 = **75** | n/a | n/a | 14/17/12/7 = **50** |
| **Average** | **59** (Needs Work) | **45** (Needs Work) | **48** (Needs Work) | **35** (Critical Mismatch) |

Whether each page answers the buyer's seven questions (Founder persona):

| Question | `/` | `/services/` | `/game-studio-pakistan/` | `/work/` | `/contact/` | Cost post |
|---|---|---|---|---|---|---|
| Pricing signal | No | "It depends"; no number | No | No | "It depends" | Yes: table, $3k to $1M+ |
| Process | One line | Yes: 5 steps, 3 models | No | No | No | Partly |
| Proof / portfolio | 6 game cards | None | 3 game cards | 6 cards, 1 link | None | None |
| Team | "small team", no names | None | "the team", no names | None | None | Org author |
| Timelines | No | Prototype 2–4 weeks | No | No | Prototype 2–4 weeks | Yes: per tier |
| Trust | Unverified stats | NDA only | Report citation for "240 studios" | "Released" with no store link | Reply time, NDA | No sources |
| Next step | Clear | Clear, 3 CTAs to one form | Clear | Clear | Form | Clear |

### Weakest persona: Student / developer (35/100)
**Top issue.** This persona is the majority of the SERP for "Unity game development Pakistan", and no page tells them anything about jobs, internships or how to start.
**Fix.** F13: a hiring-status line on `/about/`, a "Jobs / internships" option on the contact form, and a standalone "How to start an indie game studio in Pakistan" guide.

### Next weakest: Publisher / scout (45/100)
**Top issue.** Trust scores of 6 to 8 on every page. Nothing shipped is linkable, no team names, no press kit.
**Fix.** F3 first. Then a `/press/` page or a section on `/about/` with team names, a fact sheet, logo, screenshots and the Layerfall build link.

### Highest-value persona: Founder (59/100)
**Top issue.** `/services/` scores 21 for relevance and 7 for trust. The process is well explained; nothing backs it.
**Fix.** F9: price band, one case study, named people.

### Systemic issues
- **Trust** is the lowest dimension for every persona on every page (6 to 13 of 25). Cause: no named people, no testimonials, no linkable shipped work, and the conflict in F3.
- **Action** is single-track: every CTA on every page goes to the same project-enquiry form, which only fits the Founder.

### Priority actions
1. Resolve F3 (truthful, checkable proof; one location; consistent GitHub wording).
2. Fix the keyword map: drop "Unity game development Pakistan", "hire Unity developer" and "indie games made in Unity" as page targets (F1, F2); split the geo group between `/` and a true Local page (F4); de-duplicate titles and FAQs (F5).
3. Get listed where the SERPs actually are: Clutch, ensun, themanifest, the Medium/techousegames/webdevelopmentislamabad lists, itch.io tags, IndieDB.
4. Add price band, case study and team to `/services/` (F9); add fields and enquiry types to `/contact/` (F8).
5. Rebuild the Pakistan post as a sourced list with a table (F10); deepen the cost post and add a named author (F11).
6. Serve the student persona (F13) and give players something to play (F12).

---

## 8. Limitations

- **Not Pakistani SERPs.** All results came from a US-indexed web search tool. Positions on google.com.pk will differ, particularly for "game studio Islamabad", where a map pack is likely.
- **SERP features not observable.** No People Also Ask, ads, featured snippets, AI Overviews, related searches, local packs or sitelinks were returned. User stories and personas are therefore derived from result types and from the content of ranking pages, not from PAA or ad copy.
- **Leekon's actual positions unknown.** No Search Console access. I can say Leekon was not among the 9 or 10 links returned; I cannot say where it ranks beyond that.
- **One sample per query, one day.** The mix shifted from the 1 Oct report (for example revenuebase.ai now appears on three queries; mustakbil and mindravel dropped out of "game studio in Pakistan").
- **Competitor pages not all readable.** The Medium "Top 10" list and Bacancy's hire page returned HTTP 403. ensun.io, themanifest, techousegames and M-LABS were classified from title and URL only. Whether Leekon is listed on those is unverified.
- **F3 is unresolved by design.** I could not confirm whether Lumen, Gridlock, the 250K figure, the team size or the Islamabad address are accurate. I report only that the site, the source comment and the GitHub README disagree.
- **No visual check.** Above-the-fold layout, mobile rendering and the hero carousel were assessed from HTML, not screenshots. Core Web Vitals were not measured here.
- **Blog depth comparison** was done for the cost post only (against Kevuru). The optimization and patterns posts were classified by type but not compared for depth.
- **Persona scores are analyst judgements** against the rubric, not user-test data.
- **Wireframes** were not requested and not produced.

## 9. Cross-skill follow-ups

- `/seo local` for the Google Business Profile and NAP once the address question in F3 is settled.
- `/seo schema` for LocalBusiness on the Islamabad page, FAQPage on `/services/`, Person author on posts, ItemList on the studio list.
- `/seo content` for E-E-A-T on the cost post and the studio list.
- `/seo page` for `/work/` and `/contact/` (thin).
- Generate a PDF report? Use `/seo google report`.

---

## 10. Structured findings (for audit-data.json, category "Search Experience")

```json
{
  "category": "Search Experience",
  "observed": "2026-10-02",
  "serp_source": "web search, US index, not google.com.pk; positions approximate",
  "sxo_gap_scores": {
    "/": 55,
    "/services/": 46,
    "/game-studio-pakistan/": 47,
    "/work/": 37,
    "/contact/": 34,
    "/blog/mobile-game-development-cost/": 67
  },
  "persona_averages": {
    "founder_client": 59,
    "publisher_scout": 45,
    "player": 48,
    "student_dev": 35
  },
  "mismatches": [
    {"keyword": "Unity game development Pakistan", "page": "/services/", "page_type": "Service", "serp_dominant": "Job board", "share": 0.67, "severity": "CRITICAL"},
    {"keyword": "hire Unity developer Pakistan", "page": "/services/, /contact/", "page_type": "Service, form", "serp_dominant": "Job board", "share": 0.89, "severity": "CRITICAL"},
    {"keyword": "hire Unity developer", "page": "/contact/", "page_type": "Contact form", "serp_dominant": "Marketplace + hire-developers landing", "share": 0.78, "severity": "CRITICAL"},
    {"keyword": "indie games made in Unity", "page": "/work/", "page_type": "Portfolio index", "serp_dominant": "Listicle + itch.io/IndieDB tag pages", "share": 0.9, "severity": "CRITICAL"},
    {"keyword": "indie Unity game studio", "page": "/", "page_type": "Hybrid homepage", "serp_dominant": "Listicle", "share": 0.44, "severity": "HIGH"},
    {"keyword": "game studio Islamabad", "page": "/game-studio-pakistan/", "page_type": "Service/Hybrid with geo copy", "serp_dominant": "Root homepage + social + list", "share": 1.0, "severity": "HIGH"},
    {"keyword": "Unity game development company Pakistan services", "page": "/services/", "page_type": "Service", "serp_dominant": "Directory", "share": 0.67, "severity": "HIGH"},
    {"keyword": "game studio in Pakistan", "page": "/game-studio-pakistan/", "page_type": "Service/Hybrid with geo copy", "serp_dominant": "Root homepage", "share": 0.56, "severity": "MEDIUM"},
    {"keyword": "indie game studio Pakistan", "page": "/game-studio-pakistan/", "page_type": "Service/Hybrid with geo copy", "serp_dominant": "Root homepage", "share": 0.33, "severity": "MEDIUM"},
    {"keyword": "indie game studios pakistan 2026", "page": "/blog/indie-game-studios-pakistan-2026/", "page_type": "Blog Post (explainer)", "serp_dominant": "Listicle/directory", "share": 0.44, "severity": "MEDIUM"},
    {"keyword": "Leekon Studio", "page": "/", "page_type": "Homepage", "serp_dominant": "Brand entity (wrong entity)", "share": 0.7, "severity": "ALIGNED"},
    {"keyword": "Unity game development services", "page": "/services/", "page_type": "Service", "serp_dominant": "Service", "share": 0.89, "severity": "ALIGNED"},
    {"keyword": "mobile game development cost", "page": "/blog/mobile-game-development-cost/", "page_type": "Blog Post", "serp_dominant": "Blog Post", "share": 1.0, "severity": "ALIGNED"}
  ],
  "findings": [
    {"id": "F1", "severity": "Critical", "title": "/services/ targets job-board and marketplace SERPs"},
    {"id": "F2", "severity": "Critical", "title": "/work/ targets a listicle and storefront SERP"},
    {"id": "F3", "severity": "Critical", "title": "Unverifiable proof claims conflict with the GitHub profile that ranks for the brand"},
    {"id": "F4", "severity": "High", "title": "Geo SERPs reward homepages, social profiles and lists; inner page lacks local elements"},
    {"id": "F5", "severity": "High", "title": "Cannibalisation across /, /about/, /game-studio-pakistan/ and two blog posts; duplicate FAQPage questions"},
    {"id": "F6", "severity": "High", "title": "Brand SERP held by an unrelated manufacturer; thin sameAs"},
    {"id": "F7", "severity": "High", "title": "Global 'indie Unity game studio' SERP has no studio homepages"},
    {"id": "F8", "severity": "High", "title": "/contact/ title targets a head term; form lacks budget, timeline and non-client enquiry types"},
    {"id": "F9", "severity": "High", "title": "/services/ has no price signal, case study, testimonial or team"},
    {"id": "F10", "severity": "Medium", "title": "Pakistan studio post is an explainer, not a list"},
    {"id": "F11", "severity": "Medium", "title": "Cost post is thin and has no named author"},
    {"id": "F12", "severity": "Medium", "title": "Only 1 of 6 games has a play link"},
    {"id": "F13", "severity": "Medium", "title": "Student and job-seeker intent unserved"},
    {"id": "F14", "severity": "Low", "title": "Stats render 0 without JS; FAQPage on /contact/ not /services/; 'Book a call' has no scheduler"},
    {"id": "F15", "severity": "Info", "title": "Tutorials type-aligned; Medium and LinkedIn Pulse rank for the same topics"},
    {"id": "F16", "severity": "Info", "title": "itch.io profiles rank for indie Pakistan queries"}
  ]
}
```

## Sources

- https://github.com/leekonjk/leekonjk
- https://ahgamestudio.com/
- https://clutch.co/pk/developers/unity
- https://revenuebase.ai/companies/video-game-development-studios/pakistan
- https://webdevelopmentislamabad.pk/top-10-game-development-companies-in-islamabad/
- https://www.mimigames.games/blog/best-mobile-game-studios-pakistan.html
- https://kevurugames.com/blog/mobile-game-development-cost-factors-influencing-cost-and-clear-estimates/
- https://aneesshah47.medium.com/top-10-game-development-companies-in-pakistan-2944d9b0aedd (403, title only)
- https://80.lv/articles/playdew-creating-indie-games-in-pakistan
- https://ensun.io/search/game-development/pakistan
- https://themanifest.com/pk/software-development/unity/companies
- https://itch.io/games/made-with-unity/tag-indie
- https://www.indiedb.com/engines/unity/games
- https://unity.com/solutions/indie
- https://gamestudio.n-ix.com/top-unity-game-development-companies-list/
- https://bogiegames.com/unity-game-development-companies/
- https://propakistani.pk/2026/07/28/the-next-big-move-in-pakistans-gaming-animation-industry-highlights-from-cegas-first-investor-summit/
- https://www.toptal.com/developers/unity
- https://lemon.io/hire/unity-developers/
