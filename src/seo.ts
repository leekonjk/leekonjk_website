// =====================================================================
// SEO — studio identity + schema.org (JSON-LD) builders.
// Search engines read these to understand who Leekon is, which games it
// makes, and to show rich results (logo, FAQ, breadcrumbs, articles).
// =====================================================================
import type { Game, SiteVideo } from './data';

export const SITE_URL = 'https://leekon.studio';
export const STUDIO_NAME = 'Leekon Studio';
export const DEFAULT_OG_IMAGE = '/og-default.jpg';

/** Other names people type — "leakon" is a common misspelling. */
export const ALT_NAMES = ['Leekon', 'Leekon Games', 'Leekonjk', 'Leakon', 'Leakon Studio'];

/**
 * Official profiles. Add real LinkedIn / Instagram / GitHub / Steam / Google Play /
 * App Store URLs here once they exist — they tie the brand together for Google.
 */
export const SAME_AS = [
  'https://leekonjk.itch.io',
  'https://github.com/leekonjk',
  'https://www.instagram.com/leekon.studio/',
  'https://www.linkedin.com/company/leekon-studio/',
];

/** The person behind the studio — shown on the About page and in the Organization schema. */
export const FOUNDER = {
  name: 'Mustafa Riaz',
  role: 'Founder & CEO',
  profile: 'https://github.com/leekonjk',
};
export const FOUNDED = '2025';

const abs = (path: string) => new URL(path, SITE_URL).toString();
/** Page URL in the same trailing-slash form as the canonical tags and sitemap. */
export const pageUrl = (path: string) => abs(path.endsWith('/') ? path : `${path}/`);

export const organizationLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: STUDIO_NAME,
  alternateName: ALT_NAMES,
  url: `${SITE_URL}/`,
  logo: abs('/icon-512.png'),
  image: abs(DEFAULT_OG_IMAGE),
  email: 'contact@leekon.studio',
  description:
    'Leekon Studio is an indie Unity game studio from Islamabad, Pakistan, making original games for PC, Android, iOS and Web, and offering Unity game development services.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Islamabad',
    addressRegion: 'Islamabad Capital Territory',
    addressCountry: 'PK',
  },
  areaServed: ['Pakistan', 'Worldwide'],
  foundingDate: FOUNDED,
  founder: {
    '@type': 'Person',
    '@id': `${SITE_URL}/#founder`,
    name: FOUNDER.name,
    jobTitle: FOUNDER.role,
    url: `${SITE_URL}/about/`,
    worksFor: { '@id': `${SITE_URL}/#organization` },
    sameAs: [FOUNDER.profile],
  },
  slogan: 'Indie Unity Game Studio',
  knowsAbout: [
    'Indie Unity game studio',
    'Game development in Pakistan',
    'Indie game development',
    'Unity',
    'C#',
    'Game design',
    'Mobile games',
    'PC games',
    'Co-op games',
    'Game art and animation',
    'LiveOps',
  ],
  sameAs: SAME_AS,
};

export const websiteLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: STUDIO_NAME,
  alternateName: ALT_NAMES,
  url: `${SITE_URL}/`,
  inLanguage: 'en',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: pageUrl(it.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

const platformOs: Record<string, string> = {
  PC: 'Windows',
  Android: 'Android',
  iOS: 'iOS',
  Mobile: 'Android, iOS',
  Web: 'Web browser',
};

export function videoGameLd(game: Game) {
  const images = [game.cover, game.heroArt, ...(game.screens ?? []).map((s) => s.src)]
    .filter(Boolean)
    .map((p) => abs(p!));
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    '@id': `${pageUrl(`/games/${game.slug}`)}#game`,
    name: game.title,
    url: pageUrl(`/games/${game.slug}`),
    description: game.about.join(' '),
    genre: game.genre,
    // Only real platforms — labels like "Game jam build" are not one.
    gamePlatform: game.platforms.filter((p) => p in platformOs),
    operatingSystem: game.platforms.map((p) => platformOs[p]).filter(Boolean).join(', ') || undefined,
    applicationCategory: 'Game',
    image: images.length ? images : undefined,
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    creativeWorkStatus: game.status === 'released' ? 'Published' : 'Incomplete',
    dateCreated: game.year,  // undefined (left out) when the year isn't known
    keywords: `indie game, Unity game, ${game.genre}, ${game.platforms.join(', ')}`,
    sameAs: game.storeUrl ? [game.storeUrl] : undefined,
    downloadUrl: game.download ? abs(game.download.href) : undefined,
    softwareVersion: game.download?.version.replace(/^v/, ''),
    fileSize: game.download?.size,
    offers: game.download
      ? { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: pageUrl(`/games/${game.slug}`) }
      : undefined,
  };
}

/**
 * VideoObject for a video embedded on a page. Chapters become Clip "key moments";
 * their URLs use `?t=<seconds>`, which the player on the page seeks to on load.
 */
export function videoObjectLd(video: SiteVideo, path: string, anchor: string) {
  const page = pageUrl(path);
  const iso = (s: number) => `PT${Math.round(s)}S`;
  const chapters = video.chapters ?? [];
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    '@id': `${page}#${anchor}`,
    name: video.name,
    description: video.description,
    thumbnailUrl: [abs(video.poster)],
    contentUrl: abs(video.src),
    uploadDate: `${video.uploadDate}T00:00:00+05:00`,
    duration: iso(video.duration),
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#organization` },
    hasPart: chapters.length
      ? chapters.map((c, i) => ({
          '@type': 'Clip',
          name: c.label,
          startOffset: Math.floor(c.t),
          endOffset: Math.floor(chapters[i + 1]?.t ?? video.duration),
          url: `${page}?t=${Math.floor(c.t)}#${anchor}`,
        }))
      : undefined,
  };
}

export function blogPostingLd(post: {
  slug: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  author: string;
  tags: string[];
  category?: string;
  cover?: string;
  /** Estimated reading time in minutes. */
  minutes?: number;
  /** Slug of the game the post is about (must have a /games/ page). */
  game?: string;
  /** Which section the post lives in — sets its URL. */
  section?: 'blog' | 'devlog';
}) {
  const url = pageUrl(`/${post.section ?? 'blog'}/${post.slug}`);
  const isFounder = post.author === FOUNDER.name;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [abs(post.cover ?? DEFAULT_OG_IMAGE)],
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    author: {
      '@type': isFounder ? 'Person' : 'Organization',
      name: post.author,
      url: isFounder ? `${SITE_URL}/about/` : SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: STUDIO_NAME,
      logo: {
        '@type': 'ImageObject',
        url: abs('/icon-512.png'),
      },
    },
    articleSection: post.category,
    timeRequired: post.minutes ? `PT${post.minutes}M` : undefined,
    about: post.game ? { '@id': `${pageUrl(`/games/${post.game}`)}#game` } : undefined,
    inLanguage: 'en',
    keywords: [...new Set(['indie game dev', 'Unity', ...(post.section === 'devlog' ? ['devlog'] : []), ...post.tags])].join(', '),
  };
}

/** WebPage-type node (AboutPage, ContactPage…) about the studio. */
export function studioPageLd(type: 'AboutPage' | 'ContactPage', path: string, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${pageUrl(path)}#webpage`,
    url: pageUrl(path),
    name,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}
