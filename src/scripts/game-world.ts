// =====================================================================
// The Leekon archipelago — the home page's 3D world.
//
// One floating low-poly island per game, strung along a sea. The hero is the
// wide shot; scrolling the games tour flies the camera from island to
// island. Every model is built here from a handful of low-segment primitives
// with flat shading, so there is nothing to download beyond this module.
//
// Budget: flat Lambert shading, no shadows, no post-processing, a capped
// pixel ratio that drops on its own if frames run long, and the loop only
// runs while the world is on screen.
// =====================================================================
import {
  AdditiveBlending,
  BackSide,
  BoxGeometry,
  BufferGeometry,
  CanvasTexture,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  DodecahedronGeometry,
  Float32BufferAttribute,
  Fog,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  Object3D,
  OctahedronGeometry,
  PCFSoftShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  TorusKnotGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
} from 'three';

export interface WorldGame {
  slug: string;
  title: string;
  /** Island look to build; defaults to the slug. */
  island?: string;
}

export interface WorldOptions {
  games: WorldGame[];
  lite: boolean;
  still: boolean;
  night: boolean;
}

export interface GameWorld {
  start(): void;
  stop(): void;
  resize(): void;
  /** Pointer in -1..1 (x right, y up). */
  pointer(x: number, y: number): void;
  /** 0 = the wide shot; n = parked at island n (1-based), fractions travel. */
  fly(stop: number): void;
  setNight(night: boolean): void;
  /** Dev only: average ms for n GPU-flushed frames. */
  bench(n: number): number;
  dispose(): void;
}

const PALETTES = {
  day: {
    skyTop: 0x5fb4e8, skyBottom: 0xfbe3c4, fog: 0xfbe3c4,
    seaDeep: 0x1b7fa6, seaShallow: 0x5fd0d6, foam: 0xe9fbff,
    hemiSky: 0xfff3dd, hemiGround: 0x4a7a8c, hemi: 1.35,
    sun: 0xfff0d6, sunI: 2.1, glow: 0.55,
  },
  night: {
    skyTop: 0x0b1240, skyBottom: 0x8a3f7c, fog: 0x8a3f7c,
    seaDeep: 0x14286a, seaShallow: 0x3f66c8, foam: 0xd7b4ff,
    hemiSky: 0xb4acff, hemiGround: 0x3a2050, hemi: 1.7,
    sun: 0xffb4a2, sunI: 1.7, glow: 1.0,
  },
};

// the signature colour for each game's props
const ACCENT: Record<string, number> = {
  layerfall: 0xffb347,
  'void-drift': 0x6fe3ff,
  emberfall: 0xff6a3a,
  lumen: 0x6ff5d2,
  gridlock: 0x58a8ff,
  'nova-post': 0xffd36b,
};
const GRASS = [0x7bbf5a, 0x6fb35e, 0x8cc766, 0x68a95a, 0x86c05e, 0x74b866];

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function glowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

/** Where each island sits: zig-zagging away down the sea, so the next one is
    off to the side of the one you are visiting rather than behind it. */
function islandPosition(i: number) {
  return new Vector3(4 + (i % 2 === 0 ? 5.5 : -7) + Math.sin(i * 1.7) * 1.5, 2.2 + Math.sin(i * 2.1) * 0.9, -i * 13.5);
}

export function createGameWorld(canvas: HTMLCanvasElement, opts: WorldOptions): GameWorld {
  const R = rng(2026);
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
  let dprCap = opts.lite ? 1.25 : 1.5;
  let dpr = Math.min(devicePixelRatio || 1, dprCap);
  renderer.setPixelRatio(dpr);
  // real shadows ground the props on their islands; phones go without
  const shadows = !opts.lite;
  if (shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = PCFSoftShadowMap;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 260);
  const fog = new Fog(0xffffff, 55, 170);
  scene.fog = fog;

  const trash: { dispose(): void }[] = [];
  const keep = <T extends { dispose(): void }>(d: T) => (trash.push(d), d);
  const mats = new Map<string, MeshLambertMaterial>();
  const lambert = (color: number, emissive = 0) => {
    const key = `${color}:${emissive}`;
    let m = mats.get(key);
    if (!m) {
      m = keep(new MeshLambertMaterial({ color, emissive, flatShading: true }));
      mats.set(key, m);
    }
    return m;
  };
  const basic = (color: number) => keep(new MeshBasicMaterial({ color }));
  const glowMap = keep(glowTexture());
  const glowSprite = (color: number, size: number, opacity = 0.8) => {
    const s = new Sprite(keep(new SpriteMaterial({ map: glowMap, color, blending: AdditiveBlending, depthWrite: false, transparent: true, opacity })));
    s.scale.setScalar(size);
    s.userData.baseOpacity = opacity;
    glows.push(s);
    return s;
  };
  const glows: Sprite[] = [];
  const at = <T extends Object3D>(o: T, x: number, y: number, z: number) => (o.position.set(x, y, z), o);

  // ---- geometry, shared
  const G = {
    box: keep(new BoxGeometry(1, 1, 1)),
    cyl6: keep(new CylinderGeometry(1, 1, 1, 6)),
    cyl8: keep(new CylinderGeometry(1, 1, 1, 8)),
    cone6: keep(new ConeGeometry(1, 1, 6)),
    cone7: keep(new ConeGeometry(1, 1, 7)),
    ico0: keep(new IcosahedronGeometry(1, 0)),
    ico1: keep(new IcosahedronGeometry(1, 1)),
    dodec: keep(new DodecahedronGeometry(1, 0)),
    oct: keep(new OctahedronGeometry(1, 0)),
    sphere: keep(new SphereGeometry(1, 8, 6)),
  };
  const mesh = (geo: BufferGeometry, mat: Material, x = 0, y = 0, z = 0, sx = 1, sy = sx, sz = sx) => {
    const m = new Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    return m;
  };

  // ---- sky: one inside-out sphere with a vertical gradient
  const skyMat = keep(
    new ShaderMaterial({
      side: BackSide,
      depthWrite: false,
      uniforms: { uTop: { value: new Color() }, uBottom: { value: new Color() } },
      vertexShader: /* glsl */ `
        varying float vH;
        void main() { vH = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uTop; uniform vec3 uBottom; varying float vH;
        void main() { gl_FragColor = vec4(mix(uBottom, uTop, smoothstep(-0.05, 0.55, vH)), 1.0); }`,
    }),
  );
  const sky = new Mesh(keep(new SphereGeometry(200, 16, 12)), skyMat);
  scene.add(sky);

  // ---- stars (night only)
  const starGeo = keep(new BufferGeometry());
  const sp: number[] = [];
  for (let i = 0; i < (opts.lite ? 260 : 520); i++) {
    const a = R() * Math.PI * 2, e = 0.08 + R() * 1.3;
    sp.push(Math.cos(a) * Math.cos(e) * 190, Math.sin(e) * 190, Math.sin(a) * Math.cos(e) * 190 - 60);
  }
  starGeo.setAttribute('position', new Float32BufferAttribute(sp, 3));
  const starMat = keep(new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { uT: { value: 0 }, uA: { value: 1 } },
    vertexShader: /* glsl */ `
      uniform float uT; varying float vA;
      void main() { vA = 0.55 + 0.45 * sin(uT * 1.7 + position.x * 0.37); gl_PointSize = 2.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      uniform float uA; varying float vA;
      void main() { gl_FragColor = vec4(vec3(0.9, 0.92, 1.0), vA * uA); }`,
  }));
  const stars = new Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  // ---- the sea: a grid displaced in the vertex shader, faceted with
  // screen-space derivatives so every triangle reads as a flat low-poly face
  const seaMat = keep(
    new ShaderMaterial({
      uniforms: {
        uT: { value: 0 },
        uDeep: { value: new Color() }, uShallow: { value: new Color() }, uFoam: { value: new Color() },
        uFog: { value: new Color() }, uFogNear: { value: 55 }, uFogFar: { value: 170 },
        uSun: { value: new Vector3(0.4, 0.8, 0.3).normalize() },
      },
      vertexShader: /* glsl */ `
        uniform float uT; varying vec3 vW; varying float vD;
        void main() {
          vec3 p = position;
          vec4 w = modelMatrix * vec4(p, 1.0);
          w.y += sin(w.x * 0.18 + uT * 0.9) * 0.55 + cos(w.z * 0.22 + uT * 0.7) * 0.45 + sin((w.x + w.z) * 0.41 + uT * 1.3) * 0.18;
          vW = w.xyz;
          vec4 mv = viewMatrix * w;
          vD = -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: /* glsl */ `
        uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFoam; uniform vec3 uFog; uniform vec3 uSun;
        uniform float uFogNear; uniform float uFogFar;
        varying vec3 vW; varying float vD;
        void main() {
          vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
          if (n.y < 0.0) n = -n;
          float lit = clamp(dot(n, uSun), 0.0, 1.0);
          vec3 col = mix(uDeep, uShallow, smoothstep(-0.6, 0.9, vW.y) * 0.8 + lit * 0.25);
          col = mix(col, uFoam, smoothstep(0.75, 1.0, vW.y) * 0.6);
          col *= 0.75 + lit * 0.35;
          float f = smoothstep(uFogNear, uFogFar, vD);
          gl_FragColor = vec4(mix(col, uFog, f), 1.0);
        }`,
    }),
  );
  const seg = opts.lite ? 44 : 70;
  const sea = new Mesh(keep(new PlaneGeometry(260, 260, seg, seg)), seaMat);
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(0, -4.5, -60);
  scene.add(sea);

  // ---- light
  const hemi = new HemisphereLight(0xffffff, 0x000000, 1);
  const sun = new DirectionalLight(0xffffff, 2);
  const SUN_DIR = new Vector3(0.62, 0.72, 0.31).normalize();
  const SUN_RIGHT = new Vector3(0, 1, 0).cross(SUN_DIR).normalize();
  const SUN_UP = new Vector3().crossVectors(SUN_DIR, SUN_RIGHT).normalize();
  const TEXEL = 18 / 1536; // shadow frustum width / map size
  if (shadows) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(1536, 1536);
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.04;
    const sc = sun.shadow.camera;
    sc.left = -9; sc.right = 9; sc.top = 9; sc.bottom = -9; sc.near = 1; sc.far = 70;
    sc.updateProjectionMatrix();
  }
  scene.add(hemi, sun, sun.target);

  // ---- clouds: puffs of low-poly spheres
  const clouds = new Group();
  const cloudMat = lambert(0xffffff);
  for (let i = 0; i < (opts.lite ? 7 : 12); i++) {
    const c = new Group();
    const n = 3 + Math.floor(R() * 3);
    for (let k = 0; k < n; k++) {
      c.add(mesh(G.ico1, cloudMat, (k - n / 2) * 1.7 + R(), R() * 0.6, R() * 1.2, 1.3 + R() * 0.9, 1 + R() * 0.6, 1.2 + R() * 0.6));
    }
    c.position.set((R() * 2 - 1) * 50, 11 + R() * 9, -R() * 120 + 10);
    c.userData.speed = 0.3 + R() * 0.5;
    clouds.add(c);
  }
  scene.add(clouds);

  // ---- islands
  type Island = {
    group: Group;
    pos: Vector3;
    baseRot: number;
    spin: Object3D[];
    drift: { o: Object3D; y: number; ph: number }[];
    bob: number;
    focus: number;
    update?: (t: number) => void;
  };
  const islands: Island[] = [];

  // Knock a primitive out of true: every vertex is pushed by an amount keyed
  // on its position, so seams and caps move together and the shape stays
  // closed. This is what stops the rock reading as a cone.
  function rough<T extends BufferGeometry>(geo: T, amount: number, seed: number): T {
    const p = geo.getAttribute('position');
    const r = rng(seed);
    const seen = new Map<string, [number, number, number]>();
    for (let i = 0; i < p.count; i++) {
      const key = `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
      let d = seen.get(key);
      if (!d) {
        d = [(r() - 0.5) * amount, (r() - 0.5) * amount * 0.5, (r() - 0.5) * amount];
        seen.set(key, d);
      }
      p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
    }
    geo.computeVertexNormals();
    return keep(geo);
  }

  // what each game's island is made of
  const BIOME: Record<string, { ground: number; lip: number; trees: 'pine' | 'snow' | 'none' }> = {
    layerfall: { ground: 0x6d8a55, lip: 0x587446, trees: 'pine' },
    'void-drift': { ground: 0x322a63, lip: 0x241e4a, trees: 'none' },
    emberfall: { ground: 0xeaf1f6, lip: 0xcfdbe6, trees: 'snow' },
    lumen: { ground: 0x2f9c84, lip: 0x237665, trees: 'none' },
    gridlock: { ground: 0x5b7896, lip: 0x47617c, trees: 'none' },
    'nova-post': { ground: 0xe0b97e, lip: 0xc39a62, trees: 'none' },
  };
  const ROCK = [0x8c7b6c, 0x77685c, 0x9a8774, 0x6a5d53];

  function pine(g: Group, x: number, z: number, s: number, snow: boolean) {
    g.add(mesh(G.cyl6, lambert(0x6b4a2e), x, 0.35 + 0.3 * s, z, 0.1 * s, 0.6 * s, 0.1 * s));
    const tiers = [[0.62, 0.95, 0.75], [0.48, 0.8, 1.3], [0.32, 0.65, 1.78]];
    tiers.forEach(([r, h, y], k) => {
      g.add(mesh(G.cone7, lambert(snow ? 0x3d7a5c : [0x3f8f5a, 0x4a9d63, 0x58ab6c][k]), x, 0.3 + y * s, z, r * s, h * s, r * s));
      if (snow) g.add(mesh(G.cone7, lambert(0xf4f8fb), x, 0.3 + (y + 0.22) * s, z, r * 0.62 * s, h * 0.5 * s, r * 0.62 * s));
    });
  }

  function baseIsland(i: number, radius: number, slug: string) {
    const group = new Group();
    const biome = BIOME[slug] ?? BIOME.layerfall;
    const s = 100 + i * 17;
    // turf, with an overhanging lip
    group.add(mesh(rough(new CylinderGeometry(1.03, 1, 1, 11), 0.09, s), lambert(biome.ground), 0, 0.02, 0, radius, 0.5, radius));
    group.add(mesh(rough(new CylinderGeometry(1, 0.93, 1, 11), 0.08, s + 1), lambert(biome.lip), 0, -0.36, 0, radius * 1.01, 0.3, radius * 1.01));
    group.add(mesh(rough(new CylinderGeometry(0.95, 0.84, 1, 10), 0.1, s + 2), lambert(0x9c7650), 0, -0.72, 0, radius, 0.5, radius));
    // the rock below: three narrowing, twisted bands of strata, then a point
    const tiers: [number, number, number, number][] = [
      [0.86, 0.62, 1.15, -1.5],
      [0.64, 0.36, 1.25, -2.65],
      [0.38, 0.04, 1.5, -4.0],
    ];
    tiers.forEach(([rt, rb, h, y], k) => {
      const m = mesh(rough(new CylinderGeometry(rt, rb, 1, 8), 0.2, s + 3 + k), lambert(ROCK[(i + k) % ROCK.length]), (R() - 0.5) * 0.25, y, (R() - 0.5) * 0.25, radius, h, radius);
      m.rotation.y = R() * 2;
      group.add(m);
    });
    // boulders on the rim, chunks hanging under it
    for (let k = 0; k < 4; k++) {
      const a = R() * Math.PI * 2, d = radius * (0.7 + R() * 0.22);
      const b = mesh(G.dodec, lambert(ROCK[k % ROCK.length]), Math.cos(a) * d, 0.32, Math.sin(a) * d, 0.22 + R() * 0.28);
      b.rotation.set(R() * 3, R() * 3, R() * 3);
      group.add(b);
    }
    for (let k = 0; k < 3; k++) {
      const a = R() * Math.PI * 2, d = radius * (0.45 + R() * 0.3);
      group.add(mesh(G.dodec, lambert(ROCK[(k + 1) % ROCK.length]), Math.cos(a) * d, -1.3 - R() * 0.9, Math.sin(a) * d, 0.3 + R() * 0.3, 0.5 + R() * 0.4, 0.3 + R() * 0.3));
    }
    if (biome.trees !== 'none') {
      for (let k = 0; k < 4; k++) {
        const a = 2.2 + k * 0.62 + R() * 0.25, d = radius * (0.62 + R() * 0.2);
        pine(group, Math.cos(a) * d, Math.sin(a) * d, 0.75 + R() * 0.5, biome.trees === 'snow');
      }
    }
    return group;
  }

  // loose rocks adrift around an island
  function debris(isl: Island, radius: number) {
    for (let k = 0; k < 4; k++) {
      const a = R() * Math.PI * 2, d = radius * (1.15 + R() * 0.5);
      const o = mesh(G.dodec, lambert(ROCK[k % ROCK.length]), Math.cos(a) * d, -1 - R() * 2.4, Math.sin(a) * d, 0.16 + R() * 0.26);
      o.rotation.set(R() * 3, R() * 3, R() * 3);
      isl.group.add(o);
      isl.drift.push({ o, y: o.position.y, ph: R() * 6 });
    }
  }

  const torch = (g: Group, x: number, y: number, z: number) => {
    g.add(mesh(G.cyl6, lambert(0x5a3d25), x, y + 0.35, z, 0.05, 0.7, 0.05));
    g.add(mesh(G.cone6, basic(0xffa63a), x, y + 0.85, z, 0.11, 0.3, 0.11));
    g.add(at(glowSprite(0xff8a2a, 1.3, 0.8), x, y + 0.85, z));
  };

  const builders: Record<string, (g: Group, a: number, isl: Island) => void> = {
    // stone pillars standing in a lava pool, an open chest of gold on the tallest
    layerfall(g, a) {
      g.add(mesh(G.cyl8, basic(0xff6a1a), 0.25, 0.29, 0.2, 1.55, 0.04, 1.55));
      g.add(mesh(G.cyl8, basic(0xffc15a), 0.1, 0.3, 0.35, 0.7, 0.04, 0.55));
      g.add(at(glowSprite(0xff7a2a, 4.6, 0.5), 0.25, 0.7, 0.2));
      for (let k = 0; k < 9; k++) {
        const ang = (k / 9) * Math.PI * 2;
        g.add(mesh(G.dodec, lambert(0x4f463f), 0.25 + Math.cos(ang) * 1.62, 0.3, 0.2 + Math.sin(ang) * 1.62, 0.2 + (k % 3) * 0.06));
      }
      const stone = [0x766a60, 0x685d54, 0x84766a];
      const pillars: [number, number, number, number][] = [[-0.5, 0.0, 1.5, 0.62], [0.95, -0.35, 1.05, 0.56], [0.2, 0.55, 2.0, 0.66], [-0.15, -0.75, 0.7, 0.5]];
      pillars.forEach(([x, z, h, w], k) => {
        g.add(mesh(G.box, lambert(stone[k % 3]), x, 0.3 + h / 2, z, w, h, w));
        const slab = mesh(G.box, lambert(stone[(k + 1) % 3]), x, 0.36 + h, z, w * 1.28, 0.13, w * 1.28);
        slab.rotation.y = 0.2 + k * 0.4;
        g.add(slab);
        g.add(mesh(G.box, lambert(stone[(k + 2) % 3]), x + 0.03, 0.47 + h, z, w * 1.06, 0.1, w * 1.06));
      });
      const chest = new Group();
      chest.position.set(0.2, 2.86, 0.55);
      chest.rotation.y = -0.4;
      chest.add(mesh(G.box, lambert(0x7a4722), 0, 0, 0, 0.62, 0.34, 0.4));
      chest.add(mesh(G.box, lambert(a), 0, 0.06, 0, 0.66, 0.06, 0.44));
      chest.add(mesh(G.box, lambert(a), 0, 0, 0.2, 0.1, 0.16, 0.04));
      chest.add(mesh(G.box, basic(0xffd36b), 0, 0.18, 0, 0.54, 0.04, 0.32));
      const lid = mesh(G.box, lambert(0x8a5328), 0, 0.38, -0.22, 0.66, 0.14, 0.42);
      lid.rotation.x = -1.0;
      chest.add(lid);
      chest.add(at(mesh(G.oct, basic(0x7fe3ff), 0, 0, 0, 0.07), -0.12, 0.26, 0.02));
      chest.add(at(mesh(G.oct, basic(0xff6a8a), 0, 0, 0, 0.06), 0.14, 0.25, -0.04));
      chest.add(at(glowSprite(a, 2.2, 0.9), 0, 0.25, 0));
      g.add(chest);
      torch(g, -1.55, 0.25, 0.9);
      torch(g, 1.75, 0.25, 0.75);
      for (let k = 0; k < 7; k++) {
        const c = mesh(G.cyl8, lambert(0xf2c14e), -1.3 + R() * 0.7, 0.31, -0.9 - R() * 0.5, 0.08, 0.025, 0.08);
        g.add(c);
      }
    },
    // a banked neon circuit with a start gate and a racer on its lap
    'void-drift'(g, a, isl) {
      const tilt = -0.28;
      const track = new Group();
      track.position.y = 1.45;
      track.rotation.x = tilt;
      const ringA = mesh(keep(new TorusGeometry(1.95, 0.16, 4, 36)), lambert(0x1b1740), 0, 0, 0);
      ringA.rotation.x = Math.PI / 2;
      ringA.scale.set(1, 1, 0.35);
      const ringB = mesh(keep(new TorusGeometry(2.13, 0.035, 4, 36)), basic(a), 0, 0.03, 0);
      ringB.rotation.x = Math.PI / 2;
      const ringC = mesh(keep(new TorusGeometry(1.77, 0.035, 4, 36)), basic(0xff4fd8), 0, 0.03, 0);
      ringC.rotation.x = Math.PI / 2;
      track.add(ringA, ringB, ringC);
      g.add(track);
      // pylons holding the circuit up, lit at the tip
      for (let k = 0; k < 5; k++) {
        const ang = (k / 5) * Math.PI * 2 + 0.4;
        const x = Math.cos(ang) * 1.95, z = Math.sin(ang) * 1.95;
        const top = 1.45 - Math.sin(tilt) * z;
        g.add(mesh(G.cyl6, lambert(0x4a3fa0), x, 0.25 + top / 2, z, 0.07, top, 0.07));
        g.add(mesh(G.oct, basic(k % 2 ? a : 0xff4fd8), x, 0.4, z, 0.12));
      }
      // start gate
      const gate = new Group();
      gate.position.set(1.95, 0, 0);
      gate.add(mesh(G.box, lambert(0x6c5cff), 0, 0.45, -0.34, 0.08, 0.9, 0.08));
      gate.add(mesh(G.box, lambert(0x6c5cff), 0, 0.45, 0.34, 0.08, 0.9, 0.08));
      gate.add(mesh(G.box, basic(0xffffff), 0, 0.92, 0, 0.1, 0.14, 0.78));
      track.add(gate);
      const ship = new Group();
      const body = mesh(G.cone6, lambert(0xf3f4ff), 0, 0, 0, 0.17, 0.72, 0.17);
      body.rotation.x = Math.PI / 2;
      ship.add(body);
      ship.add(mesh(G.box, lambert(0x6c5cff), 0, -0.02, -0.12, 0.62, 0.04, 0.26));
      ship.add(mesh(G.box, lambert(0xff4fd8), 0, 0.12, -0.24, 0.04, 0.2, 0.18));
      ship.add(mesh(G.oct, basic(a), 0, 0.09, 0.08, 0.09));
      ship.add(mesh(G.box, basic(a), 0, 0, -0.78, 0.05, 0.03, 0.8));
      ship.add(at(glowSprite(a, 1.1, 0.9), 0, 0, -0.42));
      const lap = new Group();
      ship.position.set(1.95, 0.2, 0);
      ship.rotation.z = 0.35;
      lap.add(ship);
      track.add(lap);
      g.add(at(glowSprite(a, 5.5, 0.22), 0, 1.4, 0));
      isl.update = (t) => { lap.rotation.y = -t * 1.7; };
    },
    // a snowbound keep, its brazier the one warm thing on the island
    emberfall(g, a, isl) {
      const stone = lambert(0x8f8179), dark = lambert(0x75685f);
      g.add(mesh(G.cyl8, dark, 0, 0.55, 0, 0.95, 0.5, 0.95));
      g.add(mesh(G.cyl8, stone, 0, 1.65, 0, 0.68, 1.9, 0.68));
      g.add(mesh(G.cyl8, dark, 0, 2.72, 0, 0.92, 0.26, 0.92));
      for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2;
        const merlon = mesh(G.box, stone, Math.cos(ang) * 0.8, 3.0, Math.sin(ang) * 0.8, 0.24, 0.3, 0.24);
        merlon.rotation.y = -ang;
        g.add(merlon);
      }
      g.add(mesh(G.box, lambert(0x3a2a20), 0, 0.72, 0.64, 0.36, 0.62, 0.12)); // door
      [[0.68, 1.5, 0], [-0.3, 2.0, 0.6], [0.35, 2.1, 0.58]].forEach(([x, y, z]) => g.add(mesh(G.box, basic(0xffc46b), x, y, z, 0.1, 0.24, 0.1)));
      const flame = mesh(G.cone6, basic(a), 0, 3.35, 0, 0.4, 0.95, 0.4);
      const core = mesh(G.cone6, basic(0xffd98a), 0, 3.22, 0, 0.22, 0.55, 0.22);
      g.add(flame, core);
      g.add(at(glowSprite(a, 4.6, 0.85), 0, 3.4, 0));
      g.add(mesh(G.cyl6, lambert(0x5a3d25), -0.78, 3.35, 0.0, 0.03, 1.0, 0.03)); // banner
      g.add(mesh(G.box, lambert(0xc23a2a), -0.56, 3.62, 0, 0.42, 0.3, 0.03));
      // palisade, and drifts of snow
      for (let k = 0; k < 7; k++) {
        const ang = 0.2 + k * 0.27;
        g.add(mesh(G.cone6, lambert(0x6b4a2e), Math.cos(ang) * 1.85, 0.62, Math.sin(ang) * 1.85, 0.11, 0.85, 0.11));
      }
      [[-1.3, 0.9, 0.55], [1.2, -1.1, 0.4], [-0.4, -1.6, 0.35]].forEach(([x, z, r]) => g.add(mesh(G.ico1, lambert(0xf7fafc), x, 0.26, z, r, r * 0.45, r)));
      isl.update = (t) => {
        const f = 1 + Math.sin(t * 11) * 0.09 + Math.sin(t * 17.3) * 0.06;
        flame.scale.set(0.4 * f, 0.95 * (2 - f), 0.4 * f);
        flame.rotation.y = t * 2;
        core.scale.set(0.22, 0.55 * f, 0.22);
      };
    },
    // a crystal garden: one prism splitting a beam between two mirrors
    lumen(g, a, isl) {
      const crystal = (x: number, z: number, h: number, c: number, tilt: number) => {
        const m = mesh(G.oct, lambert(c, 0x0f3d35), x, 0.3 + h * 0.5, z, h * 0.28, h, h * 0.28);
        m.rotation.z = tilt;
        g.add(m);
      };
      [[-1.5, 0.7, 1.1, a, 0.2], [-1.2, 1.1, 0.7, 0xa9fff0, -0.25], [1.4, -0.9, 0.9, a, -0.15], [1.7, -0.5, 0.55, 0xff9be8, 0.3], [0.2, -1.6, 0.6, 0xa9fff0, 0.1]]
        .forEach(([x, z, h, c, tilt]) => crystal(x, z, h, c, tilt));
      const prism = new Group();
      prism.position.set(0, 2.25, 0);
      prism.add(mesh(G.oct, lambert(a, 0x1d5c50), 0, 0, 0, 0.62, 1.0, 0.62));
      for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        prism.add(mesh(G.oct, lambert(0xd6fff6, 0x2a7a6b), Math.cos(ang) * 1.05, Math.sin(ang * 2) * 0.25, Math.sin(ang) * 1.05, 0.12, 0.22, 0.12));
      }
      g.add(prism);
      g.add(at(glowSprite(a, 3.6, 0.8), 0, 2.25, 0));
      // emitter, beam in, two beams out to mirrors
      g.add(mesh(G.cyl6, lambert(0x2a6e62), -2.1, 1.0, 0.1, 0.16, 1.5, 0.16));
      g.add(mesh(G.ico0, basic(0xfffbe0), -2.1, 1.9, 0.1, 0.2));
      const beam = (x1: number, y1: number, x2: number, y2: number, c: number) => {
        const len = Math.hypot(x2 - x1, y2 - y1);
        const m = mesh(G.box, basic(c), (x1 + x2) / 2, (y1 + y2) / 2, 0.05, len, 0.05, 0.05);
        m.rotation.z = Math.atan2(y2 - y1, x2 - x1);
        g.add(m);
      };
      beam(-2.1, 1.9, 0, 2.25, 0xfffbe0);
      beam(0, 2.25, 2.0, 3.0, a);
      beam(0, 2.25, 2.1, 1.35, 0xff7ad9);
      [[2.0, 3.0, 0.5], [2.1, 1.35, -0.4]].forEach(([x, y, rz]) => {
        g.add(mesh(G.cyl6, lambert(0x2a6e62), x + 0.12, y / 2 + 0.1, 0.05, 0.05, y, 0.05));
        const mirror = mesh(G.box, lambert(0xdfeff5, 0x335566), x, y, 0.05, 0.06, 0.62, 0.5);
        mirror.rotation.z = rz;
        g.add(mirror);
      });
      isl.spin.push(prism);
    },
    // a tiled plaza, a knot floating over it, loose blocks waiting to be placed
    gridlock(g, a, isl) {
      for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) {
        if (Math.hypot(x, z) > 2.4) continue;
        g.add(mesh(G.box, lambert((x + z) % 2 === 0 ? 0x2c6fb3 : 0xe9f1f8), x * 0.62, 0.3, z * 0.62, 0.58, 0.07, 0.58));
      }
      const knot = mesh(keep(new TorusKnotGeometry(0.72, 0.23, 64, 6, 2, 3)), lambert(a), 0, 2.3, 0);
      g.add(knot);
      g.add(at(glowSprite(a, 3.4, 0.35), 0, 2.3, 0));
      const blocks: [number, number, number, number][] = [[-1.24, 0.55, 1.24, 0xff5c42], [-1.24, 0.98, 1.24, 0xffd36b], [1.24, 0.55, -1.24, 0x58a8ff], [1.24, 0.55, 0.62, 0x6ff5d2], [-0.62, 0.55, -1.24, 0xffd36b]];
      blocks.forEach(([x, y, z, c]) => g.add(mesh(G.box, lambert(c), x, y, z, 0.42, 0.42, 0.42)));
      [[-1.24, -1.24], [1.24, 1.24]].forEach(([x, z]) => {
        g.add(mesh(G.cyl6, lambert(0x47617c), x, 0.85, z, 0.09, 1.1, 0.09));
        g.add(mesh(G.ico0, basic(a), x, 1.5, z, 0.16));
      });
      isl.spin.push(knot);
    },
    // a desert relay station: launch pad, dish, parcels — and the round overhead
    'nova-post'(g, a, isl) {
      g.add(mesh(G.cyl8, lambert(0x8d8f98), 0.9, 0.31, 0.7, 0.85, 0.08, 0.85));
      const hazard = mesh(keep(new TorusGeometry(0.72, 0.05, 4, 16)), basic(a), 0.9, 0.36, 0.7);
      hazard.rotation.x = Math.PI / 2;
      g.add(hazard);
      // the post office: a hut with a striped awning and a mailbox
      g.add(mesh(G.box, lambert(0xf2eee6), -1.0, 0.72, -0.5, 1.05, 0.85, 0.85));
      const roof = mesh(G.cone6, lambert(0xff5c42), -1.0, 1.42, -0.5, 0.92, 0.55, 0.92);
      roof.rotation.y = Math.PI / 6;
      g.add(roof);
      g.add(mesh(G.box, lambert(0x3a5a8f), -1.0, 0.62, -0.06, 0.3, 0.55, 0.06));
      g.add(mesh(G.cyl6, lambert(0x5a3d25), -0.15, 0.6, 0.1, 0.04, 0.6, 0.04));
      g.add(mesh(G.box, lambert(0x3d7bd9), -0.15, 0.98, 0.1, 0.3, 0.2, 0.2));
      g.add(mesh(G.box, basic(0xff5c42), 0.02, 1.08, 0.1, 0.04, 0.16, 0.04));
      const parcels: [number, number, number, number][] = [[-0.2, 0.46, 1.2, 0.36], [0.22, 0.43, 1.25, 0.3], [-0.05, 0.78, 1.22, 0.26]];
      parcels.forEach(([x, y, z, s2]) => {
        g.add(mesh(G.box, lambert(0xb98a58), x, y, z, s2, s2, s2));
        g.add(mesh(G.box, lambert(0xf2eee6), x, y, z, s2 * 1.02, s2 * 1.02, s2 * 0.18));
      });
      // dish
      g.add(mesh(G.cyl6, lambert(0x8d8f98), 1.6, 0.8, -1.0, 0.06, 1.0, 0.06));
      const dish = mesh(G.cone7, lambert(0xe8ecf2), 1.6, 1.45, -1.0, 0.5, 0.3, 0.5);
      dish.rotation.set(-0.7, 0, 0.5);
      g.add(dish);
      g.add(mesh(G.ico0, basic(a), 1.7, 1.62, -1.12, 0.07));
      // the planet on the route, and the mail rocket making the run
      const orbit = new Group();
      orbit.position.set(0.3, 2.75, -0.3);
      orbit.scale.setScalar(0.85);
      const planet = mesh(G.ico1, lambert(0x6f9ad8), 0, 0, 0, 0.72);
      orbit.add(planet);
      orbit.add(at(mesh(G.ico0, lambert(0x8fd18a), 0, 0, 0, 0.3, 0.12, 0.34), 0.3, 0.58, 0.2));
      orbit.add(at(mesh(G.ico0, lambert(0x8fd18a), 0, 0, 0, 0.26, 0.1, 0.2), -0.45, -0.3, 0.45));
      const band = mesh(keep(new TorusGeometry(1.18, 0.035, 4, 28)), basic(a), 0, 0, 0);
      band.rotation.x = Math.PI / 2;
      const run = new Group();
      run.rotation.z = 0.42;
      run.add(band);
      const rocket = new Group();
      rocket.add(mesh(G.cyl6, lambert(0xf2eee6), 0, 0, 0, 0.11, 0.44, 0.11));
      rocket.add(mesh(G.cone6, lambert(0xff5c42), 0, 0.32, 0, 0.11, 0.2, 0.11));
      rocket.add(mesh(G.box, lambert(0xff5c42), 0, -0.2, 0, 0.34, 0.12, 0.03));
      rocket.add(mesh(G.box, lambert(0x3d7bd9), 0, 0.04, 0.1, 0.1, 0.1, 0.03));
      rocket.add(at(glowSprite(0xffb347, 0.9, 0.95), 0, -0.38, 0));
      rocket.position.set(1.18, 0, 0);
      rocket.rotation.x = Math.PI / 2;
      const lap = new Group();
      lap.add(rocket);
      run.add(lap);
      orbit.add(run);
      g.add(orbit);
      g.add(at(glowSprite(0x9fc4ff, 3.0, 0.3), 0.3, 2.75, -0.3));
      // cacti
      [[-1.9, 0.7], [1.0, -1.7]].forEach(([x, z]) => {
        g.add(mesh(G.cyl6, lambert(0x4f9d62), x, 0.7, z, 0.13, 0.9, 0.13));
        g.add(mesh(G.cyl6, lambert(0x4f9d62), x + 0.2, 0.8, z, 0.08, 0.4, 0.08));
      });
      isl.update = (t) => { lap.rotation.y = t * 1.1; planet.rotation.y = t * 0.25; };
    },
  };

  // motes of the island's colour rising around it: one draw for all of them
  const MOTES = opts.lite ? 12 : 22;
  const mp = new Float32Array(opts.games.length * MOTES * 3);
  const mc = new Float32Array(opts.games.length * MOTES * 3);
  const ms = new Float32Array(opts.games.length * MOTES);

  opts.games.forEach((game, i) => {
    const pos = islandPosition(i);
    const radius = 2.55 + (i % 2) * 0.25;
    const look = game.island ?? game.slug;
    const group = baseIsland(i, radius, look);
    group.position.copy(pos);
    const baseRot = R() * 0.6 - 0.3;
    group.rotation.y = baseRot;
    const isl: Island = { group, pos, baseRot, spin: [], drift: [], bob: R() * Math.PI * 2, focus: 0 };
    const accent = ACCENT[look] ?? 0xff5c42;
    (builders[look] ?? builders.gridlock)(group, accent, isl);
    debris(isl, radius);
    if (shadows) {
      group.traverse((o) => {
        if ((o as Mesh).isMesh) { o.castShadow = true; o.receiveShadow = true; }
      });
    }
    scene.add(group);
    islands.push(isl);

    const c = new Color(accent);
    for (let k = 0; k < MOTES; k++) {
      const j = (i * MOTES + k) * 3;
      const a2 = R() * Math.PI * 2, d = radius * (0.3 + R() * 1.0);
      mp[j] = pos.x + Math.cos(a2) * d;
      mp[j + 1] = pos.y + R() * 5;
      mp[j + 2] = pos.z + Math.sin(a2) * d;
      mc[j] = c.r; mc[j + 1] = c.g; mc[j + 2] = c.b;
      ms[i * MOTES + k] = R();
    }
  });

  const moteGeo = keep(new BufferGeometry());
  moteGeo.setAttribute('position', new Float32BufferAttribute(mp, 3));
  moteGeo.setAttribute('color', new Float32BufferAttribute(mc, 3));
  moteGeo.setAttribute('aSeed', new Float32BufferAttribute(ms, 1));
  const moteMat = keep(new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending, vertexColors: true,
    uniforms: { uT: { value: 0 }, uH: { value: 600 } },
    vertexShader: /* glsl */ `
      attribute float aSeed; uniform float uT; uniform float uH; varying vec3 vC; varying float vA;
      void main() {
        vec3 p = position;
        float life = fract(aSeed + uT * (0.05 + aSeed * 0.06));
        p.y += life * 3.2 - 1.0;
        p.x += sin(uT * 0.8 + aSeed * 30.0) * 0.25;
        vA = smoothstep(0.0, 0.2, life) * (1.0 - life);
        vC = color;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = (0.05 + aSeed * 0.07) * uH / -mv.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vC; varying float vA;
      void main() {
        vec2 d = gl_PointCoord - 0.5;
        float m = smoothstep(0.5, 0.0, length(d));
        gl_FragColor = vec4(vC * m * vA, 1.0);
      }`,
  }));
  const motes = new Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  scene.add(motes);

  // ---- palette
  let night = opts.night;
  function applyPalette() {
    const P = night ? PALETTES.night : PALETTES.day;
    skyMat.uniforms.uTop.value.setHex(P.skyTop);
    skyMat.uniforms.uBottom.value.setHex(P.skyBottom);
    fog.color.setHex(P.fog);
    renderer.setClearColor(P.fog, 1);
    seaMat.uniforms.uDeep.value.setHex(P.seaDeep);
    seaMat.uniforms.uShallow.value.setHex(P.seaShallow);
    seaMat.uniforms.uFoam.value.setHex(P.foam);
    seaMat.uniforms.uFog.value.setHex(P.fog);
    hemi.color.setHex(P.hemiSky);
    hemi.groundColor.setHex(P.hemiGround);
    hemi.intensity = P.hemi;
    sun.color.setHex(P.sun);
    sun.intensity = P.sunI;
    starMat.uniforms.uA.value = night ? 1 : 0;
    stars.visible = night;
    cloudMat.color.setHex(night ? 0x7a6aa8 : 0xffffff);
    glows.forEach((s) => { s.material.opacity = s.userData.baseOpacity * P.glow; });
  }
  applyPalette();

  // ---- camera path
  // stop 0 is the wide shot over the whole chain; stop n parks beside island
  // n. The path between them is a spline through the stops, so the camera
  // banks from one island to the next instead of turning corners.
  let W = 1, H = 1;
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 };
  let want = 0, now = 0;
  const N = opts.games.length;
  const camPos = new Vector3(), camAim = new Vector3(), focusAt = new Vector3();
  const P = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
  const T = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];

  function shot(stop: number, pos: Vector3, aim: Vector3) {
    const tall = MathUtils.clamp((1.35 - W / H) / 0.85, 0, 1);
    if (stop <= 0) {
      pos.set(-4 + tall * 8, 11.5 + tall * 9, 23 + tall * 20);
      aim.set(6.5 - tall * 2.5, 0 - tall * 15, -26);
      return;
    }
    const p = islandPosition(Math.min(stop, N) - 1);
    // wide screens: island right of centre, the card on the left
    // tall screens: island in the upper half, the card below it
    pos.set(p.x - 7.1 + tall * 7.1, p.y + 4.0 + tall * 3.2, p.z + 13.4 + tall * 5.2);
    aim.set(p.x - 3.9 + tall * 3.9, p.y + 1.15 - tall * 3.2, p.z);
  }

  const cr = (a: number, b: number, c: number, d: number, u: number) =>
    0.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u * u + (3 * b - a - 3 * c + d) * u * u * u);
  function spline(v: Vector3[], u: number, out: Vector3) {
    out.set(cr(v[0].x, v[1].x, v[2].x, v[3].x, u), cr(v[0].y, v[1].y, v[2].y, v[3].y, u), cr(v[0].z, v[1].z, v[2].z, v[3].z, u));
  }

  function placeCamera(time: number) {
    const s = MathUtils.clamp(now, 0, N);
    const i = Math.min(Math.floor(s), N - 1);
    for (let k = 0; k < 4; k++) shot(MathUtils.clamp(i - 1 + k, 0, N), P[k], T[k]);
    // dwell at each stop, glide between
    const e = MathUtils.smoothstep(s - i, 0.04, 0.96);
    spline(P, e, camPos);
    spline(T, e, camAim);
    const travel = Math.sin(e * Math.PI);
    camPos.y += travel * 1.1;
    // parked, the camera keeps drifting around the island; in flight it holds its line
    const idle = (1 - travel) * (opts.still ? 0 : 1);
    camPos.x += Math.sin(time * 0.32) * 0.7 * idle + ptr.x * 1.1;
    camPos.y += Math.sin(time * 0.21) * 0.25 * idle + ptr.y * 0.6;
    camPos.z += Math.cos(time * 0.32) * 0.4 * idle;
    camera.position.copy(camPos);
    camera.lookAt(camAim);

    // the shadow frustum follows whichever island the camera is on
    if (shadows) {
      focusAt.lerpVectors(islandPosition(Math.max(0, i - 1)), islandPosition(Math.min(N - 1, i)), e);
      // step the light in whole shadow-map texels, or every shadow edge
      // shimmers while the camera is in flight
      const rx = Math.round(focusAt.dot(SUN_RIGHT) / TEXEL) * TEXEL;
      const ry = Math.round(focusAt.dot(SUN_UP) / TEXEL) * TEXEL;
      const rz = focusAt.dot(SUN_DIR);
      focusAt.set(0, 0, 0).addScaledVector(SUN_RIGHT, rx).addScaledVector(SUN_UP, ry).addScaledVector(SUN_DIR, rz);
      sun.target.position.copy(focusAt);
      sun.position.copy(focusAt).addScaledVector(SUN_DIR, 34);
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width);
    H = Math.max(1, r.height);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.fov = W / H < 0.8 ? 55 : 42;
    camera.updateProjectionMatrix();
    moteMat.uniforms.uH.value = H * dpr;
    placeCamera(0);
  }

  // ---- loop
  let raf = 0, running = false, last = 0, t = 0, frames = 0, slow = 0;
  function frame(ts: number) {
    raf = 0;
    const dt = Math.min(0.05, (ts - last) / 1000 || 0.016);
    last = ts;
    if (!opts.still) t += dt;

    frames++;
    if (dt > 0.028) slow++;
    if (frames >= 120) {
      if (slow > 70 && dpr > 0.75) { dpr = Math.max(0.75, dpr - 0.25); dprCap = dpr; resize(); }
      frames = 0; slow = 0;
    }

    const k = opts.still ? 1 : 1 - Math.exp(-dt * 9);
    now += (want - now) * k;
    ptr.x += (ptr.tx - ptr.x) * (opts.still ? 1 : 1 - Math.exp(-dt * 3));
    ptr.y += (ptr.ty - ptr.y) * (opts.still ? 1 : 1 - Math.exp(-dt * 3));
    placeCamera(t);

    // On a tall screen the camera faces straight down the chain, so the
    // islands beyond the one you are visiting stack up behind it. Pull the
    // fog in as the tour starts and they sink into the sky instead.
    const tall = MathUtils.clamp((1.35 - W / H) / 0.85, 0, 1);
    const close = tall * MathUtils.clamp(now, 0, 1);
    fog.near = MathUtils.lerp(55, 27, close);
    fog.far = MathUtils.lerp(170, 52, close);
    seaMat.uniforms.uFogNear.value = fog.near;
    seaMat.uniforms.uFogFar.value = fog.far;

    islands.forEach((isl, i) => {
      // the island you are visiting wakes up: it lifts, grows and turns to you
      const near = 1 - MathUtils.smoothstep(Math.abs(now - (i + 1)), 0.15, 0.7);
      isl.focus += (near - isl.focus) * (opts.still ? 1 : 1 - Math.exp(-dt * 2.2));
      isl.group.position.y = isl.pos.y + Math.sin(t * 0.8 + isl.bob) * 0.22 + isl.focus * 0.2;
      isl.group.scale.setScalar(1 + isl.focus * 0.06);
      isl.group.rotation.y = isl.baseRot + Math.sin(t * 0.28 + i) * 0.22 * (0.35 + isl.focus);
      isl.group.rotation.z = Math.sin(t * 0.5 + i) * 0.012;
      isl.spin.forEach((o) => { o.rotation.y = t * 0.6; });
      isl.drift.forEach((d) => {
        d.o.position.y = d.y + Math.sin(t * 0.9 + d.ph) * 0.18;
        d.o.rotation.y = t * 0.2 + d.ph;
      });
      isl.update?.(t);
    });
    clouds.children.forEach((c) => {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 60) c.position.x = -60;
    });
    seaMat.uniforms.uT.value = t;
    starMat.uniforms.uT.value = t;
    moteMat.uniforms.uT.value = t;
    glows.forEach((s, i) => { s.material.opacity = s.userData.baseOpacity * (night ? 1 : 0.55) * (0.85 + Math.sin(t * 3 + i) * 0.15); });

    renderer.render(scene, camera);
    if (running && !opts.still) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  resize();

  return {
    start() {
      if (running) return;
      running = true;
      last = performance.now();
      kick();
    },
    stop() {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    },
    resize() { resize(); kick(); },
    pointer(x, y) {
      ptr.tx = x;
      ptr.ty = y;
      if (!running || opts.still) kick();
    },
    fly(stop) {
      want = stop;
      if (!running || opts.still) kick();
    },
    setNight(v) {
      night = v;
      applyPalette();
      kick();
    },
    bench(n) {
      const gl = renderer.getContext();
      const px = new Uint8Array(4);
      const t0 = performance.now();
      for (let i = 0; i < n; i++) {
        renderer.render(scene, camera);
        gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      }
      return (performance.now() - t0) / n;
    },
    dispose() {
      this.stop();
      trash.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}
