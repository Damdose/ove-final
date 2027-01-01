"use client";

import { useState } from "react";
import { BTN_PRIMARY_INK, PAGE_X, R_CARD, RING_INK_FOCUS, SECTION_PAD, TEXT_INK, TEXT_INK_MUTED } from "@/lib/home-ui";
import { DEPARTMENTS, REGION_LABELS, type RegionId } from "@/lib/service-area";
import { DEPARTMENT_SHAPES, MAP_VIEW, OFFICE } from "./service-area-geometry";

const INNER_RING = ["75", "92", "93", "94"];
/** Choix « autre département » : le reste de la France. */
const ELSEWHERE = "autre";
/** Loupe sur Paris et la petite couronne, placée dans l’angle libre de la carte. */
const ZOOM = { x: 884, y: 112, r: 104, scale: 2.75, cx: 776, cy: 339 } as const;

function Shapes({ codes, active, onPick, thin }: { codes: string[]; active: string | null; onPick: (code: string) => void; thin?: boolean }) {
  // Le département choisi est dessiné en dernier, pour que son contour reste entier.
  const ordered = [...codes].sort((a, b) => Number(a === active) - Number(b === active));
  return ordered.map((code) => {
    const region = DEPARTMENTS.find((d) => d.code === code)?.region;
    const rest = region === "idf" ? "fill-[#4CC5D0] hover:fill-[#22B3C0]" : "fill-[#A9DDE3] hover:fill-[#4CC5D0]";
    return (
      <path
        key={code}
        d={DEPARTMENT_SHAPES[code].d}
        onClick={() => onPick(code)}
        className={`cursor-pointer stroke-white transition-colors ${code === active ? "fill-[#0D0B4A]" : rest}`}
        strokeWidth={thin ? 0.8 : 2}
        strokeLinejoin="round"
      />
    );
  });
}

/** Zone d’intervention : carte cliquable et liste des départements (équivalent au clavier). */
export function ServiceArea({ formId }: { formId: string }) {
  const [active, setActive] = useState<string | null>(null);
  const department = DEPARTMENTS.find((d) => d.code === active);
  const outer = DEPARTMENTS.map((d) => d.code).filter((c) => !INNER_RING.includes(c));

  return (
    <section className={PAGE_X}>
      <div className={`mx-auto w-full max-w-screen-xl ${SECTION_PAD}`}>
        <h2 className={`font-display text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] ${TEXT_INK}`}>
          Installation de caméras en <span className="whitespace-nowrap">Île-de-France</span>, en Normandie et partout en France
        </h2>
        <p className={`mt-4 max-w-2xl text-base sm:text-lg ${TEXT_INK_MUTED}`}>
          Nous venons pour l’audit, la pose et la maintenance. Nos chantiers sont principalement en Île-de-France et en Normandie, et nous nous déplaçons dans toute la France.
        </p>

        <div className={`mt-8 grid items-center gap-8 bg-brand-teal-soft p-4 sm:mt-10 sm:p-8 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-12 ${R_CARD}`}>
          <svg
            viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
            className="h-auto w-full"
            role="img"
            aria-label="Carte de nos deux régions principales : les huit départements d’Île-de-France et les cinq de Normandie"
          >
            <defs>
              <clipPath id="area-zoom">
                <circle cx={ZOOM.x} cy={ZOOM.y} r={ZOOM.r} />
              </clipPath>
            </defs>
            <Shapes codes={outer} active={active} onPick={setActive} />
            <Shapes codes={INNER_RING} active={active} onPick={setActive} thin />
            <g className="pointer-events-none select-none font-display font-bold" textAnchor="middle" fontSize={27} aria-hidden>
              {outer.map((code) => (
                <text key={code} x={DEPARTMENT_SHAPES[code].x} y={DEPARTMENT_SHAPES[code].y + 9} fill={code === active ? "#FFFFFF" : "#0D0B4A"}>
                  {code}
                </text>
              ))}
            </g>

            {/* Ondes qui partent des bureaux de Boulogne-Billancourt. */}
            <g className="pointer-events-none motion-reduce:hidden" fill="none" stroke="#0D0B4A" strokeWidth={2.5} aria-hidden>
              {[0, -3.5].map((delay) => (
                <circle
                  key={delay}
                  cx={OFFICE.x}
                  cy={OFFICE.y}
                  r={250}
                  vectorEffect="non-scaling-stroke"
                  className="animate-[signal_7s_ease-out_infinite]"
                  style={{ transformOrigin: `${OFFICE.x}px ${OFFICE.y}px`, animationDelay: `${delay}s` }}
                />
              ))}
            </g>

            {/* Loupe */}
            <g aria-hidden>
              <circle cx={ZOOM.cx} cy={ZOOM.cy} r={37} fill="none" stroke="#0D0B4A" strokeWidth={2.5} className="pointer-events-none" />
              <path d={`M${ZOOM.cx - 23} ${ZOOM.cy - 29}L${ZOOM.x - 89} ${ZOOM.y + 54}M${ZOOM.cx + 31} ${ZOOM.cy - 20}L${ZOOM.x + 52} ${ZOOM.y + 90}`} stroke="#0D0B4A" strokeWidth={2} className="pointer-events-none" />
              <circle cx={ZOOM.x} cy={ZOOM.y} r={ZOOM.r} fill="#FFFFFF" />
              <g clipPath="url(#area-zoom)">
                <g transform={`translate(${ZOOM.x} ${ZOOM.y}) scale(${ZOOM.scale}) translate(${-ZOOM.cx} ${-ZOOM.cy})`}>
                  <Shapes codes={["77", "78", "91", "95", ...INNER_RING]} active={active} onPick={setActive} thin />
                </g>
              </g>
              <circle cx={ZOOM.x} cy={ZOOM.y} r={ZOOM.r} fill="none" stroke="#0D0B4A" strokeWidth={3} className="pointer-events-none" />
              <g className="pointer-events-none select-none font-display font-bold" textAnchor="middle" fontSize={25}>
                {INNER_RING.map((code) => {
                  const dx = code === "92" ? -5 : 0;
                  const dy = code === "92" ? -10 : 0;
                  return (
                    <text
                      key={code}
                      x={ZOOM.x + (DEPARTMENT_SHAPES[code].x + dx - ZOOM.cx) * ZOOM.scale}
                      y={ZOOM.y + (DEPARTMENT_SHAPES[code].y + dy - ZOOM.cy) * ZOOM.scale + 9}
                      fill={code === active ? "#FFFFFF" : "#0D0B4A"}
                    >
                      {code}
                    </text>
                  );
                })}
              </g>
              <circle
                cx={ZOOM.x + (OFFICE.x - ZOOM.cx) * ZOOM.scale}
                cy={ZOOM.y + (OFFICE.y - ZOOM.cy) * ZOOM.scale}
                r={8}
                fill="#FFFFFF"
                stroke="#0D0B4A"
                strokeWidth={5}
                className="pointer-events-none"
              />
            </g>
          </svg>

          <div>
            {(["idf", "normandie"] satisfies RegionId[]).map((region) => (
              <div key={region} className="mb-5">
                <h3 className={`font-display text-lg font-bold ${TEXT_INK}`}>{REGION_LABELS[region]}</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {DEPARTMENTS.filter((d) => d.region === region).map((d) => (
                    <li key={d.code}>
                      <button
                        type="button"
                        aria-pressed={active === d.code}
                        onClick={() => setActive(d.code)}
                        className={`min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 ${RING_INK_FOCUS} ${
                          active === d.code ? "border-[#0D0B4A] bg-[#0D0B4A] text-white" : `border-[#0D0B4A]/15 bg-white hover:border-brand-teal-deep ${TEXT_INK}`
                        }`}
                      >
                        {d.name} <span className={active === d.code ? "text-brand-teal-mid" : "text-brand-teal-deep"}>{d.code}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="mb-5">
              <h3 className={`font-display text-lg font-bold ${TEXT_INK}`}>Le reste de la France</h3>
              <button
                type="button"
                aria-pressed={active === ELSEWHERE}
                onClick={() => setActive(ELSEWHERE)}
                className={`mt-2 min-h-11 cursor-pointer rounded-xl border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-4 ${RING_INK_FOCUS} ${
                  active === ELSEWHERE ? "border-[#0D0B4A] bg-[#0D0B4A] text-white" : `border-[#0D0B4A]/15 bg-white hover:border-brand-teal-deep ${TEXT_INK}`
                }`}
              >
                Mon site est dans un autre département
              </button>
            </div>
            <p className="min-h-7 font-medium" aria-live="polite">
              {department
                ? `Oui, nous intervenons ${department.inName}.`
                : active === ELSEWHERE
                  ? "Oui, nous intervenons partout en France. Indiquez votre code postal dans le formulaire."
                  : "Choisissez votre département."}
            </p>
            <a href={`#${formId}`} className={`${BTN_PRIMARY_INK} mt-4 w-full sm:w-auto`}>
              Demander un devis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
