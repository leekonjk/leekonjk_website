# Leekon Studio

An independent **game development studio** website built with
[Astro](https://astro.build) — fast, static, and deployable to Vercel for free.

Pages: **Home · Games · Services · Studio · Devlog (blog) · Contact**, plus a
shared header and footer, a working contact form, and an optional visual blog
panel at `/admin`.

**Light & dark theme:** the site is dark-first. A toggle in the header switches
themes, the choice is saved in `localStorage`, and first-time visitors get
their system preference. You can also force a theme for a preview link with
`?theme=light` or `?theme=dark` in the URL.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18.20 or newer.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:4321
```

Other commands:

```bash
npm run build    # build the production site into dist/
npm run preview  # preview the built site locally
```

---

## 2. Deploy to Vercel (free)

1. Push this folder to a **GitHub** repository.
2. Go to [vercel.com](https://vercel.com), **Add New → Project**, and import the repo.
3. Vercel auto-detects Astro. Leave the defaults and click **Deploy**.
4. You get a live `*.vercel.app` URL in a minute or two. Every push to `main`
   redeploys automatically.

### Connect your domain (leekon.studio)

1. In Vercel: **Project → Settings → Domains → Add**, enter `leekon.studio`.
2. Vercel shows DNS records. In Namecheap (**Domain → Advanced DNS**), add those
   records — or point the nameservers to Vercel.
3. Wait for DNS to propagate (minutes to ~an hour). Vercel issues a free SSL
   certificate automatically.

---

## 3. Make it yours

Most content lives in a few obvious places:

| What | Where |
|------|-------|
| Services list | `src/data.ts` → `services` |
| Games catalogue (titles, genres, platforms, status) | `src/data.ts` → `games` |
| Studio stats & tech marquee | `src/data.ts` → `stats`, `techMarquee` |
| Home page copy | `src/pages/index.astro` |
| Studio / Services / Games / Contact copy | `src/pages/*.astro` |
| Nav links & wordmark | `src/components/Header.astro` |
| Footer links, email, socials | `src/components/Footer.astro` |
| Colors, fonts, spacing, themes | `src/styles/global.css` (see `:root` at the top) |

**Brand colors and type** are CSS variables at the top of `global.css`. Dark
theme tokens live in `:root`, light theme overrides in
`:root[data-theme="light"]` — change `--acc` (accent), `--acc-2` (secondary),
`--bg`, or the font families in one place and the whole site follows. Each
game's cover-art placeholder colors (`g1`/`g2`) and glyph are set per game in
`src/data.ts` — swap in real key art images when you have them.

---

## 4. The contact form

The form on `/contact` uses [Web3Forms](https://web3forms.com) — free, no
backend required.

1. Go to [web3forms.com](https://web3forms.com), enter the email where you want
   enquiries delivered, and copy your **access key**.
2. In `src/pages/contact.astro`, replace `YOUR_ACCESS_KEY` with it.

That's it — submissions arrive in your inbox. (Prefer another provider like
Formspree? Just change the form's `action` URL.)

---

## 5. Publishing blog posts

Posts live in `src/content/blog/` as Markdown files. There are **two ways** to
publish.

### Option A — write a Markdown file (works immediately, no setup)

Create a new file, e.g. `src/content/blog/my-post.md`:

```markdown
---
title: "My post title"
description: "One line that shows in the blog list and previews."
pubDate: 2026-07-20
author: "Leekon Studio"
tags: ["notes"]
draft: false
---

Write your post here in Markdown. Headings, **bold**, lists, links, quotes —
all supported.
```

Save, commit, and push. Vercel rebuilds and the post is live. Set `draft: true`
to keep a post hidden until it's ready.

### Option B — the visual panel at `/admin` (Decap CMS)

For a browser-based editor (no touching files), this project includes
[Decap CMS](https://decapcms.org) at `yoursite.com/admin`. Hitting **Publish**
there commits a Markdown file to your repo, which triggers a Vercel rebuild.

**One-time setup:** the GitHub backend needs an OAuth login handshake so the
panel can authenticate you.

1. In `public/admin/config.yml`, set `repo:` to your `username/leekon-studio`.
2. Set up the OAuth handshake. Two common routes:
   - **Decap's docs → "GitHub backend"** walk through creating a GitHub OAuth
     app and a tiny OAuth provider. A ready-made one can be deployed as a Vercel
     serverless function in a few minutes.
   - Or switch to a provider like [Sveltia CMS](https://github.com/sveltia/sveltia-cms)
     or a hosted service if you prefer.

Until that OAuth step is done, use **Option A** — it needs nothing extra.

> Not sure you need `/admin`? Many solo studios skip it and just use Option A.
> You can delete the `public/admin/` folder if you don't want the panel.

---

## Project structure

```
leekon-studio/
├── public/
│   ├── admin/            # optional Decap CMS blog panel
│   └── favicon.svg
├── src/
│   ├── components/       # Header, Footer
│   ├── content/
│   │   ├── config.ts     # blog frontmatter schema
│   │   └── blog/         # your posts (Markdown)
│   ├── data.ts           # services + projects
│   ├── layouts/          # BaseLayout (shared shell)
│   ├── pages/            # every route
│   └── styles/global.css # design tokens + all styles
├── astro.config.mjs
└── package.json
```

Built with Astro. Fonts: Unbounded, Space Grotesk, Space Mono (Google Fonts).
# leekonjk_website
