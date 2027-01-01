"use client";

import { useState } from "react";
import { BD_CARD, BG_INK, PAGE_X, R_CARD, RING_INK_FOCUS, SECTION_PAD, SHADOW_MEDIA, TEXT_INK, TEXT_INK_MUTED } from "@/lib/home-ui";
import {
  ARRIVING_BOXES,
  CAMERAS,
  CONTROL_BOXES,
  COUNTING_LINE,
  DOCK_BOXES,
  ENTRANCE_BOXES,
  FEED,
  FEEDS,
  FIRE_ORIGIN,
  ISO_PERSON_SCALE,
  ISO_VIEW,
  PARKING_BOXES,
  PEOPLE,
  STOCK_BOXES,
  TRIPWIRE,
  TRUCK_BOXES,
  YARD_BOXES,
  iso,
  isoFaces,
  isoPercent,
  isoPoints,
  type Box,
  type CameraId,
  type FeedShade,
  type Rect,
  type SceneCamera,
  type Tone,
  type Vec3,
} from "./building-scene-geometry";

const INK = "#0D0B4A";
const LINE = "#B9C7E0";
/** Corail de la marque (BRAND.accentCoral), réservé aux alertes. */
const ALERT = "#FF4320";
const TONES: Record<Tone, { top: string; left: string; right: string }> = {
  neutral: { top: "#FFFFFF", left: "#DEE7F5", right: "#CBD7EB" },
  accent: { top: "#8FE0E7", left: "#00B9C8", right: "#00707C" },
  ink: { top: "#56659A", left: "#3A4479", right: "#2A3166" },
  glass: { top: "#A9C0EA", left: "#8FABDF", right: "#7C99D2" },
  person: { top: "#8C9CC2", left: "#8C9CC2", right: "#8C9CC2" },
};
type Palette = Record<FeedShade | "sky" | "human", string>;
const DAY: Palette = {
  sky: "#1B2560",
  floor: "#31417F",
  wall: "#24306B",
  opening: "#4A72C8",
  line: "#8FB4F5",
  top: "#C3D6F7",
  sideA: "#7F9BD3",
  sideB: "#5F7CBC",
  ink: "#131A4C",
  glass: "#33457F",
  person: "#FFFFFF",
  human: "#FFFFFF",
  plate: "#FFFFFF",
  hot: "#FFFFFF",
};
/** Nuit éclairée en infrarouge : niveaux de gris. */
const NIGHT: Palette = { ...DAY, sky: "#050505", floor: "#4A4A4A", top: "#A3A3A3", sideA: "#7A7A7A", sideB: "#8A8A8A", human: "#F5F5F5" };
/** Image thermique : du froid (violet) au chaud (jaune). */
const HEAT: Palette = { ...DAY, sky: "#12063A", floor: "#1F0D55", wall: "#2B1170", top: "#6B21A8", sideA: "#581C97", sideB: "#4A1785", human: "#FB923C", hot: "#FDE047" };
const PALETTES: Partial<Record<CameraId, Palette>> = { infrared: NIGHT, thermal: HEAT };

/** Silhouette d’1,78 m, pieds à l’origine. */
const PERSON = "M-.2-1.42Q0-1.52.2-1.42L.27-.8.17-.78.15 0H.03L0-.72-.03 0H-.15L-.17-.78-.27-.8Z";

function Person({ x, y, scale, fill }: { x: number; y: number; scale: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
      <circle cy={-1.63} r={0.145} />
      <path d={PERSON} />
    </g>
  );
}

/** Flammes et fumée, base à l’origine, environ 1 m de haut. */
function Fire({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g fill="#94A3B8" opacity={0.45}>
        <circle cx={0.1} cy={-1.05} r={0.24} />
        <circle cx={-0.12} cy={-1.35} r={0.3} />
        <circle cx={0.16} cy={-1.7} r={0.36} />
      </g>
      <path d="M-.42 0C-.55-.35-.3-.5-.28-.78-.12-.68-.08-.55-.07-.45 0-.65.02-.85-.04-1.05.25-.88.32-.6.28-.42.36-.48.4-.56.4-.64.55-.4.5-.15.4 0Z" fill={ALERT} />
      <path d="M-.22 0C-.28-.2-.14-.3-.1-.46 0-.36.04-.28.04-.2.1-.26.13-.32.13-.4.28-.24.26-.1.2 0Z" fill="#FDBA4D" />
    </g>
  );
}

function IsoBoxes({ boxes }: { boxes: readonly Box[] }) {
  return boxes.map((b) => {
    const faces = isoFaces(b);
    const tone = TONES[b.tone ?? "neutral"];
    return (
      <g key={[...b.min, ...b.max].join()} stroke={b.tone ? "none" : LINE} strokeWidth={0.6} strokeLinejoin="round">
        <polygon points={faces.left} fill={tone.left} />
        <polygon points={faces.right} fill={tone.right} />
        <polygon points={faces.top} fill={tone.top} />
      </g>
    );
  });
}

function IsoPerson({ at, accent = false }: { at: Vec3; accent?: boolean }) {
  const [x, y] = iso(at);
  return (
    <>
      <ellipse cx={x} cy={y} rx={15} ry={6} fill={INK} opacity={0.1} />
      <Person x={x} y={y} scale={ISO_PERSON_SCALE} fill={accent ? INK : "#8C9CC2"} />
    </>
  );
}

function Coverage({ camera, active }: { camera: SceneCamera; active: boolean }) {
  const lens = camera.position;
  const [a, b, c, d] = camera.coverage;
  return (
    <g fill="#00B9C8" opacity={active ? 1 : 0.35} className="transition-opacity duration-300 motion-reduce:transition-none">
      <polygon points={isoPoints(camera.coverage)} fillOpacity={0.24} stroke="#00B9C8" strokeWidth={active ? 1.5 : 0} />
      {active ? (
        <>
          <polygon points={isoPoints([lens, a, b])} fillOpacity={0.1} />
          <polygon points={isoPoints([lens, d, c])} fillOpacity={0.1} />
        </>
      ) : null}
    </g>
  );
}

const wall = (pts: Vec3[], opacity: number) => (
  <polygon points={isoPoints(pts)} fill="#F3F7FF" fillOpacity={opacity} stroke={LINE} strokeWidth={1.5} strokeLinejoin="round" />
);
const wallX = (x: number, y0: number, y1: number, opacity: number, z1 = 3) => wall([[x, y0, 0], [x, y1, 0], [x, y1, z1], [x, y0, z1]], opacity);
const wallY = (y: number, x0: number, x1: number, opacity: number, z1 = 3) => wall([[x0, y, 0], [x1, y, 0], [x1, y, z1], [x0, y, z1]], opacity);

/** Écran du poste de sécurité, sur le mur du fond : une tuile par caméra. */
function WallScreen({ active }: { active: CameraId }) {
  const quad = (x0: number, x1: number, z0: number, z1: number) => isoPoints([[x0, 0.05, z0], [x1, 0.05, z0], [x1, 0.05, z1], [x0, 0.05, z1]]);
  return (
    <>
      <polygon points={quad(10.9, 14.5, 1.05, 2.7)} fill={INK} stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      {CAMERAS.map((c, i) => {
        const x = 11 + (i % 4) * 0.87;
        const z = i < 4 ? 1.92 : 1.13;
        return <polygon key={c.id} points={quad(x, x + 0.79, z, z + 0.7)} fill={c.id === active ? "#35CAD6" : "#2C3A7C"} />;
      })}
    </>
  );
}

function Building({ active }: { active: SceneCamera }) {
  const coverage = (id: CameraId) => <Coverage camera={CAMERAS.find((c) => c.id === id)!} active={active.id === id} />;
  const body = (id: CameraId) => <IsoBoxes boxes={[CAMERAS.find((c) => c.id === id)!.body]} />;
  const [fireX, fireY] = iso(FIRE_ORIGIN);
  const parkingLines = [-0.2, 2.9, 5.9].map((y): Vec3[] => [[17.8, y, 0], [22.8, y, 0]]);
  return (
    <svg viewBox={`${ISO_VIEW.x} ${ISO_VIEW.y} ${ISO_VIEW.width} ${ISO_VIEW.height}`} className="block h-auto w-full" aria-hidden>
      {/* Sol */}
      <polygon points={isoPoints([[-0.4, -0.4, 0], [16.4, -0.4, 0], [16.4, 10.4, 0], [-0.4, 10.4, 0]])} fill={INK} opacity={0.06} />
      <polygon points={isoPoints([[0, 0, 0], [16, 0, 0], [16, 10, 0], [0, 10, 0]])} fill="#FFFFFF" />

      {/* Stock */}
      {wallX(0, 0, 10, 1)}
      {wallY(0, 0, 9, 1)}
      {coverage("fire")}
      <IsoBoxes boxes={STOCK_BOXES.slice(0, -(STOCK_BOXES.length - 2) / 2)} />
      {body("fire")}
      <Fire x={fireX} y={fireY} scale={ISO_PERSON_SCALE} />
      <IsoBoxes boxes={STOCK_BOXES.slice(-(STOCK_BOXES.length - 2) / 2)} />

      {/* Poste de sécurité */}
      {wallX(9, 0, 10, 0.72)}
      {wallY(0, 9, 16, 1)}
      <WallScreen active={active.id} />
      {coverage("thermal")}
      {body("thermal")}
      <IsoBoxes boxes={CONTROL_BOXES} />
      <IsoPerson at={PEOPLE.operator} />

      {/* Accueil */}
      {wallY(4.5, 9, 16, 0.72)}
      {coverage(active.id === "panoramic" ? "panoramic" : "counting")}
      <polyline points={isoPoints(COUNTING_LINE)} stroke="#00707C" strokeWidth={2.5} strokeDasharray="5 4" />
      <IsoBoxes boxes={ENTRANCE_BOXES.slice(0, 1)} />
      {body("counting")}
      <IsoPerson at={PEOPLE.countingOut} accent={active.id === "counting" || active.id === "panoramic"} />
      <IsoPerson at={PEOPLE.countingIn} accent={active.id === "counting" || active.id === "panoramic"} />
      <IsoBoxes boxes={ENTRANCE_BOXES.slice(1)} />
      {body("panoramic")}

      {/* Façades vitrées, portes */}
      {wallY(10, 0, 16, 0.25)}
      {wallX(16, 0, 10, 0.25)}
      <g fill="#35CAD6" fillOpacity={0.14} stroke="#00B9C8" strokeWidth={2} strokeLinejoin="round">
        <polygon points={isoPoints([[3, 10, 0], [6, 10, 0], [6, 10, 2.6], [3, 10, 2.6]])} />
        <polygon points={isoPoints([[16, 6.1, 0], [16, 8.3, 0], [16, 8.3, 2.3], [16, 6.1, 2.3]])} />
        <polyline points={isoPoints([[16, 7.2, 0], [16, 7.2, 2.3]])} />
      </g>

      {/* Parking et entrée des véhicules */}
      {parkingLines.map((l) => (
        <polyline key={l[0][1]} points={isoPoints(l)} stroke={LINE} strokeWidth={2.5} />
      ))}
      {coverage("ptz")}
      {coverage("lapi")}
      <IsoBoxes boxes={PARKING_BOXES} />
      {body("ptz")}
      <IsoPerson at={PEOPLE.ptz} accent={active.id === "ptz"} />
      {body("lapi")}
      <IsoBoxes boxes={ARRIVING_BOXES} />

      {/* Quai */}
      {coverage("line")}
      <polyline points={isoPoints(TRIPWIRE)} stroke={ALERT} strokeWidth={3} />
      {body("line")}
      <IsoBoxes boxes={TRUCK_BOXES} />
      <IsoBoxes boxes={DOCK_BOXES} />
      <IsoPerson at={PEOPLE.line} accent={active.id === "line"} />

      {/* Cour */}
      {coverage("infrared")}
      {body("infrared")}
      <IsoBoxes boxes={YARD_BOXES} />
      <IsoPerson at={PEOPLE.infrared} accent={active.id === "infrared"} />

      {/* Câble de la caméra choisie jusqu’à l’écran */}
      <polyline
        points={isoPoints(active.cable)}
        fill="none"
        stroke="#00707C"
        strokeWidth={3}
        strokeDasharray="7 5"
        strokeLinejoin="round"
        className="animate-[dash_1.4s_linear_infinite] motion-reduce:animate-none"
      />
    </svg>
  );
}

function Bracket({ rect: { x, y, width, height }, color }: { rect: Rect; color: string }) {
  const k = Math.min(width, height) * 0.28;
  const d = `M${x} ${y + k}V${y}H${x + k}M${x + width - k} ${y}H${x + width}V${y + k}M${x + width} ${y + height - k}V${y + height}H${x + width - k}M${x + k} ${y + height}H${x}V${y + height - k}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" />;
}

const ALERTS: readonly CameraId[] = ["line", "fire", "thermal"];
/** Résultat de l’analyse, affiché en bas de l’image. Valeurs d’exemple. */
const READOUTS: Partial<Record<CameraId, string>> = {
  lapi: "AB-123-CD",
  line: "Ligne franchie",
  infrared: "Vision de nuit",
  fire: "Départ de feu",
  thermal: "Point chaud",
  counting: "Entrées 24, sorties 18",
  panoramic: "Vue du plafond",
  ptz: "Suivi en cours",
};

/** L’écran : ce que la caméra choisie voit réellement dans la scène. */
function Monitor({ camera, index }: { camera: SceneCamera; index: number }) {
  const { id } = camera;
  const feed = FEEDS[id];
  const palette = PALETTES[id] ?? DAY;
  const alert = ALERTS.includes(id);
  const cx = FEED.width / 2;
  const cy = FEED.height / 2;
  return (
    <div>
      <div className={`p-2.5 sm:p-3 ${BG_INK} ${R_CARD} ${SHADOW_MEDIA}`}>
        <div className="relative overflow-hidden rounded-lg">
          <svg viewBox={`0 0 ${FEED.width} ${FEED.height}`} className="block h-auto w-full" role="img" aria-label={`Exemple d’image : ${camera.title}`}>
            <defs>
              <radialGradient id="ir-light" cx="50%" cy="58%" r="62%">
                <stop offset="35%" stopColor="#000" stopOpacity={0} />
                <stop offset="100%" stopColor="#000" stopOpacity={0.92} />
              </radialGradient>
              <radialGradient id="heat-halo">
                <stop offset="0%" stopColor="#FDE047" />
                <stop offset="45%" stopColor="#FB923C" stopOpacity={0.75} />
                <stop offset="100%" stopColor="#DB2777" stopOpacity={0} />
              </radialGradient>
              <clipPath id="fisheye">
                <circle cx={cx} cy={cy} r={192} />
              </clipPath>
            </defs>
            <rect width={FEED.width} height={FEED.height} fill={id === "panoramic" ? "#050A2E" : palette.sky} />
            <g clipPath={id === "panoramic" ? "url(#fisheye)" : undefined}>
              {feed.items.map((item, i) =>
                item.kind === "polygon" ? (
                  <polygon key={i} points={item.points} fill={palette[item.shade]} stroke={palette.sky} strokeWidth={0.8} strokeLinejoin="round" />
                ) : (
                  <Person key={i} x={item.x} y={item.y} scale={item.scale} fill={palette.human} />
                ),
              )}
            </g>
            {id === "thermal" ? (
              <ellipse
                cx={feed.targets[0].x + feed.targets[0].width / 2}
                cy={feed.targets[0].y + feed.targets[0].height / 2}
                rx={feed.targets[0].width * 0.75}
                ry={feed.targets[0].height * 0.75}
                fill="url(#heat-halo)"
              />
            ) : null}
            {id === "infrared" ? <rect width={FEED.width} height={FEED.height} fill="url(#ir-light)" /> : null}
            {feed.flame ? <Fire {...feed.flame} /> : null}
            {feed.line ? (
              <line
                x1={feed.line[0][0]}
                y1={feed.line[0][1]}
                x2={feed.line[1][0]}
                y2={feed.line[1][1]}
                stroke={alert ? ALERT : "#8FE0E7"}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={alert ? undefined : "12 10"}
              />
            ) : null}
            {feed.targets.map((t) => (
              <Bracket key={`${t.x}-${t.y}`} rect={t} color={alert ? ALERT : id === "lapi" ? "#35CAD6" : "#FFFFFF"} />
            ))}
            {id === "ptz" ? (
              <g fill="#FFFFFF" opacity={0.85}>
                <path d={`M${cx} 16l12 16h-24zM${cx} ${FEED.height - 16}l12-16h-24zM16 ${cy}l16-12v24zM${FEED.width - 16} ${cy}l-16-12v24z`} />
              </g>
            ) : null}
          </svg>
          {/* Ligne d’analyse qui parcourt l’image. */}
          <span key={id} className="pointer-events-none absolute inset-x-0 top-0 h-0.5 animate-[screen-scan_5s_linear_infinite] bg-brand-teal opacity-0 motion-reduce:animate-none" aria-hidden />
          <p className="absolute left-3 top-3 rounded-md bg-[#0D0B4A]/85 px-2.5 py-1 text-sm font-semibold text-white">Caméra {index + 1}</p>
          <p
            className={`absolute right-3 top-3 rounded-md px-2.5 py-1 text-sm font-semibold ${alert ? "bg-[#C92A0C] text-white" : `bg-white ${TEXT_INK}`} ${id === "lapi" ? "font-mono text-lg! tracking-wider" : ""}`}
          >
            {READOUTS[id]}
          </p>
        </div>
      </div>
      <div className={`mx-auto h-5 w-16 ${BG_INK}`} aria-hidden />
      <div className={`mx-auto h-2 w-40 rounded-full ${BG_INK}`} aria-hidden />
    </div>
  );
}

/** Bâtiment interactif : on choisit une caméra, l’écran affiche son image. */
export function BuildingScene() {
  const [activeId, setActiveId] = useState<CameraId>("lapi");
  const index = CAMERAS.findIndex((c) => c.id === activeId);
  const active = CAMERAS[index];

  return (
    <section className={PAGE_X}>
      <div className={`mx-auto w-full max-w-screen-xl ${SECTION_PAD} pb-0! sm:pb-0! lg:pb-0!`}>
        <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${TEXT_INK}`}>
          Une caméra de surveillance pour chaque besoin
        </h2>
        <p className={`mt-4 max-w-2xl text-base sm:text-lg ${TEXT_INK_MUTED}`}>
          Lire une plaque, voir la nuit, repérer un départ de feu : choisissez une caméra et regardez son image à l’écran.
          Ce bâtiment est un exemple. Le plan du vôtre se fait pendant l’audit.
        </p>

        <div className={`mt-8 grid items-center gap-6 bg-brand-teal-soft p-3 sm:mt-10 sm:p-6 lg:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)] lg:gap-6 lg:p-6 ${R_CARD} ${BD_CARD}`}>
          <div className="relative">
            <Building active={active} />
            {CAMERAS.map((c, i) => {
              const selected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  aria-label={`Caméra ${i + 1}, ${c.title}`}
                  onClick={() => setActiveId(c.id)}
                  style={isoPercent([c.position[0], c.position[1], c.body.max[2] + 0.35])}
                  className={`absolute flex size-7 -translate-x-1/2 -translate-y-full cursor-pointer items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors after:absolute after:-inset-1 sm:size-9 sm:text-base ${RING_INK_FOCUS} focus-visible:outline-none focus-visible:ring-4 ${
                    selected ? `border-[#0D0B4A] text-white ${BG_INK}` : `border-brand-teal-deep bg-white hover:bg-brand-teal-soft ${TEXT_INK}`
                  }`}
                >
                  {selected ? (
                    <span className="pointer-events-none absolute -inset-0.5 -z-10 animate-[marker-ring_2.4s_ease-out_infinite] rounded-full border-2 border-brand-teal motion-reduce:hidden" aria-hidden />
                  ) : null}
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="mx-auto w-full max-w-xl px-1 pb-3 sm:px-0 sm:pb-0">
            <Monitor camera={active} index={index} />
            <div className="mt-5 min-h-32" aria-live="polite">
              <h3 className={`font-display text-xl font-bold leading-snug ${TEXT_INK}`}>{active.title}</h3>
              <p className={`mt-1 ${TEXT_INK_MUTED}`}>{active.caption}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 lg:col-span-2 lg:grid-cols-4 lg:gap-2.5" role="group" aria-label="Types de caméras">
            {CAMERAS.map((c, i) => {
              const selected = c.id === activeId;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveId(c.id)}
                  className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-sm font-semibold leading-tight transition-colors sm:gap-2.5 sm:px-4 sm:text-base ${RING_INK_FOCUS} focus-visible:outline-none focus-visible:ring-4 ${
                    selected ? `border-[#0D0B4A] text-white ${BG_INK}` : `border-[#0D0B4A]/15 bg-white hover:border-brand-teal-deep ${TEXT_INK}`
                  }`}
                >
                  <span className={selected ? "text-brand-teal-mid" : "text-brand-teal-deep"}>{i + 1}</span>
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
        <p className={`mt-5 max-w-3xl ${TEXT_INK_MUTED}`}>
          D’autres détections existent selon le matériel : présence dans une zone interdite, objet abandonné ou retiré,
          stationnement prolongé, chute d’une personne, port du casque. Parlez-nous de votre besoin.
        </p>
      </div>
    </section>
  );
}
