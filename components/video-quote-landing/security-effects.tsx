import { useId } from "react";

/** Petits effets « vidéosurveillance », décoratifs et discrets. Ils s’arrêtent si le visiteur a réduit les animations. */

const CORNERS = [
  "left-3 top-3 border-l-[3px] border-t-[3px] rounded-tl-md group-hover:left-4 group-hover:top-4",
  "right-3 top-3 border-r-[3px] border-t-[3px] rounded-tr-md group-hover:right-4 group-hover:top-4",
  "bottom-3 left-3 border-b-[3px] border-l-[3px] rounded-bl-md group-hover:bottom-4 group-hover:left-4",
  "bottom-3 right-3 border-b-[3px] border-r-[3px] rounded-br-md group-hover:bottom-4 group-hover:right-4",
] as const;

/** Coins de viseur sur une image. Le parent doit être `relative` ; `onHover` les réserve au survol d’un `group`, ou quand il porte `data-focus`. */
export function FrameCorners({ onHover = false, tone = "border-white" }: { onHover?: boolean; tone?: string }) {
  return (
    <span className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${onHover ? "opacity-0 group-hover:opacity-100 group-data-[focus]:opacity-100" : ""}`} aria-hidden>
      {CORNERS.map((corner) => (
        <span key={corner} className={`absolute size-5 transition-all duration-200 motion-reduce:transition-none sm:size-6 ${tone} ${corner}`} />
      ))}
    </span>
  );
}

/** Caméra dôme accrochée en haut du panneau : son champ de vision balaie lentement le fond. */
export function SweepingCamera({ className = "", onDark = false }: { className?: string; onDark?: boolean }) {
  const field = useId();
  return (
    <div className={`pointer-events-none absolute top-0 ${className}`} aria-hidden>
      <svg viewBox="-700 0 1400 900" width={1400} height={900} className="absolute left-0 top-0 max-w-none -translate-x-1/2 overflow-visible">
        <defs>
          <linearGradient id={field} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#00B9C8" stopOpacity={onDark ? 0.4 : 0.26} />
            <stop offset="1" stopColor="#00B9C8" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="animate-[camera-sweep_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" style={{ transformOrigin: "0px 22px" }}>
          <path d="M0 22L-230 820H230Z" fill={`url(#${field})`} />
        </g>
        <path d="M-27 0H27V10Q27 14 23 14H-23Q-27 14-27 10Z" fill="#FFFFFF" stroke="#0D0B4A" strokeOpacity="0.2" />
        <path d="M-20 14H20A20 20 0 0 1-20 14Z" fill={onDark ? "#2A3166" : "#0D0B4A"} />
        <g className="animate-[camera-sweep_16s_ease-in-out_infinite_alternate] motion-reduce:animate-none" style={{ transformOrigin: "0px 16px" }}>
          <circle cy="25" r="5" fill="#00B9C8" />
        </g>
      </svg>
    </div>
  );
}

const MAX_DOMES = 16;

/** Une petite caméra dôme par caméra demandée : elles s’allument au fur et à mesure. */
export function DomeRow({ count }: { count: number }) {
  return (
    <div className="mt-3 flex min-h-7 flex-wrap items-center gap-1.5" aria-hidden>
      {Array.from({ length: Math.min(count, MAX_DOMES) }, (_, i) => (
        <svg key={i} viewBox="0 0 28 22" className="h-[1.375rem] w-7 animate-[dome-on_0.35s_ease-out] motion-reduce:animate-none">
          <path d="M1 1h26v4a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2z" fill="#C7D3E6" />
          <path d="M4 7h20a10 12 0 0 1-20 0z" fill="#0D0B4A" />
          <circle cx="14" cy="13" r="2.75" fill="#00B9C8" />
        </svg>
      ))}
      {count > MAX_DOMES ? <span className="ml-1 font-semibold text-brand-teal-deep">+ {count - MAX_DOMES}</span> : null}
    </div>
  );
}
