import Image from "next/image";
import { CLIENT_LOGOS, OTHER_LOGOS, type ClientLogo } from "@/lib/client-logos";

const WHITE = "brightness-0 invert";

function Logo({ logo, className, hidden }: { logo: ClientLogo; className: string; hidden?: boolean }) {
  return (
    <Image
      src={logo.src}
      alt={hidden ? "" : logo.name}
      aria-hidden={hidden || undefined}
      width={logo.width}
      height={logo.height}
      loading={hidden ? "lazy" : "eager"}
      style={{ height: logo.height, width: "auto" }}
      className={`max-w-none shrink-0 object-contain ${className}`}
    />
  );
}

/** Bandeau défilant, logos blancs : à poser sur un fond indigo. */
export function ClientLogosMarquee() {
  const logos = [...CLIENT_LOGOS, ...OTHER_LOGOS];
  // L’espace suit chaque logo (et non `gap`) pour que la boucle à -50 % tombe juste.
  return (
    <div className="logo-marquee-outer">
      <div className="logo-marquee-track h-11 hover:[animation-play-state:paused]">
        {[false, true].map((hidden) =>
          logos.map((logo) => (
            <Logo key={`${logo.name}-${hidden}`} logo={logo} hidden={hidden} className={`mr-12 sm:mr-16 ${WHITE}`} />
          )),
        )}
      </div>
    </div>
  );
}

/** Logos fixes, tous visibles d’un coup : indigo sur fond clair, ou blancs sur fond foncé. */
export function ClientLogosWall({ onDark = false, className = "" }: { onDark?: boolean; className?: string }) {
  return (
    <ul className={`flex list-none flex-wrap items-center gap-x-9 gap-y-7 p-0 ${className}`}>
      {CLIENT_LOGOS.map((logo) => (
        <li key={logo.name} className="flex">
          <Logo logo={logo} className={onDark ? WHITE : ""} />
        </li>
      ))}
    </ul>
  );
}
