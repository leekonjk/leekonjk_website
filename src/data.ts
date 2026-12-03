// =====================================================================
// Site content — edit this file to update games, services, and stats.
// These are the studio's real projects: keep every claim here true.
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
  /** Year made. Leave out when it isn't known. */
  year?: string;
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
  /** A direct build people can download from the site (early access / test builds). */
  download?: GameDownload;
  /** Which 3D island to use on the home page (a key in src/scripts/game-world.ts). Defaults to the slug. */
  island?: string;
  /** Which drawn cover to use until there is key art (a key in src/gameArt.ts). None when left out. */
  art?: string;
}

export interface GameDownload {
  /** On-site path that redirects to the hosted file (see vercel.json), so the host can change without touching pages. */
  href: string;
  file: string;
  version: string;
  /** Shown on the button, e.g. "Windows". */
  platform: string;
  size: string;
  sha256: string;
  requirements: string[];
  /** Plain-language warning shown next to the button (early build, SmartScreen, etc.). */
  note: string;
  released: string;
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
    download: {
      href: '/download/layerfall/',
      file: 'LayerFall_Setup_v0.1.0.exe',
      version: 'v0.1.0',
      platform: 'Windows',
      size: '122 MB',
      sha256: 'BA0E5ED39B366EA87AEAE7466E6CBE2B263E8519ABAF005D97E69225FCDF498B',
      requirements: [
        'Windows 10 or 11, 64-bit',
        'DirectX 11 / 12 graphics card',
        'Internet connection to sign in and play with friends',
        'Microphone for voice chat (optional)',
      ],
      note: 'Early access build: expect bugs, rough edges, and progress resets between versions. The installer isn’t code-signed yet, so Windows SmartScreen may warn you — choose “More info” → “Run anyway”.',
      released: '2026-11-19',
    },
  },
  {
    no: '02',
    slug: 'survival',
    title: 'Survival',
    tagline: 'Scavenge. Hold out. Don’t get bitten.',
    genre: 'Zombie Survival',
    platforms: ['Android'],
    year: '2026',
    status: 'in-dev',
    blurb: 'An isometric 3D zombie survival game built for phones.',
    about: [
      'Survival is an isometric 3D zombie survival game for Android. You scavenge, hold your ground, and try not to get bitten.',
      'It is in development. The core concept and the isometric setup are in place; zombie AI, combat, and mobile controls and performance are being built now, with a Google Play release planned.',
    ],
    features: [
      { title: 'Isometric 3D', body: 'A fixed isometric view that keeps the whole fight readable on a small screen.' },
      { title: 'Built for phones', body: 'Touch controls and performance are tuned for Android from the start, not ported later.' },
      { title: 'Zombie AI and combat', body: 'In progress: how the horde finds you, and how you hold it off.' },
      { title: 'Google Play', body: 'Planned as the studio’s first store release.' },
    ],
    g1: '#3f5f2a',
    g2: '#2a1d1d',
    glyph: 'S',
    island: 'gridlock',
  },
  {
    no: '03',
    slug: 'realm-rush',
    title: 'Realm Rush',
    tagline: 'Every tower bends the path.',
    genre: 'Tower Defense',
    platforms: ['PC'],
    status: 'prototype',
    blurb: 'A tower defense prototype where enemies re-route around every tower you place.',
    about: [
      'Realm Rush is a tower defense prototype built in Unity. Enemies find their way with breadth-first search (BFS) pathfinding, so each tower you place changes the route they take.',
      'It is a small prototype, not a released game.',
    ],
    features: [
      { title: 'BFS pathfinding', body: 'Enemies search the grid for the shortest open route and take it.' },
      { title: 'Placement matters', body: 'A tower is also a wall. Where you build decides where the enemies walk.' },
    ],
    g1: '#7a2d1d',
    g2: '#3d1b4f',
    glyph: 'R',
    island: 'emberfall',
    art: 'emberfall',
  },
  {
    no: '04',
    slug: 'endless-runner',
    title: 'Endless Runner',
    tagline: 'Run. Dodge. Collect.',
    genre: '3D Runner',
    platforms: ['PC', 'Mobile'],
    year: '2025',
    status: 'prototype',
    blurb: 'A 3D endless runner with a track built from procedural chunks.',
    about: [
      'Endless Runner is a 3D runner made in Unity. You run forward through an endless track, dodge obstacles, and collect coins and apples for as long as you can survive.',
      'The track is spawned in chunks using procedural generation, so no two runs are the same. It was built in 2025 and the source is on GitHub.',
    ],
    features: [
      { title: 'Procedural chunks', body: 'The path is assembled from reusable chunk prefabs as you run.' },
      { title: 'Obstacles and pickups', body: 'Random obstacles to dodge, coins and apples to grab.' },
      { title: 'Swipe or keyboard', body: 'Plays with swipe controls on a phone or the keyboard on PC.' },
      { title: 'Score UI', body: 'Score and distance tracking on screen.' },
    ],
    g1: '#3b2f8f',
    g2: '#0e5b74',
    glyph: 'E',
    island: 'void-drift',
    art: 'void-drift',
    storeUrl: 'https://github.com/leekonjk/Temple-Run',
    storeLabel: 'View source on GitHub',
  },
  {
    no: '05',
    slug: 'countdown',
    title: 'Countdown',
    tagline: 'One break. No time.',
    genre: 'Arcade',
    platforms: ['Game jam build'],
    status: 'prototype',
    blurb: 'A game-jam game: eat, hit the toilet and get back to class before the break ends.',
    about: [
      'Countdown was made for a game jam with the theme “countdown”. You have one break: eat, hit the toilet, and get back to class, while teachers chase you and friends won’t stop talking.',
      'After the jam we profiled it with the Unity Profiler, found it was CPU-bound at about 19 ms per frame, and optimised the scripts to remove the frame drops.',
    ],
    features: [
      { title: 'One break', body: 'The whole game is a single countdown. Everything you do costs time.' },
      { title: 'Teachers on your tail', body: 'Get caught and the break is over.' },
      { title: 'Mash to escape', body: 'Friends trap you in conversations. Mash buttons to get away.' },
      { title: 'Profiled and optimised', body: 'Frame drops traced to CPU-bound scripts and fixed.' },
    ],
    g1: '#5c3a14',
    g2: '#233a63',
    glyph: 'C',
    island: 'nova-post',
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
  description: 'A 22-second tour of leekon.studio: our games, four services, the Layerfall game page, the devlog, and the contact form.',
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
  { value: games.length, suffix: '', label: 'Games and prototypes' },
  { value: games.filter((g) => g.status === 'in-dev').length, suffix: '', label: 'In development' },
  { value: 2025, suffix: '', label: 'Founded' },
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
