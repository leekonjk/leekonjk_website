# Schema.org / Structured Data Audit - leekon.studio (2026-10-02)

Method: all 26 URLs in data/urls.txt fetched live (HTTP 200 for all), every `application/ld+json` block extracted and JSON-parsed, @id graph resolved, breadcrumbs compared to URL, every image/logo/thumbnail URL fetched and its pixel dimensions read, sameAs targets probed. No Microdata/RDFa anywhere (0 `itemscope`, 0 `typeof=`) - JSON-LD only, which is the preferred format. Generators: src/seo.ts, src/layouts/BaseLayout.astro:46 and :91-92 (Organization on every page, WebSite on `/` only), plus inline objects in page files.

**Category score: 76 / 100.** Syntax and graph hygiene are excellent (0 parse errors, 0 unresolved @id refs, 0 breadcrumb mismatches, all URLs absolute, ISO 8601 dates, all images 200 and large enough). Points lost for: BlogPosting author is an Organization with no Person entity anywhere, 5 of 6 VideoGame nodes have no image, a duplicate un-@id'd ProfessionalService entity, thin Organization (no founder/contactPoint/foundingDate, thin sameAs), shared generic image on 5 posts, and several un-linked page-level nodes.

## Per-URL results

Every page also carries the sitewide `Organization` block (@id `https://leekon.studio/#organization`), exactly one per page. "Valid" = parses, required props present, no placeholders, absolute URLs. FAQPage is Info only (see F-12).

| URL | Types detected (besides Organization) | Valid | Notes |
|---|---|---|---|
| / | WebSite, VideoObject (#showreel) | Yes | embedUrl self-reference (F-9) |
| /about/ | BreadcrumbList | Yes | no AboutPage/Person (F-8) |
| /blog/ | BreadcrumbList, Blog | Yes | blogPost items lack author/image (F-10) |
| /blog/category/guides/ | BreadcrumbList, CollectionPage | Yes | |
| /blog/category/studio/ | BreadcrumbList, CollectionPage | Yes | |
| /blog/indie-game-studios-pakistan-2026/ | BreadcrumbList, BlogPosting, FAQPage | Yes | Org author (F-2) |
| /blog/indie-unity-game-studio-how-leekon-builds-games/ | BreadcrumbList, BlogPosting, FAQPage | Yes | custom 1200x630 cover |
| /blog/mobile-game-development-cost/ | BreadcrumbList, BlogPosting, FAQPage | Yes | generic og-default image |
| /blog/starting-leekon-studio/ | BreadcrumbList, BlogPosting | Yes | generic image |
| /blog/unity-game-design-patterns/ | BreadcrumbList, BlogPosting, FAQPage | Yes | custom cover |
| /blog/unity-mobile-optimization-60-fps/ | BreadcrumbList, BlogPosting, FAQPage | Yes | generic image |
| /contact/ | BreadcrumbList, FAQPage | Yes | no ContactPage (F-8) |
| /devlog/ | BreadcrumbList, Blog | Yes | |
| /devlog/finding-the-fun/ | BreadcrumbList, BlogPosting | Yes | generic image |
| /devlog/game/layerfall/ | BreadcrumbList, CollectionPage (about -> game @id) | Yes | |
| /devlog/game/studio/ | BreadcrumbList, CollectionPage | Yes | |
| /devlog/layerfall-co-op-extraction-devlog/ | BreadcrumbList, BlogPosting (about -> Layerfall @id), FAQPage | Yes | uses game key-art 1920x1080 |
| /game-studio-pakistan/ | BreadcrumbList, WebPage (@id), FAQPage | Yes | WebPage not linked to WebSite (F-7) |
| /games/emberfall/ | BreadcrumbList, VideoGame | Valid, incomplete | no image (F-3) |
| /games/gridlock/ | BreadcrumbList, VideoGame | Valid, incomplete | no image, released but no date/url (F-3) |
| /games/layerfall/ | BreadcrumbList, VideoGame | Yes | 5 images; itch.io sameAs |
| /games/lumen/ | BreadcrumbList, VideoGame | Valid, incomplete | no image, released |
| /games/nova-post/ | BreadcrumbList, VideoGame | Valid, bad value | gamePlatform "Game jam build" (F-4) |
| /games/void-drift/ | BreadcrumbList, VideoGame | Valid, incomplete | no image |
| /services/ | BreadcrumbList, ProfessionalService | Valid | duplicate entity w/o @id (F-5) |
| /work/ | BreadcrumbList, ItemList | Yes | |

Totals: 26 pages, 0 syntax errors, 21 BreadcrumbLists (all last items equal the page URL, positions sequential), 8 BlogPosting, 8 FAQPage, 6 VideoGame, 1 VideoObject.

## What passes
- @context is `https://schema.org` everywhere; all URLs absolute with trailing slash matching canonical/sitemap form.
- @id graph consistent: every `{"@id": ...}` reference resolves (publisher/author/parentOrganization -> #organization; BlogPosting.about and CollectionPage.about -> `/games/layerfall/#game`).
- Organization logo `/icon-512.png` is 512x512 PNG (meets Google's logo guidance: square, >=112px). Organization image og-default.jpg 1200x630.
- Dates are full ISO 8601 (`2026-10-01T00:00:00.000Z`); VideoObject uploadDate carries a +05:00 offset.
- VideoGame nodes contain NO offers, aggregateRating or review - correct for unreleased and unpriced games. No fake ratings anywhere. creativeWorkStatus Incomplete for in-dev/prototype is sensible.
- BreadcrumbList: `/games/x/` uses Home > Games (/work/) > Title; consistent with /work/ being the games hub. Blog posts in `/devlog/` correctly use Devlog as parent.
- BlogPosting has headline, description, image, datePublished, dateModified, author, publisher, mainEntityOfPage, inLanguage.
- Showreel poster 1600x900 webp 200, mp4 200 (3.7 MB).

## Findings

### F-1 [Medium] Thin Organization entity; no Person/founder anywhere on the site
Evidence: src/seo.ts:29-63. Organization has name, url, logo, image, email, address (locality/region/country only), areaServed, knowsAbout, sameAs, but no `foundingDate`, `founder`, `contactPoint`, `numberOfEmployees`, or `legalName`. No `Person` node exists in any of the 26 pages.
Fix: add `foundingDate`, `founder` (-> Person @id), `contactPoint` to organizationLd; add a `personLd` builder and emit it on /about/ (see ready-to-paste #1 and #3). Use real founder name(s); I could not determine them from the site data so the snippets contain flagged placeholders you must replace.

### F-2 [Medium] BlogPosting author is a bare Organization; image is the shared default on 5 of 8 posts
Evidence: src/seo.ts:195 `author: { '@type': 'Organization', name, url: SITE_URL }` (url also lacks trailing slash, unlike `url` elsewhere; it is not the @id reference). Google accepts Organization authors but Person authors with a profile `url` are the Article rich-result recommended pattern and support E-E-A-T. Image: src/seo.ts:192 falls back to `/og-default.jpg` (1200x630, 1.9:1) for starting-leekon-studio, mobile-game-development-cost, unity-mobile-optimization-60-fps, finding-the-fun, and indie-game-studios-pakistan-2026. Only one image supplied; Google recommends multiple aspect ratios (16:9, 4:3, 1:1).
Fix: (a) make author `{ "@id": ".../about/#founder" }` or a Person object with `url` -> /about/ (src/seo.ts:195; add an `authorId` field to content config src/content/config.ts:16, currently `author: z.string().default('Leekon Studio')`). (b) give each post a unique cover and emit an `image` array (1:1, 4:3, 16:9 crops) at src/seo.ts:192. (c) change `mainEntityOfPage` (src/seo.ts:191) to `{ "@type": "WebPage", "@id": url }`. See ready-to-paste #2.

### F-3 [Medium] 5 of 6 VideoGame nodes have no `image`
Evidence: live JSON-LD for emberfall, gridlock, lumen, nova-post, void-drift has no `image` key; src/seo.ts:110-112 builds it from `cover`/`heroArt`/`screens`, and only Layerfall defines `cover` (src/data.ts:132). Consequently the page `og:image` (src/pages/games/[slug].astro:28, `game.cover ?? game.heroArt`) also falls back. Released titles Lumen and Gridlock also lack `datePublished`, a `url` to a store/play page, and `sameAs`; `dateCreated` is just "2026"/"2025" (valid partial ISO date but coarse).
Fix: add a cover per game (min 1200 px wide, 16:9 and 1:1) in src/data.ts; fall back to `DEFAULT_OG_IMAGE` in videoGameLd (src/seo.ts:124) so `image` is never absent; add `datePublished` (full date) for released games and a `storeUrl` for Lumen/Gridlock (src/data.ts:196-239) so `sameAs`/`url` populate (src/seo.ts:130). Keep omitting offers/aggregateRating until a real price and real reviews exist. Note: VideoGame is not itself a Google rich-result type; it is useful for entity understanding only.

### F-4 [Medium] Nova Post `gamePlatform` is not a platform
Evidence: /games/nova-post/ emits `"gamePlatform": ["Game jam build"]` from src/data.ts:244 `platforms: ['Game jam build']`; `operatingSystem` is dropped because platformOs (src/seo.ts:101-107) has no mapping.
Fix: use a real platform (e.g. `PC` or `Web`) in data, or keep a separate `buildType` field in data.ts and map only known platforms in src/seo.ts:121. Put "game jam" in `keywords`/description instead.

### F-5 [Medium] ProfessionalService on /services/ is a second, un-identified entity duplicating the Organization
Evidence: src/pages/services.astro (inline object, approx lines 23-41): no `@id`, repeats email/address/areaServed, `parentOrganization` points at the Organization (semantically it is the same business, so a child entity is misleading). `ProfessionalService` is a LocalBusiness subtype; Google may read it as a local business lacking street address, geo, hours, telephone (none are valid to invent for a remote studio).
Fix: replace with `{ "@type": "Service"/"WebPage" ...}` pattern: keep the OfferCatalog but attach it to the Organization via `makesOffer`/`hasOfferCatalog` node with `@id` `.../services/#catalog`, `provider: {"@id": ".../#organization"}`, or give the node `@id: https://leekon.studio/services/#service` and use `provider` rather than `parentOrganization`. Add `serviceType` to each Service and `provider` to each. Offers have no price - fine (no rich result expected).

### F-6 [Medium] sameAs is thin
Evidence: src/seo.ts:19-23 - itch.io, GitHub, Instagram. All three returned HTTP 200 to curl (Instagram often returns 200 to anonymous probes even for non-existent handles, so account existence is not verified). No LinkedIn, X, YouTube, Wikidata, Crunchbase, Google Business Profile, Steam, Google Play, App Store. The code comment (src/seo.ts:15-18) already acknowledges this.
Fix: add LinkedIn company page, YouTube channel if the showreel is hosted there, and any store developer pages as they exist. Only add profiles that exist. Layerfall's `sameAs` uses the itch.io game page (src/seo.ts:130); that is a store listing, better expressed as `url` of a `potentialAction`/`offers`-less `WebPage` or kept as sameAs only if you accept it - Low impact.

### F-7 [Low] Page-level nodes not tied into the graph
Evidence: WebSite is emitted only on `/` (BaseLayout.astro:46). WebPage (/game-studio-pakistan/, inline at src/pages/game-studio-pakistan.astro ~43-50) has `@id` but no `isPartOf: {"@id": "https://leekon.studio/#website"}`, no `breadcrumb`, no `publisher`. Blog, CollectionPage, ItemList, BlogPosting nodes have no `@id`, so they cannot be referenced and BlogPosting cannot say `isPartOf` the Blog.
Fix: add `@id` + `isPartOf` to the WebPage; give Blog nodes `@id` (`/blog/#blog`, `/devlog/#blog`) with `publisher`; in blogPostingLd add `'@id': `${url}#article``, `isPartOf: {'@id': blog id}` (src/seo.ts:186).

### F-8 [Low] Missing page-type opportunities
- /about/ has only BreadcrumbList. Add `AboutPage` + `mainEntity` Person/Organization, or `ProfilePage` for the founder (see #3). ProfilePage is Google-supported for author/creator profile pages.
- /contact/ has only BreadcrumbList + FAQPage. Add `ContactPage` with `mainEntity` Organization contactPoint.
- Homepage has no WebPage node; add one with `isPartOf` WebSite and `primaryImageOfPage` (low value).
- Do NOT add HowTo (deprecated). Do not add FAQPage anywhere new for SERP purposes. SoftwareApplication: only worth adding for a released, downloadable game that has a store URL and a real price/rating; VideoGame already expresses the type. Do not add it for in-dev games (it requires offers/ratings for the Google rich result, which would have to be faked).

### F-9 [Low] VideoObject embedUrl is self-referential; video is secondary page content
Evidence: src/seo.ts:152 `embedUrl: ${page}#${anchor}` evaluates to `https://leekon.studio/#showreel` - the page itself, not an embeddable player URL. Google's video docs want embedUrl to be a player URL; having only `contentUrl` is enough. The video is a section on the homepage rather than its main content, so Google is unlikely to treat the homepage as a video watch page. The second video (`siteTour`, src/data.ts:297) is defined but its SiteTour.astro component is not imported by any page, so no VideoObject is emitted for it (correct, nothing is rendered).
Fix: delete the `embedUrl` line (src/seo.ts:152). `duration PT20S`, `uploadDate`, `thumbnailUrl` (1600x900) and `contentUrl` are all fine.

### F-10 [Low] Blog/Blog-index items are minimal
Evidence: src/pages/blog/index.astro:22-32 and devlog/index.astro:22+: `blogPost` entries carry only headline/url/datePublished; no `image`, `author`. Not a rich-result type; harmless.
Fix: optional - add `author`, `image`, `@id`s so entries match the full BlogPosting.

### F-11 [Low] Housekeeping in BlogPosting / Organization values
- `keywords` always starts with "indie game dev, Unity, devlog" (src/seo.ts:201) and duplicates tags: "devlog" twice on starting-leekon-studio and finding-the-fun; "unity" duplicates "Unity" on several. Dedupe case-insensitively.
- `dateModified` equals `datePublished` on every post; if posts are edited, populate `updatedDate`. Dates are midnight UTC (`T00:00:00.000Z`), so a post published on the 1st in PKT appears as the previous evening in some tools; consider adding an offset (+05:00) like VideoObject does.
- `alternateName` on Organization and WebSite deliberately includes misspellings (`Leakon`, `Leakon Studio`, src/seo.ts:13). Google's docs use alternateName for genuine alternate names; misspellings are tolerated but offer little and may be seen as keyword stuffing. Keep `Leekon`, `Leekon Games`; consider dropping the misspellings from structured data and covering them in on-page copy instead.
- `knowsAbout` includes generic phrases ("Indie Unity game studio"); acceptable.

### F-12 [Info] FAQPage on 8 pages
Pages: 6 blog/devlog posts (indie-game-studios-pakistan-2026, indie-unity-game-studio-how-leekon-builds-games, mobile-game-development-cost, unity-game-design-patterns, unity-mobile-optimization-60-fps, layerfall-co-op-extraction-devlog), /contact/, /game-studio-pakistan/. Markup is syntactically valid (Question/acceptedAnswer/Answer text). Google retired FAQ rich results for all sites on 7 May 2026, so there is no SERP feature to gain or lose. No action required; do not add more for SERP benefit. Any AI-search benefit is unconfirmed.

## Missing opportunities, ranked
1. Person (founder) + Organization `founder`/`foundingDate`/`contactPoint` - entity and E-E-A-T.
2. BlogPosting author -> Person, richer images (multi-ratio) per post.
3. ProfilePage/AboutPage on /about/.
4. VideoGame image/date/url completeness (home of Gridlock/Lumen store links).
5. Graph linkage (isPartOf, @ids on Blog/WebPage/Article).
6. ContactPage on /contact/.
(Not recommended: HowTo; new FAQPage; fake Offer/AggregateRating on games.)

## Ready-to-paste JSON-LD

PLACEHOLDERS in `<ANGLE_BRACKETS>` must be replaced with real values or the property deleted; I could not verify the founder's name, founding date, or LinkedIn URL from the site.

### #1 Organization additions (merge into organizationLd, src/seo.ts:29)
```json
{
  "founder": { "@id": "https://leekon.studio/about/#founder" },
  "foundingDate": "<YYYY>",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "contact@leekon.studio",
    "availableLanguage": ["English", "Urdu"],
    "areaServed": "Worldwide"
  },
  "sameAs": [
    "https://leekonjk.itch.io",
    "https://github.com/leekonjk",
    "https://www.instagram.com/leekon.studio/",
    "<https://www.linkedin.com/company/YOUR-PAGE/>"
  ]
}
```

### #2 BlogPosting (replace the fields in blogPostingLd, src/seo.ts:186-202)
```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": "https://leekon.studio/blog/unity-game-design-patterns/#article",
  "headline": "Unity Game Design Patterns: Singleton, Observer, State and 4 More (with C# Examples)",
  "description": "<existing description>",
  "url": "https://leekon.studio/blog/unity-game-design-patterns/",
  "mainEntityOfPage": { "@type": "WebPage", "@id": "https://leekon.studio/blog/unity-game-design-patterns/" },
  "isPartOf": { "@id": "https://leekon.studio/blog/#blog" },
  "image": [
    "https://leekon.studio/uploads/blog/blog-cover-unity-design-patterns.jpg",
    "<4:3 crop url, e.g. ...-4x3.jpg>",
    "<1:1 crop url, e.g. ...-1x1.jpg>"
  ],
  "datePublished": "2026-10-01T00:00:00+05:00",
  "dateModified": "2026-10-01T00:00:00+05:00",
  "author": { "@id": "https://leekon.studio/about/#founder" },
  "publisher": { "@id": "https://leekon.studio/#organization" },
  "articleSection": "Guides",
  "timeRequired": "PT5M",
  "inLanguage": "en"
}
```

### #3 Founder Person + ProfilePage on /about/ (new personLd, emit from src/pages/about.astro jsonLd at line 16)
```json
[
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://leekon.studio/about/#profilepage",
    "url": "https://leekon.studio/about/",
    "name": "About Leekon Studio",
    "isPartOf": { "@id": "https://leekon.studio/#website" },
    "mainEntity": { "@id": "https://leekon.studio/about/#founder" },
    "inLanguage": "en"
  },
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://leekon.studio/about/#founder",
    "name": "<FOUNDER FULL NAME>",
    "jobTitle": "Founder & Game Developer",
    "url": "https://leekon.studio/about/",
    "worksFor": { "@id": "https://leekon.studio/#organization" },
    "knowsAbout": ["Unity", "C#", "Game design", "Mobile game optimization"],
    "sameAs": ["https://github.com/leekonjk", "<https://www.linkedin.com/in/YOUR-PROFILE/>"]
  }
]
```

### #4 VideoGame fixes (e.g. released title Lumen; src/seo.ts:109-131)
```json
{
  "@context": "https://schema.org",
  "@type": "VideoGame",
  "@id": "https://leekon.studio/games/lumen/#game",
  "name": "Lumen",
  "url": "https://leekon.studio/games/lumen/",
  "genre": "Puzzle Platformer",
  "gamePlatform": ["PC", "Web"],
  "operatingSystem": "Windows, Web browser",
  "applicationCategory": "Game",
  "image": ["https://leekon.studio/games/lumen/cover.webp"],
  "author": { "@id": "https://leekon.studio/#organization" },
  "publisher": { "@id": "https://leekon.studio/#organization" },
  "creativeWorkStatus": "Published",
  "datePublished": "<YYYY-MM-DD real release date>",
  "sameAs": ["<real store/play URL>"]
}
```
For in-development games keep `creativeWorkStatus: "Incomplete"` and no offers/aggregateRating.

### #5 ProfessionalService fix (src/pages/services.astro ~23-41)
Add `"@id": "https://leekon.studio/services/#service"`, replace `parentOrganization` with `"provider": {"@id": "https://leekon.studio/#organization"}` on each Service (add `"serviceType": "Unity game development"`), and add `"isPartOf": {"@id": "https://leekon.studio/#website"}` if converting to a WebPage-typed wrapper.

### #6 ContactPage (src/pages/contact.astro:12)
```json
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": "https://leekon.studio/contact/#webpage",
  "url": "https://leekon.studio/contact/",
  "name": "Contact Leekon Studio",
  "isPartOf": { "@id": "https://leekon.studio/#website" },
  "about": { "@id": "https://leekon.studio/#organization" },
  "inLanguage": "en"
}
```

## Not verified
- Google Rich Results Test / Schema.org validator were not run (no network access to them); validation was done by parsing and manual checks against Google's docs.
- Whether Instagram/GitHub/itch.io accounts are genuinely owned/active (HTTP 200 only).
- Founder name, founding year, LinkedIn URL (placeholders above).
- Search Console enhancement reports (not accessible).
- Rendered-vs-raw: the site is statically generated; JSON-LD is in the raw HTML, so no JS rendering was needed.
