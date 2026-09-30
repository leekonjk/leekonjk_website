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

The form on `/contact` sends email through [Resend](https://resend.com) via a
small Vercel Function (`api/contact.js`), so the API key stays on
the server. Every enquiry arrives in your inbox with **Reply-To** set to the
visitor, so you can just hit reply.

1. Create an API key at [resend.com/api-keys](https://resend.com/api-keys).
2. Verify your domain at [resend.com/domains](https://resend.com/domains) (add
   the DNS records it shows in Namecheap). Until then you can only send from
   `onboarding@resend.dev`, and only **to your own Resend account email**.
3. Add these environment variables in **Vercel → Settings → Environment
   Variables** (and in a local `.env` — see `.env.example`), then redeploy.
   To test the form locally, run `npx vercel dev` instead of `npm run dev`
   (plain `astro dev` doesn't serve `/api`).

   | Variable | Example |
   |----------|---------|
   | `RESEND_API_KEY` | `re_...` |
   | `CONTACT_TO_EMAIL` | `you@gmail.com` |
   | `CONTACT_FROM_EMAIL` | `Leekon Studio <contact@leekon.studio>` |

**Receiving mail at `contact@leekon.studio`:** Resend's inbound
([resend.com/emails/receiving](https://resend.com/emails/receiving)) only works
after you add the **MX record** Resend gives you for receiving to your domain's
DNS. Received mail then shows in that dashboard (or forward it with a webhook).
If you'd rather have a normal inbox, use Namecheap email forwarding or Zoho /
Google Workspace for the MX records instead.

---

## 5. Publishing blog posts

There are two kinds of post, each a Markdown file:

- **Blog articles** (`src/content/blog/` → `/blog/`): guides, business and
  studio notes. `category` is one of `Guides`, `Business` or `Studio`.
- **Devlog entries** (`src/content/devlog/` → `/devlog/`): one update on one
  game. Each entry needs `game` (a slug from `src/data.ts`, or `studio` for
  process notes) and `stage` (`Idea`, `Prototype`, `Production`, `Polish`,
  `Launch` or `Post-launch`), plus an optional `gallery` of screenshots. `/devlog/`
  draws every game's lifecycle timeline from these, and each game page shows
  its own.

There are **two ways** to publish.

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

A browser-based editor at **[leekon.studio/admin](https://leekon.studio/admin)**
([Decap CMS](https://decapcms.org)) — no touching files. The preview pane is a
live **SEO checker**: a Google snippet preview plus a checklist scored against
the post's focus keyword (keyword in title / description / URL / intro / a
heading, title and description length, 600+ words, internal and external
links, cover alt text, FAQ).

**One-time setup** (login runs through `api/auth.js` + `api/callback.js`):

1. GitHub → **Settings → Developer settings → OAuth Apps → New OAuth App**
   - Homepage URL: `https://leekon.studio`
   - Authorization callback URL: `https://leekon.studio/api/callback`
2. Copy the **Client ID**, generate a **Client secret**, and add both in
   Vercel → Project → Settings → Environment Variables as
   `GITHUB_OAUTH_CLIENT_ID` and `GITHUB_OAUTH_CLIENT_SECRET`. Redeploy.
3. Open `/admin` and click **Login with GitHub**. Anyone with write access to
   the repo can log in.

**Writing a post:**

1. **New Post**. Set the **focus keyword** first — the phrase you want to rank
   for — then the title (it becomes the URL, and can't change after the first
   save) and a 120–160 character meta description.
2. Write in the pre-filled outline. Watch the checklist in the preview pane and
   aim for green.
3. **Save** → set status to **In review**. This opens a pull request, and
   Vercel posts a preview link on it — check the post there.
4. **Ready** → **Publish**. The PR merges into `main` and the post is live in
   a minute or two.

Images upload to `public/uploads/blog/` — use 1200×630 JPG/WebP under ~300 KB,
and always fill in the alt text (the build fails without it when a cover is set).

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
