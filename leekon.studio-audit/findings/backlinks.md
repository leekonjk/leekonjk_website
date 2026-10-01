# Backlink Profile: leekon.studio (2026-10-02)

Tier 0 only (Common Crawl + verification crawler). No Moz/Bing/DataForSEO/Keywords Everywhere credentials. **Health score: INSUFFICIENT DATA** (fewer than 4 scoring factors have data). This is a floor, not a complete profile.

## Common Crawl (domain-level, confidence 0.50)
Release cc-main-2026-jan-feb-mar (quarterly graph): leekon.studio **not found** (in_crawl=false, in_rankings=false; PageRank, harmonic centrality, ranks all null). Consistent with a new/small site; says nothing about live links. No estimate made.

## Claimed profiles (sameAs in src/seo.ts) vs link back to https://leekon.studio/
Verify crawler (confidence 0.95) plus manual curl cross-check of raw HTML.

| Profile | Result | rel | Notes |
|---|---|---|---|
| github.com/leekonjk | VERIFIED, links to https://leekon.studio | nofollow | Profile README badge (shields.io "leekon.studio" Portfolio) and "Freelancing at leekon.studio" bio text. GitHub marks all profile links nofollow. Anchor is an image. |
| leekonjk.itch.io | NO LINK (page 200) | n/a | No external website link on profile; only itch.io's own social links found. |
| instagram.com/leekon.studio/ | UNVERIFIABLE (JS-rendered, 200) | unknown | Raw HTML: 0 posts, 0 followers, no external_url found. Bio link cannot be confirmed over HTTP. Instagram links are nofollow anyway. |

Confirmed referring sources: 1 (GitHub, nofollow, so no ranking equity; entity/identity value only).
Confirmed dofollow referring domains: 0 observed.

## Quick wins
1. itch.io: add https://leekon.studio to profile "Website/links" and to each game page description. itch links are typically followed on game pages' descriptions only if the author's links are not nofollowed (not verified here); at minimum it closes the sameAs loop.
2. Instagram: set bio website to https://leekon.studio/ and post content (0 posts currently); confirm manually while logged out/in.
3. GitHub: add leekon.studio as the profile "Website" field (currently only README link) and to repo homepages/READMEs (Unity tools/demos), nofollow but discoverable.
4. sameAs in seo.ts has only 3 entries and its own comment mentions LinkedIn/Steam/Google Play/App Store: create these and link back. Google Play listing for the zombie game (mentioned in GitHub bio) is a likely dofollow-less but trusted link; developer website field there links to the site.
5. Dofollow opportunities: Pakistan game dev communities/directories, Unity Forum showcase, IndieDB, Gamedev.net, devlog posts (Dev.to, Medium), Product Hunt. Not checked live; suggestions only.
6. Unlinked brand mentions: not searchable with free tools (no search index access). Search manually for "Leekon Studio", "Leekonjk", "Leakon" (misspelling).

## Data unavailable without credentials
Referring domain count, DA/PA, spam score, anchor distribution, link velocity, follow ratio, geo distribution, top pages by links. The internal estimate of 3-5 referring domains is unverified by these sources (only 1 confirmed). Suggested next step: register leekon.studio in Google Search Console (Links report, free) and Bing Webmaster Tools; Moz free key for DA/PA.
