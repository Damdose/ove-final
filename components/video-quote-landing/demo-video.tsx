"use client";

import Image from "next/image";
import { useState } from "react";
import { BG_INK, R_CARD, TEXT_INK } from "@/lib/home-ui";
import { DEMO_VIDEO } from "./content";
import { FrameCorners } from "./security-effects";

/** Film de démonstration : rien n’est téléchargé tant que le visiteur n’a pas cliqué. */
export function DemoVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={`relative aspect-video w-full overflow-hidden bg-brand-teal-soft ${R_CARD}`}>
      {playing ? (
        <video
          src={DEMO_VIDEO.src}
          poster={DEMO_VIDEO.poster}
          aria-label={DEMO_VIDEO.description}
          className="absolute inset-0 h-full w-full"
          controls
          autoPlay
          playsInline
          // Le bouton disparaît au clic : le clavier reprend sur le lecteur.
          ref={(video) => video?.focus({ preventScroll: true })}
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className={`group absolute inset-0 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-brand-teal`}
        >
          <Image src={DEMO_VIDEO.poster} alt="" fill priority sizes="(max-width: 1024px) 100vw, 640px" className="object-cover" />
          <FrameCorners tone="border-brand-teal-deep" />
          <span className="absolute inset-y-0 left-0 flex w-[62%] flex-col items-center justify-center gap-3 sm:gap-4">
            <span className={`flex size-14 items-center justify-center rounded-full ${BG_INK} text-white transition-transform duration-200 group-hover:scale-105 motion-reduce:transition-none sm:size-20`}>
              <svg viewBox="0 0 24 24" className="ml-1 size-7 sm:size-9" fill="currentColor" aria-hidden>
                <path d="M7 4.5v15a1 1 0 0 0 1.53.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z" />
              </svg>
            </span>
            <span className={`text-base font-semibold sm:text-lg ${TEXT_INK}`}>
              Voir la démonstration
              <span className="block text-center text-sm font-medium text-brand-teal-deep">{DEMO_VIDEO.duration}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
