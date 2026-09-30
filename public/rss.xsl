<?xml version="1.0" encoding="UTF-8"?>
<!-- Styles /rss.xml when opened in a browser. Feed readers ignore this. -->
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex" />
        <title><xsl:value-of select="/rss/channel/title" /> — RSS feed</title>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&amp;family=Inter:wght@400;500&amp;family=Space+Mono:wght@400;700&amp;display=swap" />
        <style>
          :root {
            color-scheme: dark;
            --bg: #0c0d10; --bg-2: #121419; --text: #f1f2f5; --soft: #a6abb6; --muted: #6f7480;
            --line: #1f2229; --line-2: #2d313a; --acc: #ff5c42; --acc-soft: rgba(255, 92, 66, 0.12);
          }
          @media (prefers-color-scheme: light) {
            :root {
              color-scheme: light;
              --bg: #f5f6f4; --bg-2: #edeeeb; --text: #15161a; --soft: #474b53; --muted: #71757f;
              --line: #e2e3de; --line-2: #cccfc8; --acc: #e5432a; --acc-soft: rgba(229, 67, 42, 0.1);
            }
          }
          * { box-sizing: border-box; margin: 0; }
          body { background: var(--bg); color: var(--text); font: 16px/1.6 Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
          a { color: inherit; text-decoration: none; }
          .wrap { max-width: 860px; margin: 0 auto; padding: 0 16px; }
          @media (min-width: 700px) { .wrap { padding: 0 32px; } }
          .mono { font-family: "Space Mono", ui-monospace, monospace; font-size: 0.75rem; letter-spacing: 0.06em; text-transform: uppercase; color: var(--muted); }
          header.top { border-bottom: 1px solid var(--line); }
          header.top .wrap { display: flex; justify-content: space-between; align-items: center; height: 64px; }
          .brand { font: 800 1.2rem Archivo, system-ui, sans-serif; letter-spacing: -0.02em; }
          .brand span { color: var(--acc); font-size: 0.7em; margin-left: 4px; }
          .hero { padding: 56px 0 40px; }
          .eyebrow { display: inline-flex; align-items: center; gap: 10px; }
          .eyebrow::before { content: ""; width: 28px; height: 1px; background: var(--acc); }
          h1 { font: 800 clamp(2.2rem, 1.4rem + 4vw, 3.8rem)/1.02 Archivo, system-ui, sans-serif; letter-spacing: -0.025em; margin: 16px 0; }
          h1 em { font-style: normal; color: var(--acc); }
          .lead { color: var(--soft); font-size: 1.1rem; max-width: 56ch; }
          .note { margin-top: 28px; display: grid; gap: 14px; padding: 20px; border: 1px solid var(--line-2); background: linear-gradient(135deg, var(--acc-soft), transparent 60%), var(--bg-2); }
          .note p { color: var(--soft); font-size: 0.95rem; }
          .field { display: flex; border: 1px solid var(--line-2); background: var(--bg); min-width: 0; }
          .field b { display: grid; place-items: center; width: 44px; flex-shrink: 0; background: var(--acc); color: #fff; }
          .field code { flex: 1; min-width: 0; padding: 12px 14px; font-family: "Space Mono", monospace; font-size: 0.85rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; user-select: all; }
          .readers { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
          .chip { border: 1px solid var(--line-2); padding: 6px 12px; color: var(--soft); }
          .chip:hover { border-color: var(--acc); color: var(--acc); }
          .list { border-top: 1px solid var(--line-2); padding: 8px 0 80px; }
          .list h2 { margin: 28px 0 8px; }
          .item { display: block; padding: 24px 0; border-bottom: 1px solid var(--line); }
          .item h3 { font: 700 1.35rem/1.2 Archivo, system-ui, sans-serif; letter-spacing: -0.01em; margin: 8px 0; transition: color 0.2s; }
          .item:hover h3 { color: var(--acc); }
          .item p { color: var(--soft); font-size: 0.95rem; }
          .back { color: var(--soft); }
          .back:hover { color: var(--acc); }
        </style>
      </head>
      <body>
        <header class="top">
          <div class="wrap">
            <a class="brand" href="/">Leekon<span>▸</span></a>
            <a class="mono back" href="/blog/">← Back to devlog</a>
          </div>
        </header>
        <main class="wrap">
          <section class="hero">
            <p class="mono eyebrow">RSS feed</p>
            <h1>Follow the <em>devlog.</em></h1>
            <p class="lead"><xsl:value-of select="/rss/channel/description" /></p>
            <div class="note">
              <p>This is an RSS feed. Copy the address below into your feed reader to get new posts the moment they ship. No sign-up needed.</p>
              <div class="field">
                <b aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 5a14 14 0 0 1 14 14" /><path d="M5 11a8 8 0 0 1 8 8" /><circle cx="6" cy="18" r="1.2" fill="currentColor" stroke="none" /></svg>
                </b>
                <code>https://leekon.studio/rss.xml</code>
              </div>
              <div class="readers">
                <span class="mono">Add to</span>
                <a class="mono chip" href="https://feedly.com/i/subscription/feed/https%3A%2F%2Fleekon.studio%2Frss.xml" target="_blank" rel="noopener nofollow">Feedly</a>
                <a class="mono chip" href="https://www.inoreader.com/?add_feed=https%3A%2F%2Fleekon.studio%2Frss.xml" target="_blank" rel="noopener nofollow">Inoreader</a>
                <a class="mono chip" href="https://www.newsblur.com/?url=https%3A%2F%2Fleekon.studio%2Frss.xml" target="_blank" rel="noopener nofollow">NewsBlur</a>
              </div>
            </div>
          </section>
          <section class="list">
            <h2 class="mono">Latest entries</h2>
            <xsl:for-each select="/rss/channel/item">
              <a class="item">
                <xsl:attribute name="href"><xsl:value-of select="link" /></xsl:attribute>
                <span class="mono">
                  <xsl:value-of select="category[1]" /> · <xsl:value-of select="substring(pubDate, 6, 11)" />
                </span>
                <h3><xsl:value-of select="title" /></h3>
                <p><xsl:value-of select="description" /></p>
              </a>
            </xsl:for-each>
          </section>
        </main>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
