# Leekon Studio: SEO Ranking Report and Plan to Reach the Top

**Site:** https://leekon.studio · **Date:** 1 October 2026
**Target searches:** "game studio in Pakistan", "indie game studio Pakistan", "Unity game studio / Unity game development Pakistan", "game studio Islamabad", "indie Unity game studio"

> **How rankings were measured.** These are live web searches run on 1 Oct 2026 through a US-based search index, so they are not Google.com.pk results. Treat the positions as a close estimate. For exact Pakistani Google positions, use Google Search Console (see step 1.1).

---

## 1. Summary

| | |
|---|---|
| **Where we rank now** | **Not in the top 10 for any target search.** Even a search for our own name, "Leekon Studio", is led by an unrelated Chinese fitness company (Guangzhou Leekon Fitness). Only our GitHub profile appears. |
| **Is the site indexed?** | Yes. Search engines can describe leekon.studio correctly (an indie Unity studio in Islamabad). The site is found but has almost no **authority**: very few other websites link to it. |
| **Main reason** | Pakistani searches are won by (a) **"Top 10 studios in Pakistan" list pages and directories**, and (b) studios that have been around 10+ years and have many backlinks. Until this release, our site did not use the word "Pakistan" anywhere. |
| **Fastest route to page 1** | 1) Get **listed on the pages that already rank** (Clutch, ensun, the "Top 10" articles). 2) Set up a **Google Business Profile** in Islamabad. 3) Rank our new **/game-studio-pakistan/** page for the local searches. 4) Build backlinks through Pakistani tech press, the university, game jams and devlogs. |
| **Realistic timeline** | Brand search at #1: 2–6 weeks. "Game studio Islamabad" top 10: 2–4 months. "Indie game studio Pakistan" top 10: 3–6 months. "Game studio in Pakistan" top 5: 6–12 months and needs a shipped game plus press. |

---

## 2. Current ranking by search

| Search | Our position | Who holds the top spots |
|---|---|---|
| game studio in Pakistan | Not in top 10 | Medium "Top 10 Game Dev Companies in Pakistan", mustakbil.com, Wikipedia (Evernew Studios), mindravel.com list, Sablo Studio, Ah Game Studio, techousegames.com lists, Game Tech Studio |
| indie game studio Pakistan | Not in top 10 | 80.lv (Playdew article), Medium list, Playdew, Bold Aesthetic Creative Games, M-LABS industry tracker, Game Pixel Studio, itch.io (Pakistan Game Jam) |
| Unity game development studio Pakistan | Not in top 10 | ensun.io "Top 100", **clutch.co/pk/developers/unity**, Glassdoor, Ah Game Studio, GoalDiggers, Codenex, Vital Games Studio |
| game studio Islamabad | Not in top 10 | Lads Game Studio (Facebook + LinkedIn), Medium list, webdevelopmentislamabad.pk "Top 10 in Islamabad", Gamotronix, Ah Game Studio, we.R.play, Retro Game Studios |
| indie game developer Islamabad Unity | Not in top 10 | ensun.io, Medium list, Upwork PK, Clutch PK, Indeed, webdevelopmentislamabad.pk, Ah Game Studio |
| indie Unity game studio (worldwide) | Not in top 10 | unity.com/solutions/indie, thegamer.com, Unity forums, N-iX, IndieDB, bogiegames.com. Very competitive worldwide. |
| **Leekon Studio** (brand) | Not our site | Alibaba "Guangzhou Leekon Fitness" pages, **github.com/leekonjk (ours)**, megacorepilates.com |

### What this tells us
1. **About half of each first page is list or directory pages** (Medium, ensun, Clutch, mindravel, techousegames, webdevelopmentislamabad.pk, M-LABS). Getting **onto those lists** gives us traffic and backlinks at the same time. This is the single biggest lever we have.
2. **Social profiles rank** (Lads Game Studio's Facebook and LinkedIn pages rank for "game studio Islamabad"). A complete LinkedIn company page and Facebook page can reach page 1 on their own.
3. **The pages that rank name the city and country in their title and H1** ("Game Development Company in Islamabad", "Mobile Game Development Islamabad"). Until today, our site never said "Pakistan".
4. The worldwide search "indie Unity game studio" is dominated by Unity itself and major publications. It is a long-term goal, and it gets easier once we rank locally and have a released game.

---

## 3. On-site audit (before this release)

| Area | Status | Details |
|---|---|---|
| Titles and meta descriptions | Good | Unique and keyword-led, but only "Islamabad", never "Pakistan". |
| H1 headings | Weak | `/` and `/about` put the keyword in screen-reader-only text. `/services` was "Services", `/work` "Our games", `/contact` "Press start", `/blog` "Field notes". |
| Local landing page | Missing | No page targeting "game studio in Pakistan". |
| Structured data | Good, but thin on location | Organization, WebSite, VideoGame, BlogPosting, FAQPage and BreadcrumbList are all present. Missing: `areaServed`, region, street address, geo coordinates, phone, and profile links (LinkedIn, Google Business). |
| Sitemap and robots.txt | Good | `/sitemap-index.xml`, `/admin/` blocked. |
| Canonical tags | Good | Trailing-slash canonical tags on the live site match the sitemap. |
| Search Console verification | Unconfirmed | No `google-site-verification` meta tag on the live site. It may be verified by DNS instead; confirm in GSC. |
| Content depth | Thin | 5 blog posts. Two are under 300 words (`finding-the-fun`, `starting-leekon-studio`). 5 of 6 game pages have no real screenshots. Only Layerfall has a store link. |
| Performance | Watch | About 8 MB of video on the home page (`preload="metadata"` helps). 3 font families with about 10 weights. Astro `<Image>` isn't used, and the Layerfall hero is a 191 KB WebP without `srcset`. |
| Brand clash | Risk | "Leekon" is a trademark-heavy name in Alibaba results. We need strong brand signals: consistent name, logo, and `sameAs` profiles. |

---

## 4. What was fixed in this release

- **New page `/game-studio-pakistan/`** (`src/pages/game-studio-pakistan.astro`):
  - Title "Indie Game Studio in Pakistan — Unity Developers | Leekon".
  - H1 "An indie game studio in Pakistan".
  - About 300 words of original copy, featured games, services, and 4 FAQs with FAQPage schema.
  - WebPage and breadcrumb schema.
  - Linked from the footer on every page, from the About copy, and from the home page location line.
- **"Pakistan" added** to the home eyebrow and H1, the About title, description, eyebrow and copy, the Services title and description, the footer text, the default meta description, and the Organization schema description.
- **Visible keyword H1s:** `/services` now reads "Unity game development services" and `/work` reads "Our indie games". The About page eyebrow now shows "Indie Unity game studio · Islamabad, Pakistan", so the hidden H1 text matches what's on screen.
- **Schema:** Organization now has `areaServed: [Pakistan, Worldwide]`, `addressRegion` and the "Game development in Pakistan" topic. ProfessionalService on `/services` lists `areaServed` Pakistan.

---

## 5. Keyword map (one main page per keyword group)

| Keyword group | Page | Secondary terms |
|---|---|---|
| indie Unity game studio, Leekon Studio | `/` | original PC and mobile games, indie studio |
| game studio in Pakistan, game studio Islamabad, indie game studio Pakistan | `/game-studio-pakistan/` | game development company Islamabad, game developers in Pakistan |
| Unity game development Pakistan, hire Unity developer | `/services/` + `/contact/` | Unity game development services, Unity developers Islamabad |
| indie games made in Unity | `/work/` + `/games/*` | co-op extraction game, mobile arcade racer |
| Long-tail and informational | `/blog/*` | mobile game development cost, Unity optimization, devlogs |

Rule: **don't create a second page that targets the same group.** Link the other pages to the main page for each group, using the keyword as the link text.

---

## 6. Action plan to reach the top

### Week 1: foundations (free, about 4 hours)
1. **Google Search Console:** verify `leekon.studio` (Domain property via DNS, or set `PUBLIC_GOOGLE_SITE_VERIFICATION` in Vercel). Submit `https://leekon.studio/sitemap-index.xml`. Use *URL Inspection → Request indexing* for `/`, `/game-studio-pakistan/`, `/services/` and `/about/`.
2. **Bing Webmaster Tools:** import from GSC and set `PUBLIC_BING_SITE_VERIFICATION`. Bing also feeds ChatGPT, Copilot and DuckDuckGo search.
3. **Google Business Profile.** This is the biggest win for "game studio Islamabad":
   - Category "Video game developer", secondary "Software company".
   - Islamabad address (or service-area business if you work from home), website `https://leekon.studio/game-studio-pakistan/`, hours, logo, 10+ photos (team, screenshots, workspace).
   - Post weekly updates such as devlog links.
   - Ask every client or collaborator for a Google review.
4. **LinkedIn company page** "Leekon Studio": industry "Computer Games", location Islamabad, Pakistan, website link, same logo. Also create or claim a **Facebook page**. Add all new profile URLs to `SAME_AS` in `src/seo.ts`.
5. Deploy this release and request indexing.

### Month 1: get onto the pages that already rank (backlinks and listings)
| Where | Action |
|---|---|
| **clutch.co/pk/developers/unity** | Create a free Clutch profile and ask 2–3 clients or collaborators for Clutch reviews. Clutch ranks on page 1 for "Unity developers Pakistan". |
| **ensun.io** (Top 100 game dev Pakistan) | Submit or claim the company listing. |
| **Medium "Top 10 Game Development Companies in Pakistan"**, **mindravel.com**, **techousegames.com**, **webdevelopmentislamabad.pk "Top 10 in Islamabad"** | Email each author: a short pitch, a Layerfall link, and a ready-to-paste 60-word blurb with our logo. Ask to be added. |
| **M-LABS Industry Tracker (mlabs.co)** | Submit the studio to the Pakistan game industry tracker. |
| **mustakbil.com**, **Rozee.pk**, **Glassdoor** company pages | Create company profiles (they rank for "companies in Pakistan" searches). |
| **Pakistan Game Jam / itch.io** | Enter the next Pakistan Game Jam, link the entry to leekon.studio, and write a devlog about it. |
| **P@SHA, PSEB (Pakistan Software Export Board)** | Register the studio. The member directories are high-authority `.org.pk` / `.gov.pk` backlinks. |
| **Unity Asset Store / Unity forums / Unity Discord showcase** | Post Layerfall progress with a link to the devlog. |
| **80.lv** | Pitch a "Making Layerfall: indie game dev in Pakistan" feature. 80.lv already ranks #1 for "indie game studio Pakistan" with a similar story about Playdew. |

### Months 2–6: authority and content
1. **Publish 2 blog posts a month**, 1,000+ words each, through the CMS at `/admin`. Suggested topics, each targeting a long-tail search:
   - "The game industry in Pakistan in 2026: studios, salaries and where it's going"
   - "How to start an indie game studio in Pakistan (legal, payments, Steam, taxes)"
   - "How to get paid from Steam and itch.io in Pakistan (Payoneer, Wise, bank)"
   - "Unity vs Unreal for indie developers in Pakistan"
   - "How much does it cost to hire a Unity developer in Pakistan?" (links to `/services/`)
   - Layerfall devlogs (every milestone)
   - "Game development courses and universities in Pakistan" (a natural link to COMSATS)
2. **Expand the two thin posts** to 800+ words, or merge them into one "About the studio" story.
3. **Pakistani tech press:** pitch ProPakistani, TechJuice, Dawn Tech and MM News when Layerfall has a trailer or a Steam page. News coverage is the strongest local backlink you can get.
4. **University:** get listed on a COMSATS alumni/student startup page or the incubator site. `.edu.pk` links carry a lot of authority.
5. **Steam page for Layerfall**, plus Google Play pages for mobile games. Store pages rank for the brand and pass trust. Add them to `SAME_AS` and `storeUrl` in `src/data.ts`.
6. **Real screenshots and GIFs for every game page** (Void Drift, Emberfall, Lumen, Gridlock, Nova Post), with descriptive alt text. Game pages without images rarely rank.
7. **Performance:** switch game images to Astro `<Image>` with `srcset`, trim Google Fonts to 2 families and 4–5 weights, and lazy-load the site-tour video. Aim for green Core Web Vitals in GSC.
8. **Fix the brand clash:** use "Leekon Studio" exactly the same way everywhere (itch, GitHub, Instagram, LinkedIn, Steam, Google Business). Add "Leekon Studio — indie game studio" to every bio. Within a few weeks Google will show our site for the brand search.

### Ongoing: things that move rankings
- Reply to every Google review. Post on the Business Profile weekly.
- Link each new blog post to `/game-studio-pakistan/` or `/services/` using the keyword as link text.
- Keep the `lastmod` dates honest by updating posts when they change.

---

## 7. KPIs and tracking

| KPI | Now | 3 months | 6 months |
|---|---|---|---|
| "Leekon Studio" (brand) position | Not ranking | #1 | #1 |
| "game studio Islamabad" position | Not in top 50 (est.) | Top 20 | Top 10 plus Google Maps pack |
| "indie game studio Pakistan" position | Not in top 50 (est.) | Top 30 | Top 10 |
| "game studio in Pakistan" position | Not in top 50 (est.) | Top 50 | Top 20 |
| Referring domains (backlinks) | About 3–5 | 15+ | 40+ |
| Monthly organic clicks (GSC) | Baseline after GSC setup | 3× baseline | 10× baseline |
| Google reviews | 0 | 5+ | 15+ |

**How to track:** once a month, open GSC → *Performance* → filter *Country = Pakistan* → *Queries*. Record the average position for each target search in a sheet. Optionally, use a free rank checker (for example, SERPWatcher's free tier) set to google.com.pk.

---

## Sources (SERP research, 1 Oct 2026)
- [Medium: Top 10 Game Development Companies in Pakistan](https://aneesshah47.medium.com/top-10-game-development-companies-in-pakistan-2944d9b0aedd)
- [mindravel: Top Game Development Studios in Pakistan](https://mindravel.com/10-best-gaming-studios-in-pakistan/)
- [techousegames: Top 10 Gaming Studios in Pakistan](https://techousegames.com/top-10-gaming-studios-in-pakistan/)
- [Clutch: Top Unity Developers in Pakistan](https://clutch.co/pk/developers/unity)
- [ensun: Top 100 Game Development Companies in Pakistan](https://ensun.io/search/game-development/pakistan)
- [webdevelopmentislamabad.pk: Top 10 Game Development Companies in Islamabad](https://webdevelopmentislamabad.pk/top-10-game-development-companies-in-islamabad/)
- [80.lv: Playdew, Creating Indie Games in Pakistan](https://80.lv/articles/playdew-creating-indie-games-in-pakistan)
- [M-LABS Industry Tracker](https://mlabs.co/industry-tracker/)
- [Ah Game Studio](https://ahgamestudio.com/) · [Sablo Studio](https://www.sablostudio.com/) · [we.R.play](https://www.werplay.com/) · [Gamotronix](https://gamotronixstudio.com/)
- [itch.io: Pakistan Game Jam entries](https://itch.io/jam/pakistan-game-jam-1/entries)
