"use client";

import { useState } from "react";
import { BTN_PRIMARY_INK, PAGE_X, R_CARD, SECTION_PAD, TEXT_INK, TEXT_INK_MUTED } from "@/lib/home-ui";
import { BRANDS, PHASES } from "./content";

const INK = "#0D0B4A";
const TEAL = "#00B9C8";
const DEEP = "#00707C";

/** Position, direction (degrés) et portée de chaque caméra sur le plan. */
const CAMERAS = [
  { x: 222, y: 312, angle: -52, reach: 190, spread: 66 },
  { x: 594, y: 52, angle: 128, reach: 205, spread: 62 },
  { x: 46, y: 332, angle: 20, reach: 200, spread: 58 },
  { x: 594, y: 332, angle: 162, reach: 220, spread: 52 },
] as const;
const RECORDER = { x: 382, y: 76 } as const;

const polar = (x: number, y: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
};

/** Plan d’un local type, complété à chaque étape (0 : audit, 3 : maintenance). */
function Plan({ phase }: { phase: number }) {
  const show = (on: boolean) => ({ opacity: on ? 1 : 0 });
  const layer = "transition-opacity duration-500 motion-reduce:transition-none";
  return (
    <svg viewBox="0 0 640 480" className="h-auto w-full" role="img" aria-label={PHASES[phase].planLabel}>
      <defs>
        <pattern id="plan-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="9" height="9" fill="#FFFFFF" />
          <path d="M0 0V9" stroke="#0D0B4A" strokeOpacity="0.28" strokeWidth="3" />
        </pattern>
        <clipPath id="plan-inside">
          <rect x="40" y="40" width="560" height="280" />
        </clipPath>
        <clipPath id="plan-outside">
          <rect x="16" y="326" width="608" height="138" />
        </clipPath>
      </defs>

      {/* Parking et local */}
      <rect x="16" y="320" width="608" height="144" rx="12" fill="#DDEBEE" />
      {[150, 230, 310, 390, 470].map((x) => (
        <path key={x} d={`M${x} 390V456`} stroke="#FFFFFF" strokeWidth="4" />
      ))}
      <rect x="40" y="40" width="560" height="280" fill="#FFFFFF" />

      {/* Champs des caméras */}
      <g className={layer} style={show(phase >= 2)}>
        {CAMERAS.map((c, i) => (
          <g key={i} clipPath={`url(#${i < 2 ? "plan-inside" : "plan-outside"})`}>
            <path
              className="animate-[camera-pan_5s_ease-in-out_infinite_alternate] motion-reduce:animate-none"
              style={{ transformOrigin: `${c.x}px ${c.y}px`, animationDelay: `${i * -1.7}s` }}
              d={`M${c.x} ${c.y}L${polar(c.x, c.y, c.reach, c.angle - c.spread / 2)}A${c.reach} ${c.reach} 0 0 1 ${polar(c.x, c.y, c.reach, c.angle + c.spread / 2)}Z`}
              fill={TEAL}
              fillOpacity="0.28"
            />
          </g>
        ))}
      </g>

      {/* Murs */}
      <path d="M150 320H40V40H600V320H568M492 320H210M200 40V150M200 205V230H40M430 40V120M430 180V320" fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />

      {/* Bureau : hors champ */}
      <g className={layer} style={show(phase >= 2)}>
        <rect x="52" y="52" width="136" height="166" rx="6" fill="url(#plan-hatch)" />
        <rect x="70" y="117" width="100" height="34" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        <text x="120" y="140" textAnchor="middle" fontSize="17" fontWeight="600" fill={INK}>
          Non filmé
        </text>
      </g>

      <g fontSize="19" fontWeight="600" fill={INK} textAnchor="middle">
        <text x="120" y="100" style={show(phase < 2)} className={layer}>
          Bureau
        </text>
        <text x="312" y="200">Accueil</text>
        <text x="515" y="226">Réserve</text>
        <text x="312" y="442" style={{ paintOrder: "stroke", stroke: "#DDEBEE", strokeWidth: 8 }}>
          Parking
        </text>
      </g>

      {/* 1. Audit */}
      <g className={layer} style={show(phase === 0)}>
        {[
          [180, 320],
          [530, 320],
        ].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="27" fill="#FFFFFF" stroke={DEEP} strokeWidth="4" />
            <path d={`M${x} ${y + 12}V${y - 11}M${x - 9} ${y - 2}L${x} ${y - 12}L${x + 9} ${y - 2}`} fill="none" stroke={DEEP} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        <rect x="444" y="54" width="142" height="62" rx="8" fill={TEAL} fillOpacity="0.16" stroke={DEEP} strokeWidth="2.5" strokeDasharray="7 6" />
        <text x="515" y="91" textAnchor="middle" fontSize="17" fontWeight="600" fill={DEEP}>
          Angle mort
        </text>
        <rect x="488" y="376" width="122" height="62" rx="8" fill={TEAL} fillOpacity="0.16" stroke={DEEP} strokeWidth="2.5" strokeDasharray="7 6" />
        <text x="549" y="413" textAnchor="middle" fontSize="17" fontWeight="600" fill={DEEP}>
          Peu éclairé
        </text>
      </g>

      {/* 2. Câbles et enregistreur */}
      <g className={layer} style={show(phase >= 1)}>
        <path
          d={`M${RECORDER.x} ${RECORDER.y}H222V312M222 306H46V332M${RECORDER.x} ${RECORDER.y}H586V60M586 76V332`}
          fill="none"
          stroke={DEEP}
          strokeWidth="3.5"
          strokeDasharray="2 8"
          strokeLinecap="round"
          strokeOpacity={phase === 1 ? 1 : 0.45}
        />
        <rect x={RECORDER.x - 38} y={RECORDER.y - 17} width="76" height="34" rx="7" fill={INK} />
        <circle cx={RECORDER.x - 22} cy={RECORDER.y} r="4.5" fill={TEAL} />
        <path d={`M${RECORDER.x - 8} ${RECORDER.y}H${RECORDER.x + 24}`} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
        <text x={RECORDER.x} y={RECORDER.y + 40} textAnchor="middle" fontSize="16" fontWeight="600" fill={INK} style={show(phase === 1)}>
          Enregistreur
        </text>
        {CAMERAS.map((c, i) => (
          <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.angle})`}>
            <circle r="17" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <rect x="-9" y="-6" width="14" height="12" rx="3" fill={INK} />
            <path d="M5 -2L11 -6V6L5 2Z" fill={INK} />
          </g>
        ))}
      </g>

      {/* 4. Contrôles */}
      <g className={layer} style={show(phase === 3)}>
        {[...CAMERAS, { x: RECORDER.x + 36, y: RECORDER.y - 4 }].map((c, i) => (
          <g key={i} transform={`translate(${c.x + (c.x > 590 ? -20 : 18)} ${c.y + (c.y < 60 ? 20 : -17)})`}>
            <circle r="13" fill={DEEP} stroke="#FFFFFF" strokeWidth="3" />
            <path d="M-5.5 0.5L-1.5 4.5L6 -4" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/** « De l’audit à la maintenance » : quatre étapes, un même plan qui se complète. */
export function CameraPlan({ formId }: { formId: string }) {
  const [phase, setPhase] = useState(0);

  return (
    <section className={`bg-brand-teal-soft ${PAGE_X}`}>
      <div className={`mx-auto w-full max-w-screen-xl ${SECTION_PAD}`}>
        <h2 className={`max-w-4xl font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${TEXT_INK}`}>
          De l’audit à la maintenance de vos caméras de surveillance
        </h2>
        <p className={`mt-4 max-w-2xl text-base sm:text-lg ${TEXT_INK_MUTED}`}>
          Tout part d’un plan de vos locaux. Voici comment il se complète, sur l’exemple d’un petit commerce.
        </p>

        <div className="mt-8 grid items-start gap-6 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-12">
          <div className={`bg-white p-3 sm:p-6 lg:order-2 ${R_CARD}`}>
            <Plan phase={phase} />
          </div>
          <div className="grid gap-2.5">
            {PHASES.map((p, i) => {
              const on = phase === i;
              return (
                <button
                  key={p.title}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPhase(i)}
                  className={`w-full cursor-pointer rounded-2xl border p-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-deep focus-visible:ring-offset-2 sm:px-5 ${
                    on ? "border-brand-teal-deep bg-white" : "border-transparent hover:bg-white/70"
                  }`}
                >
                  <span className={`flex items-center gap-3 font-display text-lg font-bold leading-snug sm:text-xl ${TEXT_INK}`}>
                    <span className={`flex size-8 shrink-0 items-center justify-center rounded-full text-base ${on ? "bg-brand-teal-deep text-white" : "bg-white text-brand-teal-deep"}`}>{i + 1}</span>
                    {p.title}
                  </span>
                  <span className={`mt-1.5 block pl-11 text-base ${TEXT_INK_MUTED}`}>{p.text}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
          <a href={`#${formId}`} className={`${BTN_PRIMARY_INK} shrink-0`}>
            Demander un audit
          </a>
          <p className={`max-w-2xl ${TEXT_INK_MUTED}`}>
            Nous travaillons notamment avec {BRANDS.slice(0, -1).join(", ")} et {BRANDS[BRANDS.length - 1]}. Le matériel se choisit après l’audit.
          </p>
        </div>
      </div>
    </section>
  );
}
