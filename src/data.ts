// =====================================================================
// Site content — edit this file to update games, services, and stats.
// All titles/numbers below are placeholders: swap in your real games.
// =====================================================================

export interface Service {
  no: string;
  icon: string;
  title: string;
  body: string;
  tags: string[];
}

export type GameStatus = 'released' | 'in-dev' | 'prototype';

export interface GameFeature {
  title: string;
  body: string;
}

export interface Game {
  no: string;
  slug: string;
  title: string;
  tagline: string;
  genre: string;
  platforms: string[];
  year: string;
  status: GameStatus;
  blurb: string;
  about: string[];
  features: GameFeature[];
  /** Cover-art placeholder: two gradient hues + a big glyph. Replace with real key art later. */
  g1: string;
  g2: string;
  glyph: string;
  /** Real art (paths under /public). When set, these replace the gradient placeholders. */
  cover?: string;
  heroArt?: string;
  screens?: GameScreen[];
  /** External page to play / wishlist the game (itch.io, Steam, stores). */
  storeUrl?: string;
  storeLabel?: string;
}

export interface GameScreen {
  src: string;
  alt: string;
}

export const services: Service[] = [
  {
    no: '01',
    icon: 'code',
    title: 'Full-Cycle Development',
    body: 'From first playable to store release — we design, build, and ship complete games in Unity, handling code, content, and certification.',
    tags: ['Unity', 'C#', 'Cross-platform', 'Release'],
  },
  {
    no: '02',
    icon: 'gamepad',
    title: 'Game Design',
    body: 'Mechanics that feel good in the hand: core loops, level design, difficulty curves, and economies tuned around real playtests.',
    tags: ['Core loops', 'Levels', 'Economy', 'Playtesting'],
  },
  {
    no: '03',
    icon: 'spark',
    title: 'Art & Animation',
    body: 'A consistent visual identity for your game — 2D/3D assets, characters, VFX, and game UI that reads clearly at 60 fps.',
    tags: ['2D / 3D', 'Characters', 'VFX', 'Game UI'],
  },
  {
    no: '04',
    icon: 'refresh',
    title: 'LiveOps & Porting',
    body: 'Life after launch: content updates, analytics, monetisation tuning, and ports that make your game feel native on every platform.',
    tags: ['Analytics', 'Updates', 'Monetisation', 'Ports'],
  },
];

/**
 * How clients can hire us — shown on the services page.
 * These are our own prices — deliberately below the industry ranges quoted in
 * the blog post /blog/mobile-game-development-cost/. `budgets` and the cost FAQ
 * below repeat them, so change all three together.
 */
export const workModels = [
  {
    icon: 'flag',
    title: 'Fixed-price prototype',
    time: '2–4 weeks',
    price: '$750 – $2.5k',
    priceNote: 'fixed price',
    body: 'One mechanic, grey-boxed and playable. You get a build in your hands and a clear keep / twist / kill call before committing to production.',
    points: ['Fixed scope & price', 'Weekly playable builds', 'Go / no-go report'],
  },
  {
    icon: 'users',
    title: 'Full production',
    time: 'Milestone-based',
    price: 'From $2.5k',
    priceNote: 'quoted per milestone',
    body: 'We own the game end to end — design, code, art, launch — quoted per milestone after a one-week discovery, so the number never surprises you.',
    points: ['Discovery week first', 'Milestone billing', 'Store launch included'],
    highlight: true,
  },
  {
    icon: 'handshake',
    title: 'Co-development',
    time: 'Monthly',
    price: 'From $10 / hour',
    priceNote: 'billed monthly',
    body: 'A dedicated Leekon crew slots into your team as a feature, porting, or LiveOps squad — working in your repo, your tools, your sprint rhythm.',
    points: ['Dedicated developers', 'Your pipeline & tools', 'Scale up or down monthly'],
  },
];

/** Our prices by game type (see the note on `workModels`). */
export const budgets = [
  { type: 'Playable prototype', examples: 'One mechanic, grey-box art', budget: '$750 – $2.5k', timeline: '2 – 4 weeks', model: 'Fixed-price prototype' },
  { type: 'Hyper-casual game', examples: 'One-tap runners, stackers', budget: '$2.5k – $8k', timeline: '1 – 3 months', model: 'Full production' },
  { type: 'Casual game', examples: 'Puzzle, merge, idle, light match-3', budget: '$8k – $30k', timeline: '3 – 8 months', model: 'Full production' },
  { type: 'Mid-core game', examples: 'Strategy, RPG, PvP, co-op', budget: 'From $30k', timeline: '9 – 18 months', model: 'Full production' },
  { type: 'Extra hands on your game', examples: 'Features, ports, LiveOps', budget: 'From $10 / hour', timeline: 'Month to month', model: 'Co-development' },
];

export const games: Game[] = [
  {
    no: '01',
    slug: 'layerfall',
    title: 'Layerfall',
    tagline: 'Descend. Loot. Get out.',
    genre: 'Co-op Extraction',
    platforms: ['PC'],
    year: '2026',
    status: 'in-dev',
    blurb: 'A co-op dungeon extraction for up to four climbers. Go deeper, grab more, and make it back up alive.',
    about: [
      'Layerfall is a co-op dungeon extraction game for up to four climbers. Every run is a descent through stacked layers of the dungeon — each one deeper, darker, and richer than the last.',
      'The rule is simple: anything you carry out is yours, anything you drop down there stays down there. Push one more layer for the chest glowing in the dark, or turn back while the torch still burns. The dungeon only pays the climbers who get out.',
    ],
    features: [
      { title: 'Up to four climbers', body: 'Built for co-op from the ground up — split the torchlight, share the loot, and drag each other back to the exit.' },
      { title: 'Layer by layer', body: 'The deeper you descend, the better the treasure and the worse the odds. Every layer is a new decision to push or pull out.' },
      { title: 'Extract or lose it', body: 'Loot only counts once you are out. Die below and your haul stays in the dark for the next crew to find.' },
      { title: 'Torchlit low-poly', body: 'A chunky low-poly look drenched in firelight and shadow — you only see as far as your lantern reaches.' },
    ],
    g1: '#8a5a1c',
    g2: '#2a3a24',
    glyph: 'L',
    cover: '/games/layerfall/cover.webp',
    heroArt: '/games/layerfall/hero.webp',
    screens: [
      { src: '/games/layerfall/party.webp', alt: 'Four climbers gathered around a lit treasure chest in a stone dungeon chamber' },
      { src: '/games/layerfall/lone-climber.webp', alt: 'A lone climber with a lantern standing on a stone pillar above lava' },
      { src: '/games/layerfall/key-art.webp', alt: 'Layerfall key art: climbers raiding glowing treasure chests' },
    ],
    storeUrl: 'https://leekonjk.itch.io/layerfall',
    storeLabel: 'View on itch.io',
  },
  {
    no: '02',
    slug: 'void-drift',
    title: 'Void Drift',
    tagline: 'One thumb. Zero brakes.',
    genre: 'Arcade Racer',
    platforms: ['Android', 'iOS'],
    year: '2026',
    status: 'in-dev',
    blurb: 'Anti-gravity time-attack racing across collapsing neon circuits.',
    about: [
      'Void Drift is a one-touch anti-gravity racer built for short, intense sessions. Circuits collapse behind you as you fly, so every run is a race against the track itself — hesitate and the floor is gone.',
      'Under the hood it is a physics-driven drift model tuned for touch: one thumb steers, momentum does the rest. Ghost replays, daily seeds, and a global time-attack board keep the leaderboard fight honest.',
    ],
    features: [
      { title: 'One-touch drift model', body: 'A physics-first handling model designed entirely around a single thumb — easy to play, brutal to master.' },
      { title: 'Collapsing circuits', body: 'Tracks fall apart in real time behind you. The optimal racing line changes every lap.' },
      { title: 'Daily seed runs', body: 'One procedurally seeded circuit per day, same for every player on earth. One shot at the board.' },
      { title: 'Ghost replays', body: 'Race the ghost of your best run — or the world record — frame-for-frame at 60 fps.' },
    ],
    g1: '#3b2f8f',
    g2: '#0e5b74',
    glyph: 'V',
  },
  {
    no: '03',
    slug: 'emberfall',
    title: 'Emberfall',
    tagline: 'Hold the last warm place on earth.',
    genre: 'Tower Defense',
    platforms: ['PC', 'Mobile'],
    year: '2026',
    status: 'in-dev',
    blurb: 'Hold the last bastion through an endless volcanic winter. Every run rebuilds the map.',
    about: [
      'Emberfall is a roguelite tower defense set in the ash of a dead volcano. Heat is your only currency: towers burn it, walls leak it, and the cold outside never stops pressing in.',
      'Each run rebuilds the bastion from a new seed — new chokepoints, new ember veins, new ways to lose. Between runs, a persistent tech tree slowly turns your refugees into engineers.',
    ],
    features: [
      { title: 'Heat as economy', body: 'One resource for everything: firepower, walls, and keeping your people alive. Spend it like blood.' },
      { title: 'Procedural bastions', body: 'The fortress layout regenerates every run. Mastery is in reading the map, not memorising it.' },
      { title: 'Persistent tech tree', body: 'Every defeat feeds the forge. Unlock new towers, edicts, and survivors across runs.' },
      { title: 'Storm nights', body: 'Scripted blizzard waves that bend the rules — and drop the rarest salvage in the game.' },
    ],
    g1: '#7a2d1d',
    g2: '#3d1b4f',
    glyph: 'E',
  },
  {
    no: '04',
    slug: 'lumen',
    title: 'Lumen',
    tagline: 'Think in beams.',
    genre: 'Puzzle Platformer',
    platforms: ['PC', 'Web'],
    year: '2025',
    status: 'released',
    blurb: 'Bend light, cast shadows, and think in beams through 60 hand-built chambers.',
    about: [
      'Lumen is a puzzle platformer about carrying light through the dark. Every chamber is a small machine of mirrors, prisms, and shadow — and you are the only moving part.',
      'Sixty hand-built chambers introduce one idea each and then ask you to combine all of them. No timers, no combat, no text: just you, the beam, and the slowly assembling picture of where the light has to go.',
    ],
    features: [
      { title: '60 hand-built chambers', body: 'No filler, no procedural padding — every room was designed, tested, and cut down to its best version.' },
      { title: 'Real light simulation', body: 'Beams reflect, refract, and split by actual 2D optics. If it looks like it should work, it works.' },
      { title: 'Shadow platforming', body: 'Cast shadows are solid ground. Redirect the light and you redraw the level geometry.' },
      { title: 'Wordless storytelling', body: 'The story is told entirely in light and architecture. Nothing to read, everything to notice.' },
    ],
    g1: '#1d5c50',
    g2: '#28306e',
    glyph: 'L',
  },
  {
    no: '05',
    slug: 'gridlock',
    title: 'Gridlock',
    tagline: 'Three rules. Three hundred knots.',
    genre: 'Logic Puzzle',
    platforms: ['Android', 'iOS'],
    year: '2025',
    status: 'released',
    blurb: 'A minimalist traffic-untangling puzzler. Three rules, three hundred knots.',
    about: [
      'Gridlock is a pure logic puzzler about untangling traffic on a grid. Cars move in straight lines, never reverse, and must all exit — that is the entire rulebook.',
      'From those three rules come three hundred handcrafted knots, tuned so that every solution feels obvious in hindsight and impossible thirty seconds earlier. No ads mid-puzzle, no energy meters, no tricks.',
    ],
    features: [
      { title: 'Three rules only', body: 'Learnable in ten seconds. The depth comes from the knots, not the rulebook.' },
      { title: '300 handcrafted levels', body: 'Every puzzle authored and difficulty-tested by humans. The curve never spikes, never stalls.' },
      { title: 'One-hand play', body: 'Portrait mode, thumb-reach controls, sessions that fit inside a bus stop.' },
      { title: 'Zen mode', body: 'No timers, no move counters — just the knot, untied at your own pace.' },
    ],
    g1: '#144a78',
    g2: '#12403a',
    glyph: 'G',
  },
  {
    no: '06',
    slug: 'nova-post',
    title: 'Nova Post',
    tagline: 'Special delivery, low orbit.',
    genre: 'Cozy Sim',
    platforms: ['Game jam build'],
    year: '2024',
    status: 'prototype',
    blurb: 'Deliver mail between drifting space stations. Made in 72 hours, played far longer.',
    about: [
      'Nova Post began as a 72-hour game jam entry: you are the last postal worker in a quiet corner of space, delivering letters between drifting stations that never stay put.',
      'The jam build found a small devoted audience, and the prototype still gets played in the studio on Fridays. A full production version is on the someday list — the fun is proven; the scope is waiting for its moment.',
    ],
    features: [
      { title: 'Momentum flying', body: 'Newtonian drift with a forgiving hand — coasting between stations is the whole game feel.' },
      { title: 'Handwritten letters', body: 'Every delivery is a real note between two characters. Read them or respect the seal — your call.' },
      { title: 'A drifting world', body: 'Stations orbit and wander, so no two delivery routes are ever quite the same.' },
      { title: '72-hour honesty', body: 'The jam build, preserved as-is. Rough edges included, free forever.' },
    ],
    g1: '#5c3a14',
    g2: '#233a63',
    glyph: 'N',
  },
];

export const statusLabel: Record<GameStatus, string> = {
  released: 'Released',
  'in-dev': 'In development',
  prototype: 'Prototype',
};

export const badgeClass: Record<GameStatus, string> = {
  released: 'badge--live',
  'in-dev': 'badge--dev',
  prototype: 'badge--proto',
};

/** Homepage videos — used by the players and their VideoObject schema. */
export interface SiteVideo {
  name: string;
  description: string;
  src: string;
  poster: string;
  /** seconds */
  duration: number;
  uploadDate: string;
  chapters?: { t: number; label: string }[];
}

export const showreel: SiteVideo = {
  name: 'Leekon Studio showreel — stop-motion',
  description: 'A 20-second stop-motion showreel of Leekon Studio: Layerfall, our services, and how to start a project.',
  src: '/video/showreel.mp4',
  poster: '/video/showreel-poster.webp',
  duration: 20,
  uploadDate: '2026-09-29',
};

export const siteTour: SiteVideo = {
  name: 'Leekon Studio website tour',
  description: 'A 22-second tour of leekon.studio: six games, four services, the Layerfall game page, the devlog, and the contact form.',
  src: '/video/site-tour.mp4',
  poster: '/video/site-tour-poster.webp',
  duration: 22,
  uploadDate: '2026-09-30',
  chapters: [
    { t: 0, label: 'Home' },
    { t: 3, label: 'Games & services' },
    { t: 8, label: 'Layerfall' },
    { t: 12, label: 'Every page' },
    { t: 15.5, label: 'Press start' },
  ],
};

/** value must be numeric — it animates as a count-up when scrolled into view. */
export const stats = [
  { value: 6, suffix: '', label: 'Games built' },
  { value: 3, suffix: '', label: 'In production' },
  { value: 250, suffix: 'K+', label: 'Players reached' },
  { value: 60, suffix: 'fps', label: 'Or it doesn’t ship' },
];

export const techMarquee = [
  { name: 'Unity', icon: 'cube' },
  { name: 'C#', icon: 'code' },
  { name: 'Blender', icon: 'cube' },
  { name: 'Aseprite', icon: 'grid' },
  { name: 'FMOD', icon: 'wave' },
  { name: 'Shader Graph', icon: 'spark' },
  { name: 'Android', icon: 'mobile' },
  { name: 'iOS', icon: 'mobile' },
  { name: 'PC', icon: 'monitor' },
  { name: 'WebGL', icon: 'globe' },
];

export const faqs = [
  {
    q: 'What does a project usually cost?',
    a: 'It depends on scope, but we work in clear bands. A playable prototype is a fixed price, usually $750 to $2,500 for two to four weeks. Full productions start around $2,500 for a small hyper-casual game and are quoted per milestone after a discovery week. Co-development is billed monthly from $10 an hour. You will always know the number before we write a line of code.',
  },
  {
    q: 'How fast can we have a playable prototype?',
    a: 'Two to four weeks for most concepts. We grey-box the core mechanic first and put a build in your hands — if the loop isn’t fun, you find out for the price of a month, not a year.',
  },
  {
    q: 'Which engine and platforms do you work with?',
    a: 'Unity and C#, targeting Android, iOS, PC, and WebGL. We build our own titles in the same stack, so your project benefits from tooling we already use daily.',
  },
  {
    q: 'Can you join a game that is already in production?',
    a: 'Yes — co-development is a core service. We slot in as a feature team, a porting team, or the crew that carries a build through certification and launch.',
  },
  {
    q: 'Do you sign NDAs?',
    a: 'Of course. Send yours or use our standard mutual NDA — signed before you tell us a single word about the idea.',
  },
];
