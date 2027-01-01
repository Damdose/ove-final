/**
 * Géométrie du bâtiment illustré (unités : mètres).
 * La même scène sert à deux rendus : la vue isométrique du bâtiment, et l’image
 * réellement « vue » par chaque caméra, calculée en perspective.
 *
 * Repère : x vers la droite, y vers la gauche, z vers le haut.
 */

export type Vec3 = readonly [number, number, number];
export type Tone = "neutral" | "accent" | "ink" | "glass" | "person";
export interface Box {
  min: Vec3;
  max: Vec3;
  tone?: Tone;
}
export type CameraId = "lapi" | "line" | "infrared" | "fire" | "thermal" | "counting" | "panoramic" | "ptz";

const round = (n: number) => Math.round(n * 10) / 10;
const toPoints = (pts: readonly (readonly [number, number])[]) => pts.map(([a, b]) => `${round(a)},${round(b)}`).join(" ");

// --- Scène ---

const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, tone?: Tone): Box => ({
  min: [x0, y0, z0],
  max: [x1, y1, z1],
  tone,
});

/** Rayonnage : trois niveaux de tablettes et leurs cartons. */
function rack(x0: number, x1: number, y0: number, y1: number): Box[] {
  const out: Box[] = [];
  for (const z of [0.1, 0.95, 1.8]) {
    out.push(box(x0, y0, z, x1, y1, z + 0.08));
    for (let y = y0 + 0.15, i = 0; y + 0.9 <= y1; y += 1.15, i += 1) {
      if ((i + Math.round(z)) % 4 !== 3) out.push(box(x0 + 0.1, y, z + 0.08, x1 - 0.1, y + 0.9, z + 0.66));
    }
  }
  return out;
}

const car = (x: number, y: number): Box[] => [
  box(x + 0.5, y + 0.05, 0, x + 1.1, y + 1.75, 0.35, "ink"),
  box(x + 2.9, y + 0.05, 0, x + 3.5, y + 1.75, 0.35, "ink"),
  box(x, y, 0.3, x + 4, y + 1.8, 0.85),
  box(x + 0.9, y + 0.15, 0.85, x + 3.1, y + 1.65, 1.32, "glass"),
  box(x + 1, y + 0.2, 1.32, x + 3, y + 1.6, 1.42),
];

export const STOCK_BOXES: Box[] = [
  ...rack(0.7, 1.9, 0.9, 8.4),
  box(4.6, 6.1, 0, 5.7, 7.2, 0.15),
  box(4.7, 6.2, 0.15, 5.6, 7.1, 0.95),
  ...rack(6.5, 7.7, 0.9, 8.4),
];
export const CONTROL_BOXES: Box[] = [
  // Armoire électrique, puis bureau de l’opérateur.
  box(15.2, 0.5, 0, 15.8, 1.7, 2),
  box(11, 1.9, 0, 14.4, 2.7, 0.8),
];
export const ENTRANCE_BOXES: Box[] = [
  box(10.3, 5, 0, 13, 5.8, 1.05),
  box(10.6, 9, 0, 13.2, 9.7, 0.45),
  box(10.6, 9.55, 0.45, 13.2, 9.8, 0.95),
];
export const TRUCK_BOXES: Box[] = [
  box(3.3, 12.4, 0, 5.7, 13.1, 0.5, "ink"),
  box(3.3, 15.6, 0, 5.7, 16.3, 0.5, "ink"),
  box(3.2, 12, 0.5, 5.8, 15.5, 3),
  box(3.3, 15.6, 0.5, 5.7, 16.9, 2.2),
  box(3.45, 16.88, 1.3, 5.55, 16.93, 2, "glass"),
];
export const DOCK_BOXES: Box[] = [box(9.3, 11.6, 0, 10.2, 12.5, 0.85)];
export const YARD_BOXES: Box[] = [
  box(11.3, 13.6, 0, 12.5, 14.5, 1.2),
  box(14.7, 12.6, 0, 15.9, 13.4, 0.9),
  box(14.7, 13.7, 0, 15.9, 14.5, 0.9),
];
export const PARKING_BOXES: Box[] = [...car(18.2, 0.4), ...car(18.2, 3.6)];
/** Véhicule qui se présente à l’entrée, phares tournés vers la caméra LAPI. */
export const ARRIVING_BOXES: Box[] = [
  ...car(18.2, 8),
  box(18.17, 8.12, 0.55, 18.2, 8.5, 0.74, "person"),
  box(18.17, 9.3, 0.55, 18.2, 9.68, 0.74, "person"),
];

export const PEOPLE = {
  operator: [12.7, 3.4, 0],
  line: [7.3, 13.15, 0],
  infrared: [13.5, 14.6, 0],
  countingIn: [14.3, 6.7, 0],
  countingOut: [12.9, 7.9, 0],
  ptz: [22.5, 6.9, 0],
} as const satisfies Record<string, Vec3>;

/** Repères dessinés à la fois sur le bâtiment et sur l’image des caméras. */
export const TRIPWIRE: readonly [Vec3, Vec3] = [[6, 13.1, 0], [9.6, 13.1, 0]];
export const COUNTING_LINE: readonly [Vec3, Vec3] = [[15.2, 5.9, 0], [15.2, 8.5, 0]];
export const FIRE_ORIGIN: Vec3 = [5.15, 6.65, 0.95];
const PLATE: Vec3[] = [[18.16, 8.62, 0.42], [18.16, 9.18, 0.42], [18.16, 9.18, 0.56], [18.16, 8.62, 0.56]];
const HOT_SPOT: Vec3[] = [[15.19, 0.8, 1.05], [15.19, 1.4, 1.05], [15.19, 1.4, 1.65], [15.19, 0.8, 1.65]];

export interface SceneCamera {
  id: CameraId;
  /** Nom court, sur les boutons. */
  label: string;
  title: string;
  caption: string;
  position: Vec3;
  target: Vec3;
  focal?: number;
  /** Boîtier posé sur le mur ou au plafond. */
  body: Box;
  /** Zone couverte au sol. */
  coverage: Vec3[];
  /** Câble jusqu’à l’écran du poste de sécurité. */
  cable: Vec3[];
}

const TO_SCREEN: Vec3[] = [[12.7, 0, 3], [12.7, 0, 2.7]];

export const CAMERAS: readonly SceneCamera[] = [
  {
    id: "lapi",
    label: "Lecture de plaques",
    title: "Lecture de plaques (LAPI)",
    caption: "Elle lit la plaque des véhicules à l’entrée de votre parking, pour ouvrir une barrière ou garder une trace des passages.",
    position: [16.4, 8.9, 1.6],
    target: [18.3, 8.9, 0.72],
    body: box(16.05, 8.7, 1.45, 16.9, 9.1, 1.8, "accent"),
    coverage: [[17, 8.5, 0], [20, 7.7, 0], [20, 10.1, 0], [17, 9.3, 0]],
    cable: [[16, 8.9, 1.8], [16, 8.9, 3], [16, 0, 3], ...TO_SCREEN],
  },
  {
    id: "line",
    label: "Franchissement",
    title: "Franchissement de ligne",
    caption: "Vous tracez une ligne sur l’image. Si quelqu’un la traverse aux heures que vous avez fixées, vous recevez une alerte.",
    position: [7.6, 10.3, 2.9],
    target: [6.9, 14.2, 0.9],
    body: box(7.4, 10.05, 2.4, 7.8, 10.9, 2.75, "accent"),
    coverage: [[6.7, 11.3, 0], [5.9, 15.8, 0], [10.2, 15.8, 0], [8.4, 11.3, 0]],
    cable: [[7.6, 10, 2.75], [7.6, 10, 3], [9, 10, 3], [9, 0, 3], ...TO_SCREEN],
  },
  {
    id: "infrared",
    label: "Infrarouge",
    title: "Infrarouge, pour la nuit",
    caption: "Elle éclaire la scène avec une lumière invisible à l’œil nu. L’image reste lisible la nuit, en noir et blanc.",
    position: [13.2, 10.3, 2.9],
    target: [13.4, 14.5, 0.8],
    body: box(13, 10.05, 2.4, 13.4, 10.9, 2.75, "accent"),
    coverage: [[12.5, 11.3, 0], [11, 15.6, 0], [16.2, 15.6, 0], [14, 11.3, 0]],
    cable: [[13.2, 10, 2.75], [13.2, 10, 3], [16, 10, 3], [16, 0, 3], ...TO_SCREEN],
  },
  {
    id: "fire",
    label: "Feu et fumée",
    title: "Détection de feu et de fumée",
    caption: "Elle repère des flammes ou de la fumée dans un grand volume. Elle complète votre système de sécurité incendie, sans le remplacer.",
    position: [4.2, 0.4, 2.7],
    target: [4.2, 6, 0.9],
    body: box(4, 0.05, 2.4, 4.4, 0.9, 2.75, "accent"),
    coverage: [[3.5, 2, 0], [2.1, 9.6, 0], [6.3, 9.6, 0], [4.9, 2, 0]],
    cable: [[4.2, 0, 2.75], [4.2, 0, 3], ...TO_SCREEN],
  },
  {
    id: "thermal",
    label: "Thermique",
    title: "Thermique",
    caption: "Elle montre la chaleur, même dans le noir complet. Ici, elle signale une armoire électrique qui chauffe trop.",
    position: [9.5, 1.3, 2.6],
    target: [15.2, 1.6, 1.15],
    focal: 620,
    body: box(9.05, 1.1, 2.4, 9.9, 1.5, 2.75, "accent"),
    coverage: [[10.6, 0.8, 0], [15.9, 0.1, 0], [15.9, 4.3, 0], [10.6, 1.8, 0]],
    cable: [[9, 1.3, 2.75], [9, 1.3, 3], [9, 0, 3], ...TO_SCREEN],
  },
  {
    id: "counting",
    label: "Comptage",
    title: "Comptage de personnes",
    caption: "Elle compte les entrées et les sorties, pour mesurer la fréquentation ou respecter une jauge.",
    position: [9.5, 7.2, 2.6],
    target: [14.6, 7.2, 1],
    body: box(9.05, 7, 2.4, 9.9, 7.4, 2.75, "accent"),
    coverage: [[11, 6.3, 0], [15.9, 4.8, 0], [15.9, 9.7, 0], [11, 8.1, 0]],
    cable: [[9, 7.2, 2.75], [9, 7.2, 3], [9, 0, 3], ...TO_SCREEN],
  },
  {
    id: "panoramic",
    label: "Panoramique 360°",
    title: "Panoramique 360°",
    caption: "Fixée au plafond, elle couvre toute une pièce avec un seul appareil.",
    position: [13, 7.2, 2.95],
    target: [13, 7.2, 0],
    body: box(12.75, 6.95, 2.78, 13.25, 7.45, 3, "accent"),
    coverage: [[9.1, 4.6, 0], [15.9, 4.6, 0], [15.9, 9.9, 0], [9.1, 9.9, 0]],
    cable: [[13, 7.2, 3], [13, 4.5, 3], [13, 0, 3], ...TO_SCREEN],
  },
  {
    id: "ptz",
    label: "Motorisée (PTZ)",
    title: "Motorisée (PTZ)",
    caption: "Elle tourne, s’incline et zoome, pour suivre une personne ou un véhicule à distance.",
    position: [16.4, 4.4, 2.9],
    target: [22.3, 6.6, 0.85],
    focal: 880,
    body: box(16.05, 4.15, 2.3, 16.65, 4.65, 2.8, "accent"),
    coverage: [[17.4, 4.3, 0], [23.4, 5, 0], [23.4, 8.2, 0], [17.4, 5.2, 0]],
    cable: [[16, 4.4, 2.8], [16, 4.4, 3], [16, 0, 3], ...TO_SCREEN],
  },
];

// --- Vue isométrique ---

const UNIT = 36;
const COS30 = Math.sqrt(3) / 2;
export const ISO_VIEW = { x: -468, y: -150, width: 1185, height: 790 } as const;

export const iso = ([x, y, z]: Vec3): [number, number] => [round((x - y) * COS30 * UNIT), round(((x + y) / 2 - z) * UNIT)];
export const isoPoints = (pts: readonly Vec3[]) => toPoints(pts.map(iso));
export const ISO_PERSON_SCALE = UNIT;

/** Position d’un point en % du cadre, pour poser un bouton HTML par-dessus le dessin. */
export function isoPercent(p: Vec3): { left: string; top: string } {
  const [x, y] = iso(p);
  return {
    left: `${round(((x - ISO_VIEW.x) / ISO_VIEW.width) * 100)}%`,
    top: `${round(((y - ISO_VIEW.y) / ISO_VIEW.height) * 100)}%`,
  };
}

/** Les trois faces visibles d’un volume en vue isométrique. */
export function isoFaces({ min: [x0, y0, z0], max: [x1, y1, z1] }: Box) {
  return {
    top: isoPoints([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]]),
    left: isoPoints([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]]),
    right: isoPoints([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]]),
  };
}

// --- Image des caméras (perspective) ---

export const FEED = { width: 640, height: 400 } as const;
const DEFAULT_FOCAL = 390;
/** Objectif très grand angle : pixels par radian. */
const FISHEYE_SCALE = 148;
const NEAR = 0.3;

const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec3, b: Vec3): Vec3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = (a: Vec3): Vec3 => {
  const n = Math.hypot(...a);
  return [a[0] / n, a[1] / n, a[2] / n];
};

export type FeedShade = "floor" | "wall" | "opening" | "line" | "top" | "sideA" | "sideB" | "ink" | "glass" | "person" | "plate" | "hot";
export type Point = readonly [number, number];
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}
export type FeedItem =
  | { kind: "polygon"; points: string; shade: FeedShade }
  | { kind: "person"; x: number; y: number; scale: number };
export interface Feed {
  items: FeedItem[];
  /** Ce que l’analyse d’image entoure. */
  targets: Rect[];
  /** Ligne virtuelle (franchissement, comptage). */
  line?: readonly [Point, Point];
  flame?: { x: number; y: number; scale: number };
}

const quadX = (x: number, y0: number, y1: number, z0: number, z1: number): Vec3[] => [[x, y0, z0], [x, y1, z0], [x, y1, z1], [x, y0, z1]];
const quadY = (y: number, x0: number, x1: number, z0: number, z1: number): Vec3[] => [[x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1]];
const quadZ = (x0: number, x1: number, y0: number, y1: number): Vec3[] => [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];

const ENTRANCE_BACKDROP: [Vec3[], FeedShade][] = [
  [quadZ(9, 16, 4.5, 10), "floor"],
  [quadX(16, 4.5, 10, 0, 3), "wall"],
  [quadY(4.5, 9, 16, 0, 3), "wall"],
  [quadY(10, 9, 16, 0, 3), "wall"],
  [quadX(15.98, 6.1, 8.3, 0, 2.3), "opening"],
  [quadX(15.97, 7.17, 7.23, 0, 2.3), "line"],
];
const OUTDOOR_FLOOR: [Vec3[], FeedShade] = [quadZ(-60, 90, -60, 90), "floor"];

interface FeedSet {
  backdrop: [Vec3[], FeedShade][];
  boxes: Box[];
  people?: Vec3[];
  /** Surfaces posées sur un volume, dessinées en dernier. */
  decals?: [Vec3[], FeedShade][];
}

const FEED_SETS: Record<CameraId, FeedSet> = {
  lapi: { backdrop: [OUTDOOR_FLOOR], boxes: [...ARRIVING_BOXES, ...PARKING_BOXES], decals: [[PLATE, "plate"]] },
  line: { backdrop: [OUTDOOR_FLOOR], boxes: [...TRUCK_BOXES, ...DOCK_BOXES], people: [PEOPLE.line] },
  infrared: { backdrop: [OUTDOOR_FLOOR], boxes: YARD_BOXES, people: [PEOPLE.infrared] },
  fire: {
    backdrop: [
      [quadZ(0, 9, 0, 10), "floor"],
      [quadY(10, 0, 9, 0, 3), "wall"],
      [quadX(0, 0, 10, 0, 3), "wall"],
      [quadX(9, 0, 10, 0, 3), "wall"],
      [quadY(9.98, 3, 6, 0, 2.6), "opening"],
    ],
    boxes: STOCK_BOXES,
  },
  thermal: {
    backdrop: [
      [quadZ(9, 16, 0, 4.5), "floor"],
      [quadX(16, 0, 4.5, 0, 3), "wall"],
      [quadY(0, 9, 16, 0, 3), "wall"],
      [quadY(4.5, 9, 16, 0, 3), "wall"],
    ],
    boxes: CONTROL_BOXES,
    people: [PEOPLE.operator],
    decals: [[HOT_SPOT, "hot"]],
  },
  counting: { backdrop: ENTRANCE_BACKDROP, boxes: ENTRANCE_BOXES, people: [PEOPLE.countingIn, PEOPLE.countingOut] },
  panoramic: {
    backdrop: [...ENTRANCE_BACKDROP, [quadX(9, 4.5, 10, 0, 3), "wall"]],
    boxes: [
      ...ENTRANCE_BOXES,
      ...[PEOPLE.countingIn, PEOPLE.countingOut].flatMap(([x, y]) => [
        box(x - 0.16, y - 0.24, 0, x + 0.16, y + 0.24, 1.45, "person"),
        box(x - 0.12, y - 0.12, 1.47, x + 0.12, y + 0.12, 1.75, "person"),
      ]),
    ],
  },
  ptz: {
    backdrop: [OUTDOOR_FLOOR, [quadZ(17.8, 22.8, 2.85, 2.97), "line"], [quadZ(17.8, 22.8, 5.85, 5.97), "line"]],
    boxes: PARKING_BOXES,
    people: [PEOPLE.ptz],
  },
};

function buildFeed(camera: SceneCamera): Feed {
  const fisheye = camera.id === "panoramic";
  const focal = camera.focal ?? DEFAULT_FOCAL;
  const forward = unit(sub(camera.target, camera.position));
  // Dans ce repère, « droite » = haut × avant. À la verticale, on prend l’axe x.
  const right: Vec3 = fisheye ? [1, 0, 0] : unit(cross([0, 0, 1], forward));
  const up = cross(forward, right);
  const view = (p: Vec3): Vec3 => {
    const d = sub(p, camera.position);
    return [dot(d, right), dot(d, up), dot(d, forward)];
  };
  const project = ([x, y, z]: Vec3): Point => {
    if (fisheye) {
      const flat = Math.hypot(x, y) || 1e-6;
      const r = Math.atan2(flat, z) * FISHEYE_SCALE;
      return [FEED.width / 2 + (x / flat) * r, FEED.height / 2 - (y / flat) * r];
    }
    return [FEED.width / 2 + (x / z) * focal, FEED.height / 2 - (y / z) * focal];
  };
  const polygon = (pts: readonly Vec3[]): string | null => {
    const v = pts.map(view);
    if (fisheye) {
      // Les droites deviennent des courbes : on découpe chaque arête.
      const fine = v.flatMap((a, i) => {
        const b = v[(i + 1) % v.length];
        return Array.from({ length: 12 }, (_, k): Vec3 => {
          const t = k / 12;
          return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
        });
      });
      return toPoints(fine.map(project));
    }
    const clipped: Vec3[] = [];
    v.forEach((a, i) => {
      const b = v[(i + 1) % v.length];
      const aIn = a[2] >= NEAR;
      const bIn = b[2] >= NEAR;
      if (aIn) clipped.push(a);
      if (aIn !== bIn) {
        const t = (NEAR - a[2]) / (b[2] - a[2]);
        clipped.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]);
      }
    });
    return clipped.length > 2 ? toPoints(clipped.map(project)) : null;
  };
  const at = (p: Vec3): Point => {
    const [x, y] = project(view(p));
    return [round(x), round(y)];
  };
  const bounds = (pts: readonly Vec3[], margin: number): Rect => {
    const p = pts.map(at);
    const xs = p.map(([x]) => x);
    const ys = p.map(([, y]) => y);
    const x = Math.min(...xs) - margin;
    const y = Math.min(...ys) - margin;
    return { x: round(x), y: round(y), width: round(Math.max(...xs) + margin - x), height: round(Math.max(...ys) + margin - y) };
  };

  const { backdrop, boxes, people = [], decals = [] } = FEED_SETS[camera.id];
  const flat = (list: [Vec3[], FeedShade][]) =>
    list.flatMap(([pts, shade]): FeedItem[] => {
      const points = polygon(pts);
      return points ? [{ kind: "polygon", points, shade }] : [];
    });

  const targets: Rect[] = [];
  const sorted: { depth: number; items: FeedItem[] }[] = boxes.map(({ min, max, tone }) => {
    const [x0, y0, z0] = min;
    const [x1, y1, z1] = max;
    const [cx, cy, cz] = camera.position;
    const faces: [boolean, Vec3[], FeedShade][] = [
      [cx < x0, quadX(x0, y0, y1, z0, z1), "sideA"],
      [cx > x1, quadX(x1, y0, y1, z0, z1), "sideA"],
      [cy < y0, quadY(y0, x0, x1, z0, z1), "sideB"],
      [cy > y1, quadY(y1, x0, x1, z0, z1), "sideB"],
      [cz > z1, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], "top"],
    ];
    const nearest: Vec3 = [Math.min(Math.max(cx, x0), x1), Math.min(Math.max(cy, y0), y1), Math.min(Math.max(cz, z0), z1)];
    const center: Vec3 = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2];
    return {
      depth: Math.hypot(...sub(nearest, camera.position)) + Math.hypot(...sub(center, camera.position)),
      items: faces.flatMap(([visible, pts, shade]): FeedItem[] => {
        const points = visible ? polygon(pts) : null;
        return points ? [{ kind: "polygon", points, shade: tone && tone !== "neutral" && tone !== "accent" ? tone : shade }] : [];
      }),
    };
  });

  for (const feet of people) {
    const [fx, fy] = at(feet);
    const [, hy] = at([feet[0], feet[1], 1.78]);
    const scale = (fy - hy) / 1.78;
    sorted.push({
      depth: 2 * Math.hypot(...sub([feet[0], feet[1], 0.9], camera.position)),
      items: [{ kind: "person", x: fx, y: fy, scale: round(scale) }],
    });
    if (camera.id !== "thermal") {
      targets.push({ x: round(fx - scale * 0.42), y: round(hy - scale * 0.1), width: round(scale * 0.84), height: round(fy - hy + scale * 0.2) });
    }
  }
  sorted.sort((a, b) => b.depth - a.depth);

  const feed: Feed = { items: [...flat(backdrop), ...sorted.flatMap((s) => s.items), ...flat(decals)], targets };
  if (camera.id === "lapi") targets.push(bounds(PLATE, 10));
  if (camera.id === "thermal") targets.push(bounds(HOT_SPOT, 14));
  if (camera.id === "line") feed.line = [at(TRIPWIRE[0]), at(TRIPWIRE[1])];
  if (camera.id === "counting") feed.line = [at(COUNTING_LINE[0]), at(COUNTING_LINE[1])];
  if (camera.id === "fire") {
    const [x, y] = at(FIRE_ORIGIN);
    const [, top] = at([FIRE_ORIGIN[0], FIRE_ORIGIN[1], FIRE_ORIGIN[2] + 1]);
    const scale = y - top;
    feed.flame = { x, y, scale: round(scale) };
    targets.push({ x: round(x - scale * 0.75), y: round(y - scale * 1.25), width: round(scale * 1.5), height: round(scale * 2.2) });
  }
  return feed;
}

export const FEEDS = Object.fromEntries(CAMERAS.map((c) => [c.id, buildFeed(c)])) as Record<CameraId, Feed>;
