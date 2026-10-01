# Agent readiness: leekon.studio (checked 2026-10-02)

Score: 82/100 (judgement, not Lighthouse). Lighthouse Agentic Browsing: not run (PSI HTTP 429 daily quota on both strategies, no API key). Manual estimate only: llms.txt, ai-catalog and WebMCP audits would be not-applicable/absent; server rendering, accessible names and 404 handling pass. No X/N fraction is claimed.
Agent-UX heuristic (separate, complete): / 100, /services/ 100, /contact/ 100, /blog/indie-game-studios-pakistan-2026/ 100. 0 unnamed interactive nodes, 0 div-onclick widgets.

## Findings
1. Medium - No Content-Signal / purpose-specific AI policy. robots.txt is one `User-agent: *` group; every AI bot falls through to Allow. Fix (optional, draft): in public/robots.txt add named groups and/or `Content-Signal: search=yes, ai-input=yes, ai-train=no` if a policy is wanted. Cloudflare CC0 policy; IETF draft expired 2026-04-04; Google does not act on it (matrix checked 2026-09-23). A preference only, not enforcement. Decide a deliberate training stance.
2. Low - No llms.txt / llms-full.txt (both 404). Community spec; Google Search ignores it; Lighthouse only counts it if present. Fix: add public/llms.txt (H1, `>` summary, Markdown links to services, games, blog). Unproven benefit.
3. Low - No Markdown delivery (Accept: text/markdown returns HTML, no Vary: Accept, no rel=alternate, /index.md 404). No consumer agent is confirmed to send this header. Opportunity only.
4. Low - No security.txt (/.well-known/security.txt 404). Established (RFC 9116), unrelated to agents. Add public/.well-known/security.txt with Contact and Expires (contact@leekon.studio).
5. Info - WebMCP: 0 registerTool calls, form not annotated. W3C CG draft, Chrome origin trial only (M149-M156), WebKit opposes. Optional: the contact form is the only candidate (src/pages/contact.astro:54). Not recommended as a priority.
6. Info - ai-catalog.json, api-catalog, OAuth metadata, agent-card, UCP all 404: not applicable, no such services operated.
7. Low - Contact form agent operability (src/pages/contact.astro:54-88): good. All fields have for/id labels, name and autocomplete (name, email), real `button type=submit`, required attributes, status in role=status aria-live. Caveats: (a) submission is JS fetch with preventDefault (line ~101) so a non-JS HTTP client posting to /api/contact gets JSON, fine; (b) honeypot `botcheck` is display:none+aria-hidden, so agents will not fill it, but api/contact.js:33 returns success:true silently if it is set, which hides failure from an agent that does fill it; (c) the select has no autocomplete (not needed). agent_ux_check reports 3 inputs_without_aria on /contact/; these have visible labels, so heuristic noise (the honeypot plus the form's other fields). No fix required.
8. Low - Heading order: / is h1, h2 sections, h3 children, but footer headings are h4 directly after h2 (src/components footer; level skip) and the h1 is the world__title inside the canvas hero section. Fix: make footer column headings h2/h3 or non-headings. Minor.
9. Info - Canvas: both canvases (src/components/HeroCanvas.astro:7, GameWorld.astro:16) are aria-hidden; the real content (768 words without JS, `nav aria-label="Game worlds"`, h2 per game) is server-rendered, so agents lose nothing. Pass.
10. Pass - Landmarks: header, nav aria-label Primary, main#main, footer, three labelled footer navs, skip link ("Skip to content", BaseLayout.astro:132). Real 404 status for unknown URLs. robots.txt reachable. sitemap-index.xml 200.

## Bot / WAF treatment (curl UA probe on /, no ua-matrix tool)
200 for Mozilla, ClaudeBot, GPTBot, ChatGPT-User, PerplexityBot, Google-Extended, Claude-User. No Vercel challenge or block seen. Only spoofed UAs, so real-IP behaviour (Vercel Bot Protection / AI Bots managed rule) is unverified; check the Vercel Firewall dashboard.

## Access policy lines
- Training (GPTBot, ClaudeBot, Google-Extended, CCBot): allowed by default via `*`; no explicit stance.
- Search (OAI-SearchBot, Claude-SearchBot, PerplexityBot): allowed via `*`.
- User-triggered (ChatGPT-User, Claude-User, Perplexity-User, Google-Agent): allowed; per the vendor matrix, Claude-User honours robots, Perplexity-User and Google-Agent generally ignore it.
- /admin/ and /api/ disallowed for all.

## Status notes (vendor matrix checked 2026-09-23)
Established: server-rendered HTML, semantic landmarks, labelled forms, real 404s, robots.txt (RFC 9309), security.txt (RFC 9116). Emerging/optional, unproven benefit: Content-Signal (draft), llms.txt, Markdown negotiation, WebMCP (draft), ai-catalog.json (ARD), Web Bot Auth (draft-ietf-webbotauth-httpsig-protocol-00). No ranking, citation or traffic effect is promised.

## Could not verify
PSI/Lighthouse fraction (quota). Real-IP WAF behaviour. Blog heading order and a11y tree beyond the heuristic. Runtime WebMCP.
