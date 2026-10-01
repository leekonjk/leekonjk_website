# Visual / mobile rendering findings - leekon.studio (2026-10-02)

Method: Playwright Chromium (bundled), desktop 1440x900, mobile 390x844 (is_mobile, touch). Each page captured at load (`*-initial.png`), after 4s settle (`<slug>.png`, above the fold), after a scroll-through (`<slug>-full.png`), plus home with no scrolling (`home-*-noscroll-full.png`) and with prefers-reduced-motion (`home-*-reducedmotion-full.png`). DOM metrics in `screenshots/metrics.json`. All screenshots in `leekon.studio-audit/screenshots/`.

Headless note: WebGL IS available in this headless Chromium (SwiftShader), and the three.js hero rendered correctly. A blank hero in other headless crawlers (no GPU/WebGL) is not verified here.

## Findings

1. HIGH - Content below the hero is invisible unless scrolled (crawler-rendering risk).
   Evidence: `home-desktop-noscroll-full.png` and `home-mobile-noscroll-full.png`: after 3s with no scrolling, a full-page capture shows only the hero and footer; about 10,000px of desktop (12,733px page) is blank, with only the marquee visible. After scrolling, `home-mobile-full.png` shows all sections. 21-22 elements have opacity 0 on home at settle. Other pages recover at the first screen but still have 13-20 hidden elements before scroll (services, layerfall, studio page). Googlebot renders with a tall viewport and does not scroll, so IntersectionObserver reveals may never fire. Headings such as "Showreel", "Services" and "Field notes" were hidden in the mobile no-scroll capture. Reduced-motion capture (`home-mobile-reducedmotion-full.png`) shows everything revealed, so a fallback exists.
   Fix: make the reveal opt-in with progressive enhancement. Content is visible by default in CSS, and JS only adds a `.js-reveal` class for below-the-fold items. Or apply the same no-animation path when `prefers-reduced-motion` is set, or when there is no scroll/IO activity after about 1s. Never use opacity:0 as the base state. Confirm the text is in the raw HTML (it is likely in the DOM already, since the hidden elements are only opacity 0).

2. MEDIUM - Hero legibility and contrast on desktop.
   Evidence: `home-desktop.png`. The "ALL GAMES" link (right rail, about y=567) and "SCROLL TO FLY THE WORLDS" (about y=820) are nearly invisible against the blue sea gradient. Rail pills are semi-transparent over a variable 3D background. The H1 overlaps the first floating islands, though it is still readable. The subtitle is mid-grey on a gradient.
   Fix: give the rail and scroll hint a solid or blurred backdrop or a darker text colour (4.5:1 minimum), and add a left-side scrim behind the headline.

3. MEDIUM - Text below 12px used widely.
   Evidence: `metrics.json` "small" arrays. 8.96px "game studio" tag in the header on every page; 9.6px badges ("In development", "Released") and chips; 9.9px `.tag` chips on services, work and studio pages; 10.5-10.9px mono labels in the home world-cards; 11.67px for the nav toggle, eyebrows, form labels, `dt`, breadcrumbs, and the "Send enquiry" button. The 11.67px items are just under 12px and may be intentional.
   Fix: set a floor of 12px (ideally 13px on mobile) for badges, tags and mono labels. Use at least 14px for form labels and buttons.

4. MEDIUM - Small tap targets on mobile.
   Evidence: `metrics.json` "tap" arrays. The "MENU" toggle is 44x21px (header, all pages). Footer game links are 52-78 x 20px with 37px pitch. Breadcrumb Home/Blog are 30x19px. "GET A QUOTE" is 86x22px. The "DEVLOG" link is 47x20px. "SUBSCRIBE VIA RSS" is 133x22px. Blog filter chips and feed buttons are 32px high. Hero carousel dots on home (24x32px, `home-mobile-full.png`), and the prev/next arrows (42x42px). The logo is 180x27px. Social icons are 40x40px. The primary hero CTAs are full-width and about 45px high, which is fine.
   Fix: give inline/footer/nav links `min-height: 44px` (padding), or at least 24px with spacing as the WCAG 2.2 AA minimum, and make the menu toggle at least 44x44px.

5. MEDIUM - Mobile horizontal overflow is clipped, not eliminated.
   Evidence: documentElement scrollWidth equals viewport (390) on all pages, so there is no page-level horizontal scroll. However the home world-card carousel (`ARTICLE.world-card r=678`) and the blog card slider (`home-mobile-full.png`, "Field notes" cards cut off at the right edge) extend beyond the viewport. On the blog post, code blocks extend to r=542 (they are presumably inside overflow:auto, which is fine). SVG `path.gc-floor` overflows on /work/ and /game-studio-pakistan/ (decorative).
   Fix: check that `overflow-x: clip` is applied on the wrappers. Add visible scroll affordances (snap, peek) to the carousels, and verify the code blocks have `overflow-x:auto` with `tabindex=0`.

6. LOW - Services mobile list alignment inconsistency.
   Evidence: `services-mobile.png`: the service 02 icon and "(02)" number sit at x about 0 and the heading is offset left versus item 01 (icon at x=22). Probably the mid-animation state, or a grid bug on the second item.
   Fix: check the `.service` grid and reveal transform for items 2-4 at 390px.

7. LOW - Mobile nav is a bare "MENU" text button. It is usable (visible in all captures) but small (see 4). The mobile menu open state was not captured (not verified).

8. INFO - Above the fold is good on both viewports.
   Evidence: `home-desktop.png`: H1 "We make games worth finishing.", the value-prop subtitle, and CTAs "Play our games" and "Start a project" (plus a header CTA) are visible. `home-mobile.png`: the H1 and both full-width CTAs sit within 844px, with the hero scene above them. Inner pages (services, work, layerfall, contact, blog) each show an H1 above the fold, with a CTA visible or one scroll away. Exactly one H1 per page.

9. INFO - No broken images, no console errors, no cookie banner or overlay obstructions observed on any of the 16 captures. The hero canvas renders (WebGL). Reduced-motion mode reveals all content and counters (`home-mobile-reducedmotion-full.png`), but the stat counters show "0" in the initial state until the animation runs (check for crawlers: "06 / 03 / 250+ / 60" are shown as 0 without scroll).

10. INFO - Layout shift: initial vs settled screenshots (`*-initial.png` vs `<slug>.png`) were compared visually for home only. The hero (canvas) fades in and the content stays in place. No CLS measurement was made (not verified).

## Not verified
- Mobile menu open state; focus styles; real-device WebGL performance and lag (the user's design memory says must not lag).
- Measured CLS/LCP (use Lighthouse).
- Contrast ratios were judged visually and not computed.
- Whether text from the hidden sections is present in the raw HTML (check with curl).
- Dark theme (a theme toggle exists on desktop) was not captured.
